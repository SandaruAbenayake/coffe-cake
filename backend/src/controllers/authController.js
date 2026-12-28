import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Owner from '../models/Owner.js';
const ownerCookieOptions = { httpOnly: true, sameSite: 'strict', secure: process.env.NODE_ENV === 'production', path: '/' };

export async function login(req,res){ const { username, password }=req.body; const owner=await Owner.findOne({username}); const locked=owner?.lockedUntil && owner.lockedUntil>Date.now(); if(locked || !owner || !(await bcrypt.compare(password, owner.passwordHash))){ if(owner&&!locked){owner.failedLoginCount+=1;if(owner.failedLoginCount>=5){owner.lockedUntil=new Date(Date.now()+15*60*1000);owner.failedLoginCount=0}await owner.save()} return res.status(401).json({message:'Invalid owner credentials'}); } owner.failedLoginCount=0;owner.lockedUntil=null;await owner.save(); const token=jwt.sign({id:owner._id.toString(),role:owner.role,tokenVersion:owner.tokenVersion},process.env.JWT_SECRET,{expiresIn:'8h'}); res.cookie('owner_token',token,{...ownerCookieOptions,maxAge:8*60*60*1000}); res.json({owner:{username:owner.username,role:owner.role}}); }
export async function logout(req,res){ await Owner.findByIdAndUpdate(req.owner.id,{$inc:{tokenVersion:1}}); res.clearCookie('owner_token', ownerCookieOptions); res.status(204).end(); }
export function me(req,res){ res.json({owner:req.owner}); }
