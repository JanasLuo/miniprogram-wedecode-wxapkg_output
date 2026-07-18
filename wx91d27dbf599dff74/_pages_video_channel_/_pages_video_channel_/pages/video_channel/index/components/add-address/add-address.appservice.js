$gwx11_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_4 || [];
function gz$gwx11_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_4=true;
var x=['./pages/video_channel/index/components/add-address/add-address.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_4_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/components/add-address/add-address.wxml'] = [$gwx11_XC_4, './pages/video_channel/index/components/add-address/add-address.wxml'];else __wxAppCode__['pages/video_channel/index/components/add-address/add-address.wxml'] = $gwx11_XC_4( './pages/video_channel/index/components/add-address/add-address.wxml' );
	;__wxRoute = "pages/video_channel/index/components/add-address/add-address";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/index/components/add-address/add-address.js";define("pages/video_channel/index/components/add-address/add-address.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var i in n)Object.prototype.hasOwnProperty.call(n,i)&&(t[i]=n[i])}return t},e=function(t){return t&&t.__esModule?t:{default:t}}(require("../../../api/index.js")),n=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var n in t)Object.prototype.hasOwnProperty.call(t,n)&&(e[n]=t[n]);return e.default=t,e}(require("../../../../../common/toast/toast")),i=require("../../../../../bases/component.js"),o=require("../../../../../common/utils"),r=require("../../../common/log");new i.JDComponent({properties:{activityId:{type:String,value:""},videoId:{type:String,value:""},encryptValue:{type:String,value:""},addressInfo:{type:Object,value:{}},addressFlag:{type:String,value:0,observer:function(t){this.setData({elementDisabled:1==t})}}},data:{elementDisabled:!1},created:function(){this.formSubmit=(0,o.throttle)(this.formSubmit,2e3),this.triggerEventFun=(0,o.debounce)(this.triggerEventFun,200)},methods:{triggerEventFun:function(t,e,n){this.triggerEvent(t,e,n)},showToast:function(t){var e=arguments.length>1&&void 0!==arguments[1]&&arguments[1];n.show({page:this.page,icon:e?n.ICON.SUCCESS:n.ICON.WARNING,content:t})},dispatchEvent:function(t,e){this.triggerEventFun("addstatus",{status:t,addressInfo:e,type:"bubblePush"})},postAddressInfo:function(t){var n=this;e.default.addAddress(t,!0).then(function(e){"number"==typeof e?(n.showToast("提交成功",!0),n.setData({elementDisabled:!0}),n.dispatchEvent(1,t)):(n.dispatchEvent(2,t),n.showToast(e))})},formSubmit:function(e){var n=this,i=this.data,o=i.videoId,a=void 0===o?"":o,s=i.activityId,d=void 0===s?"":s,u=i.encryptValue,c=void 0===u?"":u,l=i.elementDisabled,v=void 0!==l&&l,f=t({},e.detail.value,{activityId:d,encryptRewardValue:c});v||(Object.values(e.detail.value).some(function(t){return 0===t.length})?this.showToast("请填写全部信息后再提交"):(r.ZwReport.click({pageId:"W_jdgwxcx_video",eid:"W_jdgwxcx_videofans_Submit",eparam:{contentid:a||"-100",activityid:d||"-100"}}),wx.showModal({title:"是否确认提交？",content:"提交地址后不可修改，请仔细填写地址",success:function(t){t.confirm&&n.postAddressInfo(f,!0)}})))}}});
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/index/components/add-address/add-address.js'});require("pages/video_channel/index/components/add-address/add-address.js");