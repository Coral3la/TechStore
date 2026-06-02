export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

export interface SignupFormData {
  name: string;
  email: string;
  password: string;
}
