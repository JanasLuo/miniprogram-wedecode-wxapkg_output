$gwx44_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx44_XC_1 || [];
function gz$gwx44_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx44_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx44_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx44_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'allowMulti']])
Z([3,'onSubmit'])
Z([[7],[3,'extralParam']])
Z([[7],[3,'list']])
Z([[7],[3,'mainGoods']])
Z([[7],[3,'selections']])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx44_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx44_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx44_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx44_XC_1=true;
var x=['./pages/cart_gift_jd/index.wxml','../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx44_XC_1_1()
var b3=e_[x[0]].i
var o4=_mz(z,'gifts',['allowMulti',0,'bind:submit',1,'extralParam',1,'list',2,'mainGoods',3,'selections',4],[],e,s,gg)
_(r,o4)
_ai(b3,x[1],e_,x[0],2,2)
var x5=_v()
_(r,x5)
var o6=_oz(z,7,e,s,gg)
var f7=_gd(x[0],o6,e_,d_)
if(f7){
var c8=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
x5.wxXCkey=3
f7(c8,c8,x5,gg)
gg.f=cur_globalf
}
else _w(o6,x[0],3,14)
b3.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx44_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx44_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cart_gift_jd/index.wxml'] = [$gwx44_XC_1, './pages/cart_gift_jd/index.wxml'];else __wxAppCode__['pages/cart_gift_jd/index.wxml'] = $gwx44_XC_1( './pages/cart_gift_jd/index.wxml' );
	;__wxRoute = "pages/cart_gift_jd/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cart_gift_jd/index.js";define("pages/cart_gift_jd/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../bases/page.js"),i=function(t){if(t&&t.__esModule)return t;var i={};if(null!=t)for(var o in t)Object.prototype.hasOwnProperty.call(t,o)&&(i[o]=t[o]);return i.default=t,i}(require("../cart/pack_jd/models/model")),o=require("../../common/utils"),e={allowMulti:!1,list:[],mainGoods:{},onSubmit:function(){}};new t.JDPage({_product:{},onLoad:function(t){var o=this,a=t.product,n=void 0===a?{}:a,s=t.onSubmit,u=void 0===s?e.onSubmit:s,m=t.extralParam,r=void 0===m?{}:m,c=t.versionId,l=void 0===c?"":c;if(Object.keys(n).length||wx.showModal({title:"提示",content:"未找到商品的赠品信息，请\b\b稍候再试",showCancel:!1,success:function(t){t.confirm&&wx.navigateBack()}}),l){var d=t.product.gifts,f={giftPoolPromoId:d.giftPoolPromoId,giftPoolSelectedSku:d.giftPoolSelectedSku};i.modifyGift(f).then(function(t){Object.assign(n.gifts,{listGiftPools:t}),o.handleGiftData(n,r,l)}).catch(function(t){o.handleGiftData(n,r,l)})}else this.handleGiftData(n,r,l);"function"==typeof u&&(this._onSubmit=u)},onSubmit:function(t){this._onSubmit&&this._onSubmit(Object.assign(t.detail,{product:this._product})),wx.navigateBack()},handleGiftData:function(t,i,e){this._product=t;var a=28==t.giftPoolType,n={image:t.mainSku.image,price:t.price,num:t.num,name:t.mainSku.name,id:t.mainSku.id},s=function(){var i=(t.gifts||{}).listGiftPools;return(void 0===i?[]:i).map(function(t){return{name:t.PoolName||t.poolName,no:t.PoolNo||t.poolNo,items:t.skus.map(function(t){return{id:t.id,image:e&&t.image&&t.image.startsWith("jfs")?(0,o.getImg)("http://img10.360buyimg.com/n4/"+t.image,175):t.image,name:t.name,num:t.num,checked:2==t.selectState}})}})}();Object.assign(this.data,{mainGoods:n,allowMulti:a,list:s,extralParam:i}),this.setData(this.data)}});
},{isPage:true,isComponent:true,currentFile:'pages/cart_gift_jd/index.js'});require("pages/cart_gift_jd/index.js");