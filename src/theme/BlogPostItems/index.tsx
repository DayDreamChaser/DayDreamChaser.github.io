import React from 'react';
import type {Props} from '@theme/BlogPostItems';
import EntryList from '../../components/EntryList';
import {postEntry} from '../../data/catalog';

export default function BlogPostItems({items}: Props) {
  return <EntryList entries={items.map(({content}) => postEntry(content.metadata))}/>;
}
