"use server";

import { RegistrationPayload } from "@/schema/register.schema";
import { put } from "@vercel/blob";
import { randomUUID } from "node:crypto";

export const uploadImage = async (file: File) => {
  const fileName = file.name;
  const result = await put(`uplaod-images/${fileName}`, file, { access: "private", contentType: file.type });

  return result.pathname;
};

export const saveValues = async (values: RegistrationPayload) => {
  const newData = {
    id: randomUUID(),
    ...values,
    created: new Date().toISOString(),
  };

  await put(`users/${newData.id}.json`, JSON.stringify(newData), { access: "private", contentType: "application/json" });
};
