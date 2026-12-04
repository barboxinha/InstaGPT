import { useEffect } from "react"
import {
  Badge,
  Box,
  Button,
  Card,
  Center,
  Container,
  Heading,
  HStack,
  Icon,
  Link as ChakraLink,
  SimpleGrid,
  Stack,
  Text,
  VisuallyHidden,
} from "@chakra-ui/react"
import { LuArrowRight, LuCheck, LuSparkles } from "react-icons/lu"
import { Link as RouterLink, useLocation } from "react-router"

import banner from "../assets/images/banner-steve-gale.webp"
import { SignUpCard } from "../components/SignUpCard"
import { Testimonials } from "../components/Testimonials"
import { Reveal, SectionHeading } from "../components/ui/brand"
import { features, stats } from "../data/content"
import { focusSignUp, SIGN_UP_ID } from "../hooks/use-start-trial"
import { gradients } from "../theme"

function Hero() {
  return (
    <Box
      as="section"
      aria-labelledby="hero-title"
      position="relative"
      overflow="hidden"
      bgImage={`${gradients.heroOverlay}, url(${banner})`}
      bgSize="cover"
      bgPos={{ base: "60% center", md: "center" }}
      color="white"
    >
      <Container
        maxW="7xl"
        px={{ base: "4", md: "6" }}
        py={{ base: "14", md: "20", lg: "24" }}
        minH={{ lg: "calc(100dvh - 72px)" }}
        display="flex"
        alignItems="center"
      >
        <Stack direction={{ base: "column", lg: "row" }} align="center" justify="space-between" gap={{ base: "12", lg: "16" }} w="full">
          <Stack gap="6" maxW="2xl" textAlign={{ base: "center", lg: "start" }} align={{ base: "center", lg: "flex-start" }}>
            <Badge
              size="lg"
              rounded="full"
              px="3"
              py="1"
              bg="whiteAlpha.200"
              color="white"
              backdropFilter="blur(8px)"
              borderWidth="1px"
              borderColor="whiteAlpha.300"
            >
              <LuSparkles /> New: Story Agent with CTA stickers
            </Badge>
            <Heading
              as="h1"
              id="hero-title"
              fontSize={{ base: "4xl", sm: "5xl", md: "6xl", xl: "7xl" }}
              lineHeight="1.05"
              letterSpacing="-0.04em"
              fontWeight="800"
            >
              More engagement,{" "}
              <Box as="span" fontStyle="italic" color="sun.300">
                less hassle.
              </Box>
            </Heading>
            <Text fontSize={{ base: "lg", md: "xl" }} color="whiteAlpha.900" maxW="xl">
              InstaGPT deploys a crew of AI agents that caption your photos, post on schedule, and show up in the
              comments, so you can get back to creating the things worth posting.
            </Text>
            <Stack
              as="ul"
              direction={{ base: "column", sm: "row" }}
              gap={{ base: "2", sm: "5" }}
              listStyle="none"
              fontWeight="semibold"
              fontSize="sm"
            >
              {["7-day free trial", "No credit card", "Cancel anytime"].map((item) => (
                <HStack as="li" key={item} gap="2" justify={{ base: "center", lg: "flex-start" }}>
                  <Center boxSize="5" rounded="full" bg="sky.400" color="grape.950">
                    <LuCheck size="12" strokeWidth="3" />
                  </Center>
                  {item}
                </HStack>
              ))}
            </Stack>
          </Stack>

          <SignUpCard />
        </Stack>
      </Container>
    </Box>
  )
}

function StatsStrip() {
  return (
    <Box as="section" aria-label="InstaGPT by the numbers" bg="grape.950" color="white">
      <Container maxW="7xl" px={{ base: "4", md: "6" }} py={{ base: "10", md: "12" }}>
        <SimpleGrid as="dl" columns={{ base: 2, md: 4 }} gap={{ base: "8", md: "6" }}>
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} textAlign="center">
              <Text as="dd" fontSize={{ base: "3xl", md: "5xl" }} fontWeight="800" letterSpacing="-0.03em" bgImage={gradients.logo} bgClip="text" color="transparent">
                {s.value}
              </Text>
              <Text as="dt" fontSize={{ base: "sm", md: "md" }} color="whiteAlpha.800">
                {s.label}
              </Text>
            </Reveal>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  )
}

