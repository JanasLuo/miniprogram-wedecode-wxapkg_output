$gwx96_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx96_XC_13 || [];
function gz$gwx96_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx96_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx96_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx96_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'scroll-view'])
Z([1,true])
Z(z[2])
Z(z[2])
Z(z[2])
Z([1,false])
Z(z[6])
Z(z[6])
Z([3,'index'])
Z([3,'coupon'])
Z([[7],[3,'couponList']])
Z([[6],[[7],[3,'coupon']],[3,'channelUrlKey']])
Z([3,'handleCouponClick'])
Z([3,'couponSetTag'])
Z([3,'updateCouponData'])
Z([[7],[3,'cid']])
Z([3,'coupon-item'])
Z([[7],[3,'coupon']])
Z([[7],[3,'index']])
Z([[7],[3,'lxParams']])
Z([[7],[3,'pageSource']])
Z([[7],[3,'poiId']])
Z([[7],[3,'size']])
})(__WXML_GLOBAL__.ops_cached.$gwx96_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx96_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx96_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx96_XC_13=true;
var x=['./mtMall/components/coupon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx96_XC_13_1()
var hEJ=_v()
_(r,hEJ)
if(_oz(z,0,e,s,gg)){hEJ.wxVkey=1
var oFJ=_mz(z,'scroll-view',['class',1,'enableFlex',1,'enhanced',2,'scrollWithAnimation',3,'scrollX',4,'scrollY',5,'showScrollbar',6,'throttle',7],[],e,s,gg)
var cGJ=_v()
_(oFJ,cGJ)
var oHJ=function(aJJ,lIJ,tKJ,gg){
var bMJ=_mz(z,'coupon-item',['bind:couponClick',13,'bind:couponSetTag',1,'bind:updateCouponData',2,'cid',3,'class',4,'couponData',5,'index',6,'lxParams',7,'pageSource',8,'poiId',9,'size',10],[],aJJ,lIJ,gg)
_(tKJ,bMJ)
return tKJ
}
cGJ.wxXCkey=4
_2z(z,11,oHJ,e,s,gg,cGJ,'coupon','index','{{coupon.channelUrlKey}}')
_(hEJ,oFJ)
}
hEJ.wxXCkey=1
hEJ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx96_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx96_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtMall/components/coupon/index.wxml'] = [$gwx96_XC_13, './mtMall/components/coupon/index.wxml'];else __wxAppCode__['mtMall/components/coupon/index.wxml'] = $gwx96_XC_13( './mtMall/components/coupon/index.wxml' );
	;__wxRoute = "mtMall/components/coupon/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtMall/components/coupon/index.js";define("mtMall/components/coupon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{couponList:{type:Array,value:[]},poiId:{type:Number},pageSource:{type:String,value:""},lxParams:{type:Object,value:{}},cid:{type:String,value:""}},lifetimes:{attached:function(){this.setCouponSize()}},attached:function(){this.setCouponSize()},data:{size:"normal",show:!1},methods:{setCouponSize:function(){var t=this.properties.couponList,e={show:t&&t.length};1===(null==t?void 0:t.length)&&(e.size="large"),this.setData(e)},updateCouponData:function(t){var e=t.detail;this.triggerEvent("updateCouponData",e)},handleCouponClick:function(t){var e=t.detail;this.triggerEvent("couponClick",e)}}});
},{isPage:false,isComponent:true,currentFile:'mtMall/components/coupon/index.js'});require("mtMall/components/coupon/index.js");