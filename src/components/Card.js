import { Heading, HStack, Image, Text, VStack } from "@chakra-ui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import React from "react";

const Card = ({ title, description, imageSrc }) => {
  return (
    <>
      <VStack
        spacing={4}
        align="start"
        borderWidth="0px"
        borderRadius="md"
        padding={0}
        boxShadow="md"
        width="100%"
        maxWidth="500px"
        backgroundColor="white"
        position="relative"
        _hover={{ boxShadow: "lg", transform: "scale(1.02)" }}
      >
        <Image
          src={imageSrc}
          alt={title}
          borderRadius="md"
          width="100%"
        />
        <div style={{ padding: '16px' }}>
        <Heading as="h3" size="md" color="gray.800">
          {title}
        </Heading>
        <Text color="gray.600" fontSize="sm" marginTop="8px">
          {description}
        </Text>
        
        <HStack spacing={2} align="center" color="black" marginTop="16px" >
          <Text fontSize="sm">See More</Text>
          <FontAwesomeIcon icon={faArrowRight} size="1x"/>
        </HStack>
        </div>

      </VStack>
    </>
  );
};

export default Card;
