$gwx42_XC_73=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_73 || [];
function gz$gwx42_XC_73_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_73_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_73_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_73_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'close'])
Z([3,'https://p0.meituan.net/travelcube/68d5bc6b4c2fc70a615f36a3d590411c1496.png'])
Z([[9],[[8],'width',[1,'28rpx']],[[8],'height',[1,'28rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_73_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_73_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_73=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_73=true;
var x=['./asyncCommonPackage/e368.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_73_1()
var oD7=_mz(z,'aebi',['isBlockImg',-1,'catch:tap',0,'src',1,'webpConf',1],[],e,s,gg)
_(r,oD7)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_73";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_73();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncCommonPackage/e368.wxml'] = [$gwx42_XC_73, './asyncCommonPackage/e368.wxml'];else __wxAppCode__['asyncCommonPackage/e368.wxml'] = $gwx42_XC_73( './asyncCommonPackage/e368.wxml' );
	;__wxRoute = "asyncCommonPackage/e368";__wxRouteBegin = true;__wxAppCurrentFile__="asyncCommonPackage/e368.js";define("asyncCommonPackage/e368.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,r=require("./_api.js").qw.Component,t=e().yx_req("./7ad3.js"),a=e().yx_req("./1838.js"),s=a(e().yx_req("./9af8.js")),c=require("./24f9.js"),u=e().yx_req("./2ed2.js"),n=a(e().yx_req("./b232.js")),o=require("./c10e.js");e().yx_req("./b8a1.js")(r),(0,c.defineComponent)({properties:{resourceType:{type:String,value:""},resourceId:{type:Number,value:-1},mcBid:{type:String,value:""},lxParams:{type:Object,value:{}}},methods:{close:function(){var e=this;return(0,s.default)(t.mark((function r(){var a,s,c,l,i,p,d,y;return t.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return s=e.data,c=s.mcBid,l=s.lxParams,c&&(null==(a=n.default.$lxLog)||a.mc(e.data.mcBid,l)),e.triggerEvent("close"),r.prev=3,i=e.data,p=i.resourceType,d=i.resourceId,y={resourceType:p},-1!==d&&(y.resourceId=d),r.next=9,(0,o.closeCallback)(y);case 9:r.next=14;break;case 11:r.prev=11,r.t0=r.catch(3),u.log.error("[close-btn]: close",r.t0);case 14:case"end":return r.stop()}}),r,null,[[3,11]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'asyncCommonPackage/e368.js'});require("asyncCommonPackage/e368.js");