$gwx9_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_12 || [];
function gz$gwx9_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,''])
Z([3,'btn-reset-in-result'])
Z([3,'default'])
Z([3,'onStepToShareOrRebate'])
Z([3,'share-rebate'])
Z([[7],[3,'activityType']])
Z([[7],[3,'pictureUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_12=true;
var x=['./finance-ext/pages/result/components/share-coupon/share-coupon.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_12_1()
var cUC=_mz(z,'button',['bindgetuserinfo',0,'class',1,'openType',1],[],e,s,gg)
var oVC=_mz(z,'image',['bindtap',3,'class',1,'data-couponType',2,'src',3],[],e,s,gg)
_(cUC,oVC)
_(r,cUC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-ext/pages/result/components/share-coupon/share-coupon.wxml'] = [$gwx9_XC_12, './finance-ext/pages/result/components/share-coupon/share-coupon.wxml'];else __wxAppCode__['finance-ext/pages/result/components/share-coupon/share-coupon.wxml'] = $gwx9_XC_12( './finance-ext/pages/result/components/share-coupon/share-coupon.wxml' );
	;__wxRoute = "finance-ext/pages/result/components/share-coupon/share-coupon";__wxRouteBegin = true;__wxAppCurrentFile__="finance-ext/pages/result/components/share-coupon/share-coupon.js";define("finance-ext/pages/result/components/share-coupon/share-coupon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{unionId:{type:String},item:{type:Object,observer:function(t){console.log(t),this.setData({activityType:t.activityType||0,activityId:t.activityId||"",pictureUrl:t.pictureUrl||this.data.pictureUrl})}}},data:{start:"",activityType:"",activityId:"",pictureUrl:"https://s3plus.meituan.net/v1/mss_e2821d7f0cfe4ac1bf9202ecf9590e67/cdn-prod/file:44411a40/img_redpack.png"},methods:{onStepToShareOrRebate:function(){this.triggerEvent("stepToShareOrRebate",this.data.activityType)}},ready:function(){var t=this;this.timer=setTimeout((function(){t.setData({start:!0})}),2e3)}});
},{isPage:false,isComponent:true,currentFile:'finance-ext/pages/result/components/share-coupon/share-coupon.js'});require("finance-ext/pages/result/components/share-coupon/share-coupon.js");