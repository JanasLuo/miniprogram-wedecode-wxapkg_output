$gwx24_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx24_XC_8 || [];
function gz$gwx24_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx24_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx24_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'xlist shop_wrapper'])
Z([3,'fixed'])
Z([3,'header_content'])
Z([[7],[3,'currentSelect']])
Z([1,true])
Z([[7],[3,'priceObj']])
Z([1,false])
Z([3,'address_picker'])
Z([[7],[3,'activePicker']])
Z([3,'pickerDidChange'])
Z([3,'address_picker_main_content'])
Z([[6],[[7],[3,'areaData']],[3,'provinces']])
Z([[6],[[7],[3,'item']],[3,'addressId']])
Z([[2,'&&'],[[6],[[7],[3,'areaData']],[3,'provinces']],[[2,'=='],[[7],[3,'activeLevel']],[1,'0']]])
Z([[6],[[7],[3,'areaData']],[3,'cities']])
Z(z[12])
Z([[2,'&&'],[[6],[[7],[3,'areaData']],[3,'cities']],[[2,'=='],[[7],[3,'activeLevel']],[1,'1']]])
Z([[6],[[7],[3,'areaData']],[3,'districts']])
Z(z[12])
Z([[2,'&&'],[[6],[[7],[3,'areaData']],[3,'districts']],[[2,'=='],[[7],[3,'activeLevel']],[1,'2']]])
Z(z[8])
Z([[7],[3,'isError']])
Z([[6],[[7],[3,'locShops']],[3,'length']])
Z([[7],[3,'locShops']])
Z([3,'choseShop'])
Z([3,'xlist_group jsScrolling'])
Z([[6],[[7],[3,'item']],[3,'fullAddress']])
Z([[6],[[7],[3,'item']],[3,'storeBusinessTime']])
Z([[6],[[7],[3,'item']],[3,'coordinate']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[7],[3,'index']])
Z(z[22])
Z([[7],[3,'locationid']])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([[6],[[7],[3,'item']],[3,'phone']])
Z([[6],[[7],[3,'shopPrices']],[[6],[[7],[3,'item']],[3,'id']]])
Z(z[30])
Z([a,[3,'xlist_item flex_row no_border title '],[[2,'?:'],[[7],[3,'locAddCartDirect']],[1,'no_padding'],[1,'']]])
Z([[2,'!'],[[7],[3,'locAddCartDirect']]])
Z(z[35])
Z([[7],[3,'locAddCartDirect']])
Z([[2,'==='],[[6],[[7],[3,'locShops']],[3,'length']],[1,0]])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_8=true;
var x=['./pages/item_v2/subPackages/pages/chooseShop/chooseShop.wxml','../../../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_8_1()
var oTD=e_[x[0]].i
var xUD=_n('view')
_rz(z,xUD,'class',0,e,s,gg)
var fWD=_n('view')
_rz(z,fWD,'class',1,e,s,gg)
var cXD=_n('view')
_rz(z,cXD,'class',2,e,s,gg)
var hYD=_v()
_(cXD,hYD)
if(_oz(z,3,e,s,gg)){hYD.wxVkey=1
}
var oZD=_mz(z,'Item-price',['extraPriceFlag',4,'info',1,'showGuide',2],[],e,s,gg)
_(cXD,oZD)
hYD.wxXCkey=1
_(fWD,cXD)
var c1D=_n('view')
_rz(z,c1D,'class',7,e,s,gg)
var o2D=_v()
_(c1D,o2D)
if(_oz(z,8,e,s,gg)){o2D.wxVkey=1
var a4D=_mz(z,'view',['bind:tap',9,'class',1],[],e,s,gg)
var t5D=_v()
_(a4D,t5D)
var e6D=function(o8D,b7D,x9D,gg){
var fAE=_v()
_(x9D,fAE)
if(_oz(z,13,o8D,b7D,gg)){fAE.wxVkey=1
}
fAE.wxXCkey=1
return x9D
}
t5D.wxXCkey=2
_2z(z,11,e6D,e,s,gg,t5D,'item','index','{{ item.addressId }}')
var cBE=_v()
_(a4D,cBE)
var hCE=function(cEE,oDE,oFE,gg){
var aHE=_v()
_(oFE,aHE)
if(_oz(z,16,cEE,oDE,gg)){aHE.wxVkey=1
}
aHE.wxXCkey=1
return oFE
}
cBE.wxXCkey=2
_2z(z,14,hCE,e,s,gg,cBE,'item','index','{{ item.addressId }}')
var tIE=_v()
_(a4D,tIE)
var eJE=function(oLE,bKE,xME,gg){
var fOE=_v()
_(xME,fOE)
if(_oz(z,19,oLE,bKE,gg)){fOE.wxVkey=1
}
fOE.wxXCkey=1
return xME
}
tIE.wxXCkey=2
_2z(z,17,eJE,e,s,gg,tIE,'item','index','{{ item.addressId }}')
_(o2D,a4D)
}
var l3D=_v()
_(c1D,l3D)
if(_oz(z,20,e,s,gg)){l3D.wxVkey=1
}
o2D.wxXCkey=1
l3D.wxXCkey=1
_(fWD,c1D)
_(xUD,fWD)
var oVD=_v()
_(xUD,oVD)
if(_oz(z,21,e,s,gg)){oVD.wxVkey=1
}
else{oVD.wxVkey=2
var cPE=_v()
_(oVD,cPE)
if(_oz(z,22,e,s,gg)){cPE.wxVkey=1
var oRE=_v()
_(cPE,oRE)
var cSE=function(lUE,oTE,aVE,gg){
var eXE=_mz(z,'view',['bindtap',24,'class',1,'data-addr',2,'data-businesstime',3,'data-coordinate',4,'data-id',5,'data-index',6,'data-len',7,'data-locationid',8,'data-name',9,'data-phone',10,'data-price',11,'key',12],[],lUE,oTE,gg)
var oZE=_n('view')
_rz(z,oZE,'class',37,lUE,oTE,gg)
var x1E=_v()
_(oZE,x1E)
if(_oz(z,38,lUE,oTE,gg)){x1E.wxVkey=1
}
var o2E=_v()
_(oZE,o2E)
if(_oz(z,39,lUE,oTE,gg)){o2E.wxVkey=1
}
x1E.wxXCkey=1
o2E.wxXCkey=1
_(eXE,oZE)
var bYE=_v()
_(eXE,bYE)
if(_oz(z,40,lUE,oTE,gg)){bYE.wxVkey=1
}
bYE.wxXCkey=1
_(aVE,eXE)
return aVE
}
oRE.wxXCkey=2
_2z(z,23,cSE,e,s,gg,oRE,'item','index','')
}
var hQE=_v()
_(oVD,hQE)
if(_oz(z,41,e,s,gg)){hQE.wxVkey=1
}
cPE.wxXCkey=1
hQE.wxXCkey=1
}
oVD.wxXCkey=1
_(r,xUD)
var f3E=_n('privacy-popup')
_(r,f3E)
_ai(oTD,x[1],e_,x[0],148,2)
var c4E=_v()
_(r,c4E)
var h5E=_oz(z,43,e,s,gg)
var o6E=_gd(x[0],h5E,e_,d_)
if(o6E){
var c7E=_1z(z,42,e,s,gg) || {}
var cur_globalf=gg.f
c4E.wxXCkey=3
o6E(c7E,c7E,c4E,gg)
gg.f=cur_globalf
}
else _w(h5E,x[0],149,14)
oTD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24_XC_8";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item_v2/subPackages/pages/chooseShop/chooseShop.wxml'] = [$gwx24_XC_8, './pages/item_v2/subPackages/pages/chooseShop/chooseShop.wxml'];else __wxAppCode__['pages/item_v2/subPackages/pages/chooseShop/chooseShop.wxml'] = $gwx24_XC_8( './pages/item_v2/subPackages/pages/chooseShop/chooseShop.wxml' );
	;__wxRoute = "pages/item_v2/subPackages/pages/chooseShop/chooseShop";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item_v2/subPackages/pages/chooseShop/chooseShop.js";define("pages/item_v2/subPackages/pages/chooseShop/chooseShop.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){return e&&e.__esModule?e:{default:e}}(require("./page"));new(require("../../../../../common/wqvue/indexv1.2").WqVue)(e.default);
},{isPage:true,isComponent:true,currentFile:'pages/item_v2/subPackages/pages/chooseShop/chooseShop.js'});require("pages/item_v2/subPackages/pages/chooseShop/chooseShop.js");