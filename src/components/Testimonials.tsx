import { Avatar, Box, Card, HStack, Icon, Marquee, SimpleGrid, Stack, Text } from "@chakra-ui/react"
import { LuQuote, LuStar } from "react-icons/lu"

import { testimonials, type Testimonial } from "../data/content"
import { useReducedMotion } from "../hooks/use-start-trial"

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <Card.Root
      as="figure"
      h="full"
      w={{ base: "80vw", sm: "sm" }}
      maxW="sm"
      rounded="2xl"
      borderWidth="1px"
      borderColor="gray.100"
      shadow="0 10px 40px -20px rgba(28, 3, 52, 0.25)"
      bg="white"
      whiteSpace="normal"
    >
      <Card.Body gap="5">
        <HStack justify="space-between">
          <Icon boxSize="8" color={`${t.palette}.400`} aria-hidden="true">
            <LuQuote />
          </Icon>
          <HStack gap="0.5" color="sun.500" role="img" aria-label="Rated 5 out of 5">
            {Array.from({ length: 5 }, (_, i) => (<LuStar key={i} fill="currentColor" size="16" />))}
          </HStack>
        </HStack>
        <Text as="blockquote" fontSize="md" color="gray.800" lineHeight="1.7">
          "{t.quote}"
        </Text>
        <HStack as="figcaption" gap="3" mt="auto">
          <Avatar.Root colorPalette={t.palette} variant="solid">
            <Avatar.Fallback name={t.name} />
          </Avatar.Root>
          <Stack gap="0">
            <Text fontWeight="bold">{t.name}</Text>
            <Text fontSize="sm" color="fg.muted">
              {t.handle} &middot; {t.role}
            </Text>
          </Stack>
        </HStack>
      </Card.Body>
    </Card.Root>
  )
}

/**
 * Auto-scrolling testimonial ribbon that pauses on hover/focus.
 * Visitors who prefer reduced motion get a static grid instead.
 */
export function Testimonials() {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) {
    return (
      <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap="6" px={{ base: "4", md: "6" }} maxW="7xl" mx="auto">
        {testimonials.map((t) => (
          <Box key={t.handle} display="flex" justifyContent="center">
            <TestimonialCard t={t} />
          </Box>
        ))}
      </SimpleGrid>
    )
  }

  return (
    <Marquee.Root autoFill pauseOnInteraction speed={36} spacing="1.5rem" aria-label="Customer testimonials">
      <Marquee.Edge side="start" />
      <Marquee.Viewport py="6">
        <Marquee.Content>
          {testimonials.map((t) => (
            <Marquee.Item key={t.handle} alignSelf="stretch">
              <TestimonialCard t={t} />
            </Marquee.Item>
          ))}
        </Marquee.Content>
      </Marquee.Viewport>
      <Marquee.Edge side="end" />
    </Marquee.Root>
  )
}
