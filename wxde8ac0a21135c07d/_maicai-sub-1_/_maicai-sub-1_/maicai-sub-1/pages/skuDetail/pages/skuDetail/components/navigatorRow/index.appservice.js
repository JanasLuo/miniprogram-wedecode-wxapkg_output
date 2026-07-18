$gwx62_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx62_XC_24 || [];
function gz$gwx62_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx62_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx62_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx62_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onMvReport'])
Z([[7],[3,'mvBid']])
Z([[7],[3,'mvLxParams']])
Z([[8],'bottom',[[2,'?:'],[[7],[3,'isIpx']],[[2,'-'],[1,88]],[[2,'-'],[1,54]]]])
Z([3,'jump'])
Z([3,'navigator-row'])
Z([[2,'||'],[[7],[3,'protocol']],[1,'']])
Z([3,'slot'])
})(__WXML_GLOBAL__.ops_cached.$gwx62_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx62_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx62_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx62_XC_24=true;
var x=['./maicai-sub-1/pages/skuDetail/pages/skuDetail/components/navigatorRow/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx62_XC_24_1()
var x9K=_mz(z,'mv-component',['bind:mvReport',0,'mvBid',1,'mvLxParams',1,'mvMargins',2],[],e,s,gg)
var o0K=_mz(z,'view',['bindtap',4,'class',1,'data-protocol',2],[],e,s,gg)
var fAL=_n('slot')
_rz(z,fAL,'data-slot',7,e,s,gg)
_(o0K,fAL)
_(x9K,o0K)
_(r,x9K)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx62_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx62_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai-sub-1/pages/skuDetail/pages/skuDetail/components/navigatorRow/index.wxml'] = [$gwx62_XC_24, './maicai-sub-1/pages/skuDetail/pages/skuDetail/components/navigatorRow/index.wxml'];else __wxAppCode__['maicai-sub-1/pages/skuDetail/pages/skuDetail/components/navigatorRow/index.wxml'] = $gwx62_XC_24( './maicai-sub-1/pages/skuDetail/pages/skuDetail/components/navigatorRow/index.wxml' );
	;__wxRoute = "maicai-sub-1/pages/skuDetail/pages/skuDetail/components/navigatorRow/index";__wxRouteBegin = true;__wxAppCurrentFile__="maicai-sub-1/pages/skuDetail/pages/skuDetail/components/navigatorRow/index.js";define("maicai-sub-1/pages/skuDetail/pages/skuDetail/components/navigatorRow/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../maicai/mt-app-adaptor").getApp,t=require("../../../../../../../maicai/npm/query-string/index"),r=require("../../../../../../../maicai/utils/constants/protocol"),a=require("../../../../../../../maicai/utils/component"),i=e();a({data:{},properties:{skuId:{type:Number},leftText:{type:String,value:"促销"},protocol:{type:String,value:""},type:{type:Number},isIpx:{type:Boolean},mvBid:{type:String,value:""},mvLxParams:{type:Object,value:{}},mcBid:{type:String,value:""},mcLxParams:{type:Object,value:{}}},externalClasses:["external-class"],ready:function(){},methods:{jump:function(e){var a=e.currentTarget.dataset.protocol;if(a){this.data.mcBid&&(i.$lxLog.setLxTag("chaoshi",{c_z3tvouup:{bid:this.data.mcBid,message:""}}),i.$lxLog.mc(this.data.mcBid,this.data.mcLxParams));var o=a.trim(),s=o.substr(0,25),p=o.substr(25),u=null,n=!1;if(-1!==r.PROTOCOL_PRES.indexOf(s)&&r.OPERATE_PROTOCOL.forEach((function(e){if(!p.indexOf(e.protocol)){var r=(0,t.parseUrl)(a).query;u={operateType:e.operateType,query:{poiId:r.poi_id,skuId:r.sku_id}},n=!0}})),u){var c=(0,t.parseUrl)(a).query;switch(u.operateType){case r.POP_SERVICE:this.triggerEvent("showModal",{showingServiceList:!0});break;case r.POP_COUPON_PROMOTION:this.triggerEvent("showModal",{showingPromotionList:!0,promotionListQuery:c});break;default:return}}n||i.$router.jump(a)}},onMvReport:function(e){var t=e.detail,r=t.mvBid,a=t.mvLxParams;r&&i.$lxLog.mv(r,a)}}});
},{isPage:false,isComponent:true,currentFile:'maicai-sub-1/pages/skuDetail/pages/skuDetail/components/navigatorRow/index.js'});require("maicai-sub-1/pages/skuDetail/pages/skuDetail/components/navigatorRow/index.js");