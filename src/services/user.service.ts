import prisma from "../config/prisma";


const userSelect = {
  id: true,
  email: true,
  firstName: true,
  lastName: true,
  role: true,
  createdAt: true,
};
export const getAllUsers = async () => {
    return prisma.user.findMany({ select: userSelect });
};


export const getUserById = async (id: string) => {
  const user = await prisma.user.findUnique({
    where: { id },
    select: userSelect,
  });
  if (!user) throw new Error("User not found");
  return user;
};

export const updateUser = async (
    id : string,
    data : {firstName?: string, lastName?: string, email?: string}
) => {
    return prisma.user.update({
        where : {id},
        data,
        select: userSelect
    })
}


export const deleteUser = async (id: string) => {
      return prisma.user.delete({ where: { id } });
}

