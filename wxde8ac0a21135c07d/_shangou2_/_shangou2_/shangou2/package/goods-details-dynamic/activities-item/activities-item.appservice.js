$gwx58_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_10 || [];
function gz$gwx58_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClick'])
Z([3,'container'])
Z([a,[3,'margin-top:'],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,0]],[1,''],[1,'15rpx;']]])
Z([[7],[3,'tagIcon']])
Z([a,[3,'tag '],[[2,'?:'],[[2,'==='],[[7],[3,'actType']],[1,'56']],[1,'boom-product'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'actType']],[1,'17']],[1,'discount-limit-product'],[1,'']]])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_10=true;
var x=['./shangou2/package/goods-details-dynamic/activities-item/activities-item.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_10_1()
var b9I=_mz(z,'view',['catchtap',0,'class',1,'style',1],[],e,s,gg)
var o0I=_v()
_(b9I,o0I)
if(_oz(z,3,e,s,gg)){o0I.wxVkey=1
var xAJ=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(o0I,xAJ)
}
o0I.wxXCkey=1
o0I.wxXCkey=3
_(r,b9I)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou2/package/goods-details-dynamic/activities-item/activities-item.wxml'] = [$gwx58_XC_10, './shangou2/package/goods-details-dynamic/activities-item/activities-item.wxml'];else __wxAppCode__['shangou2/package/goods-details-dynamic/activities-item/activities-item.wxml'] = $gwx58_XC_10( './shangou2/package/goods-details-dynamic/activities-item/activities-item.wxml' );
	;__wxRoute = "shangou2/package/goods-details-dynamic/activities-item/activities-item";__wxRouteBegin = true;__wxAppCurrentFile__="shangou2/package/goods-details-dynamic/activities-item/activities-item.js";define("shangou2/package/goods-details-dynamic/activities-item/activities-item.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../shangou/adapter/index.js").wxAPI.navigateTo,i=require("../../../../shangou/api/analytics.js").event;Component({properties:{index:{type:Number,value:0},tagIcon:{type:String,value:""},desc:{type:String,value:""},schemeUrl:{type:String,value:""},actType:{type:String,value:""},reportData:{type:Object,value:{poi_id:"",spu_id:"",sku_id:"",activity_id:""}}},data:{},attached:function(){this.__logActivities("view","b_cyjf3xzl")},methods:{onClick:function(){this.__logActivities("click","b_40vn9ywn"),this.data.schemeUrl&&t({url:this.data.schemeUrl})},__logActivities:function(t,e){var a=this.data.reportData,s=a.poi_id,c=a.spu_id,n=a.activity_id;i({event_type:t,val_bid:e,val_lab:{poi_id:s,spu_id:c,custom:{activity_id:n,act_type:this.data.actType}}})}}});
},{isPage:false,isComponent:true,currentFile:'shangou2/package/goods-details-dynamic/activities-item/activities-item.js'});require("shangou2/package/goods-details-dynamic/activities-item/activities-item.js");