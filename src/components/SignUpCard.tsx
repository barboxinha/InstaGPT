import { useRef, useState, type SubmitEvent } from "react"
import { Box, Button, Field, Heading, Input, Stack, Text } from "@chakra-ui/react"

import { useAuth } from "../context/auth"
import { SIGN_UP_EMAIL_ID, SIGN_UP_ID } from "../hooks/use-start-trial"
import { gradients } from "../theme"
import { SignUpSuccessDialog } from "./SignUpSuccessDialog"
import { GradientButton } from "./ui/brand"
import { PasswordInput } from "./ui/password-input"

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

interface Errors {
  email?: string
  password?: string
}

function validate(email: string, password: string): Errors {
  const errors: Errors = {}
  if (!email.trim()) errors.email = "We need an email to send your welcome kit."
  else if (!EMAIL_RE.test(email.trim())) errors.email = "That email looks a little off. Try name@example.com."
  if (password.length < 8) errors.password = "Use at least 8 characters."
  return errors
}

export function SignUpCard() {
  const { openLogin } = useAuth()
  const emailRef = useRef<HTMLInputElement>(null)
  const passwordRef = useRef<HTMLInputElement>(null)

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [submitting, setSubmitting] = useState(false)
  const [confirmedEmail, setConfirmedEmail] = useState<string | null>(null)

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const next = validate(email, password)
    setErrors(next)
    if (next.email) return emailRef.current?.focus()
    if (next.password) return passwordRef.current?.focus()

    // Simulated request; there is no backend in this demo.
    setSubmitting(true)
    await new Promise((r) => setTimeout(r, 1000))
    setSubmitting(false)
    setConfirmedEmail(email.trim())
    setEmail("")
    setPassword("")
  }

  return (
    <Box
      as="article"
      id={SIGN_UP_ID}
      aria-labelledby="sign-up-title"
      position="relative"
      bg="white"
      color="gray.900"
      rounded="3xl"
      shadow="0 30px 80px -20px rgba(28, 3, 52, 0.55)"
      overflow="hidden"
      w="full"
      maxW={{ base: "full", md: "md" }}
    >
      <Box h="1.5" bgImage={gradients.logo} aria-hidden="true" />
      <Stack gap="6" p={{ base: "6", md: "8" }}>
        <Stack gap="1" textAlign="center">
          <Heading
            id="sign-up-title"
            as="h2"
            fontSize={{ base: "2xl", md: "3xl" }}
            fontWeight="800"
            letterSpacing="-0.02em"
            textTransform="uppercase"
            color="grape.700"
          >
            Try it for free!
          </Heading>
          <Text color="fg.muted" fontWeight="medium">Join for a 7-day free trial. No card required.</Text>
        </Stack>

        <form onSubmit={handleSubmit} noValidate>
          <Stack gap="4">
            <Field.Root invalid={!!errors.email} required ids={{ control: SIGN_UP_EMAIL_ID }}>
              <Field.Label>
                Email address <Field.RequiredIndicator />
              </Field.Label>
              <Input
                ref={emailRef}
                size="lg"
                type="email"
                name="email"
                autoComplete="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={submitting}
              />
              <Field.ErrorText>{errors.email}</Field.ErrorText>
            </Field.Root>

            <Field.Root invalid={!!errors.password} required>
              <Field.Label>
                Password <Field.RequiredIndicator />
              </Field.Label>
              <PasswordInput
                ref={passwordRef}
                size="lg"
                name="password"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={submitting}
              />
              {errors.password ? (
                <Field.ErrorText>{errors.password}</Field.ErrorText>
              ) : (
                <Field.HelperText>At least 8 characters.</Field.HelperText>
              )}
            </Field.Root>

            <GradientButton
              type="submit"
              size="xl"
              mt="2"
              textTransform="uppercase"
              letterSpacing="0.06em"
              loading={submitting}
              loadingText="Spinning up your agents"
            >
              Sign up
            </GradientButton>
          </Stack>
        </form>

        <Text fontSize="sm" color="fg.muted" textAlign="center">
          Already have an account?{" "}
          <Button
            variant="plain"
            size="sm"
            p="0"
            h="auto"
            minH="0"
            color="grape.700"
            fontWeight="bold"
            textDecoration="underline"
            _hover={{ textDecoration: "none" }}
            onClick={openLogin}
          >
            Log in
          </Button>
        </Text>
      </Stack>

      <SignUpSuccessDialog email={confirmedEmail} onClose={() => setConfirmedEmail(null)} />
    </Box>
  )
}
