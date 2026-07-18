$gwx59_XC_88=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_88 || [];
function gz$gwx59_XC_88_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_88_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_88_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_88_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'couponList']])
Z([3,'index'])
Z([[10],[[7],[3,'item']]])
Z([3,'coupon-item'])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_88_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_88_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_88=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_88=true;
var x=['./sub_drug/sub-drug-inner/sub-im/components-inquiry/coupon-list/index.wxml','../coupon-remain-modal/template/coupon-item.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_88_1()
var oHBB=e_[x[0]].i
_ai(oHBB,x[1],e_,x[0],1,1)
var lIBB=_v()
_(r,lIBB)
var aJBB=function(eLBB,tKBB,bMBB,gg){
var xOBB=_v()
_(bMBB,xOBB)
var oPBB=_oz(z,3,eLBB,tKBB,gg)
var fQBB=_gd(x[0],oPBB,e_,d_)
if(fQBB){
var cRBB=_1z(z,2,eLBB,tKBB,gg) || {}
var cur_globalf=gg.f
xOBB.wxXCkey=3
fQBB(cRBB,cRBB,xOBB,gg)
gg.f=cur_globalf
}
else _w(oPBB,x[0],1,232)
return bMBB
}
lIBB.wxXCkey=2
_2z(z,0,aJBB,e,s,gg,lIBB,'item','index','index')
oHBB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_88";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_88();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_drug/sub-drug-inner/sub-im/components-inquiry/coupon-list/index.wxml'] = [$gwx59_XC_88, './sub_drug/sub-drug-inner/sub-im/components-inquiry/coupon-list/index.wxml'];else __wxAppCode__['sub_drug/sub-drug-inner/sub-im/components-inquiry/coupon-list/index.wxml'] = $gwx59_XC_88( './sub_drug/sub-drug-inner/sub-im/components-inquiry/coupon-list/index.wxml' );
	;__wxRoute = "sub_drug/sub-drug-inner/sub-im/components-inquiry/coupon-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_drug/sub-drug-inner/sub-im/components-inquiry/coupon-list/index.js";define("sub_drug/sub-drug-inner/sub-im/components-inquiry/coupon-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/toArray"),e=require("../../../../../shangou/utils/format-time.js");Component({options:{multipleSlots:!0},properties:{originCouponList:{type:Array,default:[],observer:function(i){if(i&&i.length){var r=i.map((function(i){var r=i;if(2===r.type){var o=r.amount.split(""),n=t(o),s=n[0],a=n.slice(1);r.amountFirst=s,r.amountRest=a.join("")}return r.endTimeStr=e(i.endTime,"yyyy.MM.dd"),r}));this.setData({couponList:r})}}},title:{type:String,default:"标题"}},data:{couponList:null,title:""},methods:{}});
},{isPage:false,isComponent:true,currentFile:'sub_drug/sub-drug-inner/sub-im/components-inquiry/coupon-list/index.js'});require("sub_drug/sub-drug-inner/sub-im/components-inquiry/coupon-list/index.js");