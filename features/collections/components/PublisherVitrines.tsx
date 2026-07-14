"use client";

import { Creator, PublisherShelf } from "@/features/creator";
import { Collection } from "../types";

interface PublisherVitrinesProps {
  collections: Collection[];
  title: string;
}

export  function PublisherVitrines({ collections, title }: PublisherVitrinesProps) {
  if (!collections || collections.length === 0) return null;

  return <PublisherShelf title={title} seeAllLink="/publishers" publishers={collections} />;
}
