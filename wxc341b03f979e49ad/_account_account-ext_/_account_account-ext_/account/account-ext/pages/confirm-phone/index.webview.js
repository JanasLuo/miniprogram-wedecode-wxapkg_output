$gwx0_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_6 || [];
function gz$gwx0_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'box'])
Z([3,'title'])
Z([3,'手机号'])
Z([3,'mobile-num'])
Z([a,[[7],[3,'maskMobile']]])
Z([3,'已绑定以下美团账号'])
Z([3,'avatar'])
Z([[7],[3,'avatar']])
Z([3,'user-name'])
Z([a,[[7],[3,'username']]])
Z([3,'tapCfrm'])
Z([3,'cfrm'])
Z([3,'button-text'])
Z([3,'确认为本人'])
Z([3,'tapReg'])
Z([3,'reg'])
Z(z[12])
Z([3,'不是我的，去注册'])
Z([3,'info-text'])
Z([3,'若你的手机号未注册过美团账号或是近期购买的，请重新注册'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_6=true;
var x=['./account/account-ext/pages/confirm-phone/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_6_1()
var o2D=_n('view')
_rz(z,o2D,'class',0,e,s,gg)
var l3D=_n('view')
_rz(z,l3D,'class',1,e,s,gg)
var a4D=_n('text')
var t5D=_oz(z,2,e,s,gg)
_(a4D,t5D)
_(l3D,a4D)
var e6D=_n('text')
_rz(z,e6D,'class',3,e,s,gg)
var b7D=_oz(z,4,e,s,gg)
_(e6D,b7D)
_(l3D,e6D)
var o8D=_n('text')
var x9D=_oz(z,5,e,s,gg)
_(o8D,x9D)
_(l3D,o8D)
_(o2D,l3D)
var o0D=_n('view')
var fAE=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(o0D,fAE)
var cBE=_n('text')
_rz(z,cBE,'class',8,e,s,gg)
var hCE=_oz(z,9,e,s,gg)
_(cBE,hCE)
_(o0D,cBE)
_(o2D,o0D)
var oDE=_n('view')
var cEE=_mz(z,'button',['bindtap',10,'class',1],[],e,s,gg)
var oFE=_n('text')
_rz(z,oFE,'class',12,e,s,gg)
var lGE=_oz(z,13,e,s,gg)
_(oFE,lGE)
_(cEE,oFE)
_(oDE,cEE)
var aHE=_mz(z,'button',['bindtap',14,'class',1],[],e,s,gg)
var tIE=_n('text')
_rz(z,tIE,'class',16,e,s,gg)
var eJE=_oz(z,17,e,s,gg)
_(tIE,eJE)
_(aHE,tIE)
_(oDE,aHE)
var bKE=_n('text')
_rz(z,bKE,'class',18,e,s,gg)
var oLE=_oz(z,19,e,s,gg)
_(bKE,oLE)
_(oDE,bKE)
_(o2D,oDE)
_(r,o2D)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_6";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['account/account-ext/pages/confirm-phone/index.wxml'] = [$gwx0_XC_6, './account/account-ext/pages/confirm-phone/index.wxml'];else __wxAppCode__['account/account-ext/pages/confirm-phone/index.wxml'] = $gwx0_XC_6( './account/account-ext/pages/confirm-phone/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['account/account-ext/pages/confirm-phone/index.wxss'] = setCssToHead([".",[1],"box{color:#000;padding:",[0,96]," ",[0,72]," 0;text-align:center}\n.",[1],"title{color:rgba(0,0,0,.9);font-family:PingFangSC-Regular;font-size:",[0,36],";font-weight:400;letter-spacing:0;line-height:",[0,50],";margin-bottom:",[0,96],"}\n.",[1],"avatar{background-color:rgba(0,0,0,.06);border-radius:",[0,75],";height:",[0,150],";margin-bottom:",[0,12],";width:",[0,150],"}\n.",[1],"user-name{color:rgba(0,0,0,.9);display:block;font-family:PingFangSC-Regular;font-size:",[0,28],";font-weight:400;line-height:",[0,40],";margin-bottom:",[0,180],"}\n.",[1],"cfrm{align-content:center;background:#ffd100;border-radius:",[0,18],";display:flexbox;height:",[0,90],";margin-bottom:",[0,36],"}\n.",[1],"mobile-num{margin:0 ",[0,16],"}\n.",[1],"button-text{color:#222;font-family:PingFangSC-Semibold;font-size:",[0,28],";line-height:",[0,40],";text-align:center}\n.",[1],"reg{background-color:rgba(0,0,0,.06);border-radius:",[0,18],";margin-bottom:",[0,18],"}\n.",[1],"info-text{color:rgba(0,0,0,.5);font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;letter-spacing:0;line-height:",[0,33],"}\n",],undefined,{path:"./account/account-ext/pages/confirm-phone/index.wxss"});
}