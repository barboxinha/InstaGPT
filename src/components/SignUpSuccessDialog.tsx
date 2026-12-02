import { Box, Button, Center, CloseButton, Dialog, HStack, Icon, Portal, Stack, Text } from "@chakra-ui/react"
import { LuPartyPopper } from "react-icons/lu"
import { Link as RouterLink } from "react-router"

import { gradients } from "../theme"
import { GradientButton, GradientText } from "./ui/brand"

const nextSteps = [
  "Confirm your email so we know it's really you.",
  "Connect your Instagram professional account.",
  "Upload a few photos and let the Post Agent take the first shift.",
]

/** Confirmation modal shown after a successful sign-up. */
export function SignUpSuccessDialog({ email, onClose }: { email: string | null; onClose: () => void }) {
  return (
    <Dialog.Root
      open={!!email}
      onOpenChange={(e) => !e.open && onClose()}
      placement="center"
      motionPreset="scale"
      size={{ base: "full", sm: "md" }}
      role="alertdialog"
    >
      <Portal>
        <Dialog.Backdrop bg="rgba(28, 3, 52, 0.55)" backdropFilter="blur(6px)" />
        <Dialog.Positioner>
          <Dialog.Content
            rounded={{ base: "none", sm: "2xl" }}
            overflow="auto"
            minH={{ sm: "auto" }}
            my={{ sm: "16" }}
            shadow="2xl"
            pt="env(safe-area-inset-top)"
          >
            <Box h="1.5" bgImage={gradients.logo} aria-hidden="true" />
            <Dialog.Header flexDirection="column" alignItems="center" textAlign="center" gap="4" pt="10">
              <Center
                boxSize="16"
                rounded="full"
                bgImage={gradients.cta}
                color="white"
                shadow="0 12px 30px -10px rgba(134, 15, 243, 0.7)"
                animation="bounce 1s ease-in-out 2"
                _motionReduce={{ animation: "none" }}
              >
                <Icon boxSize="8">
                  <LuPartyPopper />
                </Icon>
              </Center>
              <Dialog.Title fontSize={{ base: "2xl", md: "3xl" }} fontWeight="800" letterSpacing="-0.02em">
                You're in. <GradientText>Welcome aboard!</GradientText>
              </Dialog.Title>
              <Dialog.Description color="fg.muted">
                We sent a confirmation link to{" "}
                <Text as="strong" color="gray.900" wordBreak="break-all">
                  {email}
                </Text>
                . Your 7-day free trial starts the moment you connect Instagram.
              </Dialog.Description>
            </Dialog.Header>

            <Dialog.Body>
              <Stack as="ol" gap="3" bg="grape.50" rounded="xl" p="5" listStyle="none">
                {nextSteps.map((step, i) => (
                  <HStack as="li" key={step} gap="3" align="flex-start">
                    <Center
                      flexShrink="0"
                      boxSize="6"
                      rounded="full"
                      bg="grape.500"
                      color="white"
                      fontSize="xs"
                      fontWeight="bold"
                    >
                      {i + 1}
                    </Center>
                    <Text fontSize="sm" color="gray.800">
                      {step}
                    </Text>
                  </HStack>
                ))}
              </Stack>
            </Dialog.Body>

            <Dialog.Footer flexDirection={{ base: "column-reverse", sm: "row" }} alignItems="stretch" gap="3" pb="8">
              <Button asChild variant="outline" rounded="full" size="lg" flex="1" onClick={onClose}>
                <RouterLink to="/features">Explore features</RouterLink>
              </Button>
              <Dialog.ActionTrigger asChild>
                <GradientButton size="lg" flex="1">Let's go</GradientButton>
              </Dialog.ActionTrigger>
            </Dialog.Footer>

            <Dialog.CloseTrigger asChild top="calc(env(safe-area-inset-top) + 1.25rem)">
              <CloseButton size="md" aria-label="Close confirmation" />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  )
}
