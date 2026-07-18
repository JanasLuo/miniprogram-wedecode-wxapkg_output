$gwx_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_2 || [];
function gz$gwx_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showDialog']])
Z([3,'close'])
Z([3,'supermarket'])
Z([3,'mach-container'])
Z([[7],[3,'templateData']])
Z([3,'super-message-dialog'])
Z([[7],[3,'templateId']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_2=true;
var x=['./components/activity-dialog/activity-dialog.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_2_1()
var x3C=_v()
_(r,x3C)
if(_oz(z,0,e,s,gg)){x3C.wxVkey=1
var o4C=_mz(z,'mach-container',['bind:close',1,'biz',1,'class',2,'machData',3,'moduleId',4,'templateId',5],[],e,s,gg)
_(x3C,o4C)
}
x3C.wxXCkey=1
x3C.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/activity-dialog/activity-dialog.wxml'] = [$gwx_XC_2, './components/activity-dialog/activity-dialog.wxml'];else __wxAppCode__['components/activity-dialog/activity-dialog.wxml'] = $gwx_XC_2( './components/activity-dialog/activity-dialog.wxml' );
	;__wxRoute = "components/activity-dialog/activity-dialog";__wxRouteBegin = true;__wxAppCurrentFile__="components/activity-dialog/activity-dialog.js";define("components/activity-dialog/activity-dialog.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../constants.js"),a=t(require("../../utils/business/errorInfoReport.js"));require("../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{activityDialogModuleList:{type:Object,observer:function(t,e){t!==e&&this.updateModuleList(t)}}},data:{showDialog:!1,showType:"",templateId:"",templateData:"",moduleList:[],currentModuleIndex:0},methods:{updateModuleList:function(t){if(t&&0!==t.length){var i=t.filter((function(t){return t&&t.module_data&&t.module_data.template_id===e.DIALOG_TEMPLATE_ID.COUPON_LIST_DIALOG}));if(i&&0!==i.length){var d=null;try{d=JSON.parse(i[0].module_data.template_data)}catch(t){return void a.default.reportErrorInfo("ditui-activity-dialog",JSON.stringify({codeTag:"activity-dialog:updateModuleList",stackTrace:t,moduleList:this.data.moduleList}))}this.setData({showDialog:!0,showType:i[0].type,templateId:i[0].module_data.template_id,templateData:d,moduleList:i,currentModuleIndex:0})}}},close:function(){this.data.currentModuleIndex>=this.data.moduleList.length-1&&this.setData({showDialog:!1});var t=this.data.currentModuleIndex+1,e=null;try{e=JSON.parse(this.data.moduleList[t].module_data.template_data)}catch(e){return a.default.reportErrorInfo("ditui-activity-dialog",JSON.stringify({codeTag:"activity-dialog:close",stackTrace:e,moduleList:this.data.moduleList,moduleIndex:t})),void this.setData({showDialog:!1})}this.setData({showDialog:!0,showType:this.data.moduleList[t].type,templateId:this.data.moduleList[t].module_data.template_id,templateData:e,currentModuleIndex:t})}}});
},{isPage:false,isComponent:true,currentFile:'components/activity-dialog/activity-dialog.js'});require("components/activity-dialog/activity-dialog.js");