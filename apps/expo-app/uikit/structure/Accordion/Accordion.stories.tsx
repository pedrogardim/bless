import React, { useState } from 'react';
import { View } from 'react-native';
import { Story, Meta } from '@storybook/react';

import Text from '../../foundation/Text/Text';
import TagCloud from '../../forms/TagCloud/TagCloud';
import Accordion, { AccordionProps } from './Accordion';

export default {
  title: 'Structure',
  component: Accordion,
  argTypes: {
    onClose: { action: 'onClose' }
  }
} as Meta;

const Template: Story<AccordionProps> = args => {
  const [showAccordion, setShowAccordion] = useState(1);
  const [showAccordion2, setShowAccordion2] = useState(1);

  const tagOptions1 = [
    { label: 'Photography', value: 'photo' },
    { label: 'Games', value: 'games' },
    { label: 'Church', value: 'church' },
    { label: 'Painting', value: 'painting' },
    { label: 'Cooking', value: 'cooking' },
    { label: 'Gardening', value: 'gardening' },
    { label: 'Reading', value: 'reading' },
    { label: 'Writing', value: 'writing' }
  ];

  const tagOptions2 = [
    { label: 'Playing an instrument', value: 'music' },
    { label: 'Hiking', value: 'hiking' },
    { label: 'Dancing', value: 'dancing' },
    { label: 'Yoga', value: 'yoga' },
    { label: 'Gaming', value: 'gaming' },
    { label: 'Singing', value: 'singing' },
    { label: 'Sports', value: 'sports' },
    { label: 'Traveling', value: 'traveling' },
    { label: 'Collecting stamps', value: 'stamps' }
  ];

  const tagSelection = ['games', 'reading', 'music', 'yoga'];

  return (
    <>
      <View className="py-4">
        <Text size="h4" className="text-gray-3 mb-2">
          Perguntas Frequentes
        </Text>
        <Accordion
          show={showAccordion === 1}
          variant="default"
          onPress={() => setShowAccordion(1)}
          title="Como funciona?"
        >
          <Text size="h6" className="text-gray-3">
            Ao compartilhar o seu link exclusivo, nós conseguimos detectar se a
            pessoa..
          </Text>
        </Accordion>
        <Accordion
          show={showAccordion === 2}
          variant="default"
          onPress={() => setShowAccordion(2)}
          title="Quais as recompensas?"
        >
          <Text size="h6" className="text-gray-3">
            Você pode receber até 2 recompensas por cada amiga(o) convidada(o):
          </Text>
        </Accordion>
        <Accordion
          show={showAccordion === 3}
          variant="default"
          onPress={() => setShowAccordion(3)}
          title="Em quanto tempo liberam as recompensas?"
        >
          <Text size="h6" className="text-gray-3">
            As suas recompensas são liberadas automaticamente e você é avisado
            através de uma notificação no App.
          </Text>
        </Accordion>
      </View>

      <View className="py-8">
        <Text size="h4" className="text-gray-3 mb-2">
          Interesses
        </Text>
        <Accordion
          show={showAccordion2 === 1}
          variant="background"
          onPress={() => setShowAccordion2(1)}
          title="Hobbies"
        >
          <TagCloud
            options={tagOptions1}
            selection={tagSelection}
            className="py-2"
          />
        </Accordion>
        <Accordion
          show={showAccordion2 === 2}
          variant="background"
          onPress={() => setShowAccordion2(2)}
          title="Esportes"
        >
          <TagCloud
            options={tagOptions2}
            selection={tagSelection}
            className="py-2"
          />
        </Accordion>
      </View>
    </>
  );
};

export const AccordionStory = Template.bind({});
AccordionStory.storyName = 'Accordion';
