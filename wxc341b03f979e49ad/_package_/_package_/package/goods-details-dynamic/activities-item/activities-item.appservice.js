$gwx1_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_11 || [];
function gz$gwx1_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClick'])
Z([3,'container'])
Z([a,[3,'margin-top:'],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,0]],[1,''],[1,'15rpx;']]])
Z([[7],[3,'tagIcon']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_11=true;
var x=['./package/goods-details-dynamic/activities-item/activities-item.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_11_1()
var cWH=_mz(z,'view',['catchtap',0,'class',1,'style',1],[],e,s,gg)
var oXH=_v()
_(cWH,oXH)
if(_oz(z,3,e,s,gg)){oXH.wxVkey=1
}
oXH.wxXCkey=1
_(r,cWH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/goods-details-dynamic/activities-item/activities-item.wxml'] = [$gwx1_XC_11, './package/goods-details-dynamic/activities-item/activities-item.wxml'];else __wxAppCode__['package/goods-details-dynamic/activities-item/activities-item.wxml'] = $gwx1_XC_11( './package/goods-details-dynamic/activities-item/activities-item.wxml' );
	;__wxRoute = "package/goods-details-dynamic/activities-item/activities-item";__wxRouteBegin = true;__wxAppCurrentFile__="package/goods-details-dynamic/activities-item/activities-item.js";define("package/goods-details-dynamic/activities-item/activities-item.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../adapter/index.js").wxAPI.navigateTo,i=require("../../../api/analytics.js").event;require("../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{index:{type:Number,value:0},tagIcon:{type:String,value:""},desc:{type:String,value:""},schemeUrl:{type:String,value:""},actType:{type:String,value:""},reportData:{type:Object,value:{poi_id:"",spu_id:"",sku_id:"",activity_id:""}}},data:{},attached:function(){this.__logActivities("view","b_cyjf3xzl")},methods:{onClick:function(){this.__logActivities("click","b_40vn9ywn"),this.data.schemeUrl&&t({url:this.data.schemeUrl})},__logActivities:function(t,e){var a=this.data.reportData,c=a.poi_id,s=a.spu_id,p=a.activity_id;i({event_type:t,val_bid:e,val_lab:{poi_id:c,spu_id:s,custom:{activity_id:p,act_type:this.data.actType}}})}}});
},{isPage:false,isComponent:true,currentFile:'package/goods-details-dynamic/activities-item/activities-item.js'});require("package/goods-details-dynamic/activities-item/activities-item.js");