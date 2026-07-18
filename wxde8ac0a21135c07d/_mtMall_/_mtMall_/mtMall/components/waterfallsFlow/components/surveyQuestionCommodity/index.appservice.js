$gwx96_XC_98=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx96_XC_98 || [];
function gz$gwx96_XC_98_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx96_XC_98_1)return __WXML_GLOBAL__.ops_cached.$gwx96_XC_98_1
__WXML_GLOBAL__.ops_cached.$gwx96_XC_98_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx96_XC_98_1);return __WXML_GLOBAL__.ops_cached.$gwx96_XC_98_1
}
__WXML_GLOBAL__.ops_set.$gwx96_XC_98=z;
__WXML_GLOBAL__.ops_init.$gwx96_XC_98=true;
var x=['./mtMall/components/waterfallsFlow/components/surveyQuestionCommodity/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx96_XC_98_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx96_XC_98";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx96_XC_98();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtMall/components/waterfallsFlow/components/surveyQuestionCommodity/index.wxml'] = [$gwx96_XC_98, './mtMall/components/waterfallsFlow/components/surveyQuestionCommodity/index.wxml'];else __wxAppCode__['mtMall/components/waterfallsFlow/components/surveyQuestionCommodity/index.wxml'] = $gwx96_XC_98( './mtMall/components/waterfallsFlow/components/surveyQuestionCommodity/index.wxml' );
	;__wxRoute = "mtMall/components/waterfallsFlow/components/surveyQuestionCommodity/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtMall/components/waterfallsFlow/components/surveyQuestionCommodity/index.js";define("mtMall/components/waterfallsFlow/components/surveyQuestionCommodity/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),i=e(require("../../../../utils/context.js")),n=require("../../../../utils/util.js"),u=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("mtMall",{privacyMode:!0}),o={mv:"b_shangou_ol_sp_group_ol41vshm_mv",mc:"b_shangou_ol_sp_group_ol41vshm_mc"};Component({properties:{surveyData:{type:Object,value:{}},lxParams:{type:Object},tabName:{type:String,value:""},tabIndex:{type:Number,value:0}},data:{},ready:function(){this.surveyMV()},lifetimes:{ready:function(){this.surveyMV()}},observers:{lxParams:function(e){if(e){var t=e.g_source;this.gSourceData={g_source:t||""}}}},methods:{surveyMV:function(){var e,t=o.mv,r=(null===(e=this.data)||void 0===e?void 0:e.surveyData)||{},a=r.surveyId,i=void 0===a?0:a,u=r.lxIndex,s=void 0===u?0:u,d=r.traceId,c=void 0===d?"":d,l=r.stid,m=void 0===l?"":l,v=this.properties,p=v.tabName,b=v.tabIndex;n.lxCore.lx.moduleView(t,{survey_id:i,index:s,traceid:c,tab_name:p,tab_index:b,stid:m,g_source:this.gSourceData.g_source})},adjustAndOpenUrl:function(){var e=arguments;return a(r().mark((function t(){var a,o,s,d,c;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a=e.length>0&&void 0!==e[0]?e[0]:""){t.next=3;break}return t.abrupt("return");case 3:if(!i.default.isMMP){t.next=19;break}return o="",t.next=7,(0,n.getSystemInfo)();case 7:if(s=t.sent,d=s.app,"group"===(c=void 0===d?"":d)&&(o="imeituan://www.meituan.com/web?url=".concat(encodeURIComponent(a))),"waimai"===c&&(o="meituanwaimai://waimai.meituan.com/browser?inner_url=".concat(encodeURIComponent(a))),"mtmall"===c&&(o="meituanmall://tuanhaohuo.meituan.com/meituanmall/web?url=".concat(encodeURIComponent(a))),"meituanyouxuan_app"!==c){t.next=16;break}return(0,n.openPageH5)(a),t.abrupt("return");case 16:u.openLink({url:o,success:function(){},fail:function(e){}}),t.next=20;break;case 19:(0,n.openPageH5)(a);case 20:case"end":return t.stop()}}),t)})))()},handleClickSurvey:function(e){var r,a=(null===(r=this.data)||void 0===r?void 0:r.surveyData)||{},i=a.traceId,u=void 0===i?"":i,s=a.stid,d=void 0===s?"":s,c=a.lxIndex,l=void 0===c?0:c,m=this.properties,v=m.tabName,p=void 0===v?"":v,b=m.tabIndex,x=void 0===b?0:b,_=(e.currentTarget||{}).dataset,g=_.surveyId,h=_.surveyUrl,f=o.mc,y={survey_id:g,index:l,traceid:u,tab_name:p,tab_index:x,stid:d,g_source:this.gSourceData.g_source};this.triggerEvent("cardSetTag",t({bid:f},y)),n.lxCore.lx.moduleClick(f,t({},y)),this.adjustAndOpenUrl(h)}}});
},{isPage:false,isComponent:true,currentFile:'mtMall/components/waterfallsFlow/components/surveyQuestionCommodity/index.js'});require("mtMall/components/waterfallsFlow/components/surveyQuestionCommodity/index.js");