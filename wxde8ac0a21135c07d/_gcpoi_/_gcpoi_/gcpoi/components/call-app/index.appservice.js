$gwx49_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx49_XC_5 || [];
function gz$gwx49_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx49_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx49_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'return false'])
Z([3,'contact-modal-container'])
Z([[2,'!'],[[7],[3,'showContactModal']]])
Z([3,'modal-image'])
Z([3,'https://p0.meituan.net/travelcube/27c0edfc15861e77192828fbc65380cf65984.png'])
Z([3,'hideMask'])
Z([3,'close-contact-btn'])
Z([3,'https://p0.meituan.net/travelcube/3bc20c1707eedd32a174198cba0cf1e85572.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx49_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx49_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx49_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx49_XC_5=true;
var x=['./gcpoi/components/call-app/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx49_XC_5_1()
var xAC=_mz(z,'view',['catchtouchmove',0,'class',1,'hidden',1],[],e,s,gg)
var oBC=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(xAC,oBC)
var fCC=_mz(z,'image',['bindtap',5,'class',1,'src',2],[],e,s,gg)
_(xAC,fCC)
_(r,xAC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx49_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx49_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['gcpoi/components/call-app/index.wxml'] = [$gwx49_XC_5, './gcpoi/components/call-app/index.wxml'];else __wxAppCode__['gcpoi/components/call-app/index.wxml'] = $gwx49_XC_5( './gcpoi/components/call-app/index.wxml' );
	;__wxRoute = "gcpoi/components/call-app/index";__wxRouteBegin = true;__wxAppCurrentFile__="gcpoi/components/call-app/index.js";define("gcpoi/components/call-app/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../utils/util.js"),e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("gnc",{privacyMode:!0});Component({properties:{pgName:{type:String,value:""},pushType:{type:String,value:""},typeId:{type:String,value:"",observer:"setPathUrl"},launchAppUrl:{type:String,value:""},fromAppShare:{type:Boolean,value:!0},btnName:{type:String,value:""},otherParams:{type:Object,value:{},observer:"setPathUrl"},lch:{type:String,value:"",observer:"setPathUrl"}},data:{pathUrl:"",canGuideService:!0,showContactModal:!1},attached:function(){var e=this;(0,t.request)("https://portal-portm.meituan.com/weapp/guide-service-config").then((function(t){var a=t&&t.data,r=a.canGuideService,s=a.toastMsg;e.setData({canGuideService:r}),e.toastMsg=s}))},ready:function(){},methods:{callAppSuccess:function(){this.triggerEvent("callAppSuccess")},callAppError:function(){var t=this.data.canGuideService;this.triggerEvent("callAppError"),t?this.setData({showContactModal:!0}):e.showToast({title:this.toastMsg,icon:"none",duration:2e3})},openContact:function(){this.triggerEvent("openContact")},hideMask:function(){this.setData({showContactModal:!1}),this.triggerEvent("handleMaskClick")},setPathUrl:function(){var e=this.properties,a=e.pgName,r=e.pushType,s=e.otherParams,n=e.typeId,i=e.lch,o="",p=getCurrentPages(),c=p[p.length-1];o="/".concat("deal"===r?(0,t.formatUrl)(c.route,Object.assign(c.options,{pg_name:a,push_type:r,did:n,lch:i},s)):(0,t.formatUrl)(c.route,Object.assign(c.options,{pg_name:a,push_type:r,lch:i},s))),console.log("pathUrl===>",o),this.setData({pathUrl:o})}}});
},{isPage:false,isComponent:true,currentFile:'gcpoi/components/call-app/index.js'});require("gcpoi/components/call-app/index.js");