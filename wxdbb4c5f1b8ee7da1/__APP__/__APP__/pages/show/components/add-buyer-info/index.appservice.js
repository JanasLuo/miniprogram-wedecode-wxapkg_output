$gwx_XC_60=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_60 || [];
function gz$gwx_XC_60_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_60_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_60_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_60_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_60_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_60_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_60=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_60=true;
var x=['./pages/show/components/add-buyer-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_60_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_60";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_60();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/components/add-buyer-info/index.wxml'] = [$gwx_XC_60, './pages/show/components/add-buyer-info/index.wxml'];else __wxAppCode__['pages/show/components/add-buyer-info/index.wxml'] = $gwx_XC_60( './pages/show/components/add-buyer-info/index.wxml' );
	;__wxRoute = "pages/show/components/add-buyer-info/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/components/add-buyer-info/index.js";define("pages/show/components/add-buyer-info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var i=arguments[t];for(var r in i)Object.prototype.hasOwnProperty.call(i,r)&&(e[r]=i[r])}return e},t=require("../../../../scripts/store"),i=getApp(),r={userName:{reg:/^.{2,50}$/,required:!0,tips:"姓名限制在2-50个字符，请重新输入"},mobile:{reg:/^1[3456789]\d{9}$/,require:!0,tips:"请填写正确的手机号"}};Component({properties:{projectId:{type:String,value:""},areaCode:{type:String,value:"86",observer:function(e){var t=!this.inputValidate();this.setData({disabled:t})}}},data:{PREFIX:"https://wx.maoyan.com/maoyansh/myshow/ajax",userName:"",mobile:"",isDefault:!1,submiting:!1,isProjectBuyer:0,id:null,disabled:!0,isFirstAdd:!1},attached:function(){this.initEditInfo()},methods:{initEditInfo:function(){var i=t.get("edited-buyerInfo");i&&(this.setData(e({},i,{projectId:this.properties.projectId,disabled:!1})),t.remove("edited-buyerInfo"));var r=t.get("isFirstAdd");if(r){var a=r.isFirstAdd;this.setData({isFirstAdd:a,isDefault:a}),t.remove("isFirstAdd")}},handleChange:function(e){var t=e.currentTarget.id,i=e.detail.value;this.setData(function(e,t,i){return t in e?Object.defineProperty(e,t,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[t]=i,e}({},t,i));var r=!this.inputValidate();this.setData({disabled:r})},choosePhoneCode:function(){i.goto("/pages/showsubs/telephone-directory/index")},inputValidate:function(){var e=this.data,t=e.userName,i=e.mobile,a=e.areaCode,s=r.userName.reg.test(t),n="86"===String(a)?r.mobile.reg.test(i):/^[0-9]*$/.test(i);return s&&n},handleSwitch:function(e){this.data.isFirstAdd||this.setData({isDefault:!this.data.isDefault})},formSubmit:function(e){var t=e.detail.value,i=void 0,a=void 0,s=void 0;try{Object.keys(t).forEach((function(e){if(i=r[e],a=t[e].trim(),s=i.reg,i.required&&!s.test(a))throw new Error(i.tips)}))}catch(e){return this.triggerEvent("submitError",e.message),!1}this.saveBuyerInfo(t)},saveBuyerInfo:function(t){var r=this,a=this.data,s=a.PREFIX,n=a.isDefault,o=a.id,d=a.areaCode,u=e({},t,{areaCode:d,isDefault:n?1:0,id:o});i.request().post(s+"/buyer/save").query({token:i.$user.token,sellChannel:7}).send(e({},u)).header({"content-type":"application/json"}).end().then((function(e){return e.body})).then((function(e){var t=e.code,i=e.msg;200!==t?r.triggerEvent("submitError",i):r.triggerEvent("submitSuccess",u)})).catch()}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/components/add-buyer-info/index.js'});require("pages/show/components/add-buyer-info/index.js");