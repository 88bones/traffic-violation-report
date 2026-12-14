import API_BASE_URL from "@/config/apiConfig";
import type { Report } from "@/types/types";

export const getReports = async (token: string): Promise<Report[]> => {
  const response = await fetch(`${API_BASE_URL}/api/reports`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong.");
  }

  return data.reports;
};

// admin
export const getAllReports = async (token: string): Promise<Report[]> => {
  const response = await fetch(`${API_BASE_URL}/api/reports/all`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong.");
  }

  return data.reports;
};

export const getReport = async (token: string, id: string): Promise<Report> => {
  const response = await fetch(`${API_BASE_URL}/api/reports/${id}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }
  return data.report;
};

// STATUS PATCH
export const patchStatus = async (
  token: string,
  reportId: string,
  status: string,
): Promise<Report[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/reports/${reportId}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status }),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || "Something went wrong.");
    }
    return data.reports;
  } catch (err) {
    throw err;
  }
};

// FINE AMOUNT PATCH
export const patchFineAmount = async (
  token: string,
  reportId: string,
  fineAmount: number,
): Promise<Report> => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/api/reports/${reportId}/fine`,
      {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ fineAmount }),
      },
    );

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || "Something went wrong.");
    }

    return data.report;
  } catch (err) {
    throw err;
  }
};

export const getFlaggedPlates = async (token: string) => {
  const response = await fetch(`${API_BASE_URL}/api/reports/flagged`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const data = await response.json();
  return data.flagged;
};

export const checkPlate = async (token: string, number_plate: string) => {
  const response = await fetch(
    `${API_BASE_URL}/api/reports/plate/${number_plate}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  const data = await response.json();
  return data;
};

export const deleteReport = async (token: string, reportId: string) => {
  const response = await fetch(`${API_BASE_URL}/api/reports/${reportId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Something went wrong");
  }
};