function FeatureTeasers() {
  return (
    <Box as="section" aria-labelledby="agents-title" py={{ base: "16", md: "24" }} bg="gray.50">
      <Container maxW="7xl" px={{ base: "4", md: "6" }}>
        <Stack gap={{ base: "10", md: "14" }}>
          <Reveal>
            <SectionHeading
              eyebrow="Meet your agents"
              title={<span id="agents-title">Three specialists. One very relaxed creator.</span>}
              description="Each InstaGPT agent owns a slice of your Instagram workflow and hands off to the next, like a social team that never sleeps."
            />
          </Reveal>
          <SimpleGrid columns={{ base: 1, md: 3 }} gap="6">
            {features.map((f, i) => (
              <Reveal key={f.id} delay={i * 100}>
                <Card.Root
                  h="full"
                  rounded="2xl"
                  borderWidth="1px"
                  borderColor="gray.100"
                  bg="white"
                  transition="transform 0.25s ease, box-shadow 0.25s ease"
                  _hover={{ transform: "translateY(-4px)", shadow: "0 20px 50px -24px rgba(134, 15, 243, 0.45)" }}
                  _motionReduce={{ transition: "none", _hover: { transform: "none" } }}
                >
                  <Card.Body gap="4">
                    <Center boxSize="12" rounded="xl" bg={`${f.palette}.subtle`} color={`${f.palette}.fg`}>
                      <Icon boxSize="6">
                        <f.icon />
                      </Icon>
                    </Center>
                    <Text fontSize="sm" fontWeight="bold" textTransform="uppercase" letterSpacing="0.12em" color={`${f.palette}.fg`}>
                      {f.eyebrow}
                    </Text>
                    <Heading as="h3" fontSize="xl" lineHeight="1.3">
                      {f.title}
                    </Heading>
                    <Text color="fg.muted">{f.teaser}</Text>
                  </Card.Body>
                  <Card.Footer>
                    <ChakraLink
                      asChild
                      fontWeight="bold"
                      color="grape.700"
                      _hover={{ gap: "3", textDecoration: "none" }}
                      transition="gap 0.2s ease"
                      gap="2"
                      minH="11"
                    >
                      <RouterLink to={`/features#${f.id}`}>
                        Learn more <VisuallyHidden> about the {f.eyebrow}</VisuallyHidden>
                        <LuArrowRight />
                      </RouterLink>
                    </ChakraLink>
                  </Card.Footer>
                </Card.Root>
              </Reveal>
            ))}
          </SimpleGrid>
        </Stack>
      </Container>
    </Box>
  )
}

function TestimonialsSection() {
  return (
    <Box as="section" aria-labelledby="love-title" py={{ base: "16", md: "24" }} overflow="hidden">
      <Stack gap={{ base: "8", md: "10" }}>
        <Container maxW="7xl" px={{ base: "4", md: "6" }}>
          <Reveal>
            <SectionHeading
              eyebrow="Creator love"
              title={<span id="love-title">The feed speaks for itself.</span>}
              description="Forty thousand creators handed their busywork to InstaGPT. Here's what they did with the free time."
            />
          </Reveal>
        </Container>
        <Testimonials />
      </Stack>
    </Box>
  )
}

function ClosingCta() {
  return (
    <Box as="section" aria-labelledby="cta-title" px={{ base: "4", md: "6" }} pb={{ base: "16", md: "24" }}>
      <Reveal>
        <Container
          maxW="6xl"
          rounded="3xl"
          bgImage={gradients.band}
          color="white"
          px={{ base: "6", md: "16" }}
          py={{ base: "12", md: "16" }}
          textAlign="center"
          shadow="0 30px 80px -30px rgba(245, 2, 187, 0.6)"
        >
          <Stack gap="5" align="center">
            <Heading as="h2" id="cta-title" fontSize={{ base: "3xl", md: "5xl" }} fontWeight="800" letterSpacing="-0.03em" maxW="3xl">
              Your feed won't post itself. Well, actually...
            </Heading>
            <Text fontSize={{ base: "md", md: "lg" }} color="whiteAlpha.900" maxW="xl">
              Start your 7-day free trial and let your agents take the night shift.
            </Text>
            <Stack direction={{ base: "column", sm: "row" }} gap="3" w={{ base: "full", sm: "auto" }}>
              <Button size="xl" rounded="full" bg="white" color="grape.700" fontWeight="bold" _hover={{ bg: "grape.50" }} onClick={focusSignUp}>
                Start free trial <LuArrowRight />
              </Button>
              <Button asChild size="xl" rounded="full" variant="outline" color="white" borderColor="whiteAlpha.700" _hover={{ bg: "whiteAlpha.200" }}>
                <RouterLink to="/features">See every feature</RouterLink>
              </Button>
            </Stack>
          </Stack>
        </Container>
      </Reveal>
    </Box>
  )
}

export function HomePage() {
  const location = useLocation()

  // Arriving from another page via "Start free trial" lands on /#sign-up.
  useEffect(() => {
    if (location.hash === `#${SIGN_UP_ID}`) {
      const id = window.setTimeout(focusSignUp, 50)
      return () => window.clearTimeout(id)
    }
  }, [location.key, location.hash])

  return (
    <>
      <title>InstaGPT - Your AI assistant for Instagram</title>
      <Hero />
      <StatsStrip />
      <FeatureTeasers />
      <TestimonialsSection />
      <ClosingCta />
    </>
  )
}
