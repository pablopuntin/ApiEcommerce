import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsOptional, IsNumber, IsUrl } from "class-validator";

export class CreateProductDto {
  
  @ApiProperty({
    type: String,
    description: 'Nombre del producto',
    required: true,
  })
  @IsString()
  name: string;

  @ApiProperty({
    type: String,
    description: 'descripcion del producto',
    required: true,
  })
  @IsString()
  description: string;

  @ApiProperty({
    type: Number,
    description: 'Precio del producto',
    required: true,
  })
  @IsNumber()
  price: number;

  @ApiProperty({
    type: Number,
    description: 'Cantidad de unidades',
    required: true,
  })
 @IsNumber()
 stock: number

@ApiProperty({
    type: String,
    description: 'descripcion del producto',
    required: true,
  }) 
@IsString()
category: string;

 @IsUrl()
  @IsOptional() 
    imageURL: string = 'https://png.pngtree.com/png-vector/20221125/ourmid/pngtree-no-image-available-icon-flatvector-illustration-pic-design-profile-vector-png-image_40966566.jpg';
}