$gwx8_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_0 || [];
function gz$gwx8_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showBar']])
Z([3,'notify-bar-container'])
Z([[2,'==='],[[7],[3,'barType']],[1,'image']])
Z([[2,'==='],[[7],[3,'barType']],[1,'text']])
Z([3,'clickNotifyBar'])
Z([3,'guide-notify-area-text'])
Z([[7],[3,'notifyArrowStatus']])
Z([[2,'==='],[[7],[3,'barType']],[1,'tagAndText']])
Z(z[4])
Z([3,'tags-text-area'])
Z([[7],[3,'barTagAndTextList']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'tag']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_0=true;
var x=['./finance/components/notifyBar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_0_1()
var tM=_v()
_(r,tM)
if(_oz(z,0,e,s,gg)){tM.wxVkey=1
var eN=_n('view')
_rz(z,eN,'class',1,e,s,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,2,e,s,gg)){bO.wxVkey=1
}
else if(_oz(z,3,e,s,gg)){bO.wxVkey=2
var oP=_mz(z,'view',['bindtap',4,'class',1],[],e,s,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,6,e,s,gg)){xQ.wxVkey=1
}
xQ.wxXCkey=1
_(bO,oP)
}
else if(_oz(z,7,e,s,gg)){bO.wxVkey=3
var oR=_mz(z,'view',['bindtap',8,'class',1],[],e,s,gg)
var fS=_v()
_(oR,fS)
var cT=function(oV,hU,cW,gg){
var lY=_v()
_(cW,lY)
if(_oz(z,12,oV,hU,gg)){lY.wxVkey=1
}
lY.wxXCkey=1
return cW
}
fS.wxXCkey=2
_2z(z,10,cT,e,s,gg,fS,'item','index','index')
_(bO,oR)
}
bO.wxXCkey=1
_(tM,eN)
}
tM.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance/components/notifyBar/index.wxml'] = [$gwx8_XC_0, './finance/components/notifyBar/index.wxml'];else __wxAppCode__['finance/components/notifyBar/index.wxml'] = $gwx8_XC_0( './finance/components/notifyBar/index.wxml' );
	;__wxRoute = "finance/components/notifyBar/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance/components/notifyBar/index.js";define("finance/components/notifyBar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../finance/@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../finance/@babel/runtime/helpers/typeof"),i=require("../../../finance/@babel/runtime/helpers/objectSpread2"),r=e(require("../utils/report.js")),n=e(require("../utils/mixins.js")),o=require("../utils/constants.js");Component({behaviors:[n.default],properties:{config:{type:Object,value:{value:{},extraInfo:{},uploadInfo:{}},observer:function(){this.initNotifybar()}},extraParams:{type:Object,value:{openId:"",appId:""}},reportConfig:{type:Object,value:{viewKey:"showNotifyBar",clickKey:"clickNotifyBar"}},commonReportData:{type:Object,value:{}}},data:{showBar:!1},methods:{initNotifybar:function(){this.hasConfig()&&((this.properties.config.value||{}).isOpen&&(this.notifyBarReport(this.properties.reportConfig.viewKey),this.setData({showBar:!0,hasConfig:this.hasConfig(),isBusinessCustom:this.isBusinessCustom(),barType:this.barType(),barTypeNum:this.barTypeNum(),notifyArrowStatus:this.notifyArrowStatus(),notifyText:this.notifyText(),barImgUrl:this.barImgUrl(),barTagAndTextList:this.barTagAndTextList()})))},clickNotifyBar:function(){var e=this.properties,t=e.config,i=e.reportConfig.clickKey,r=void 0===i?"":i,n=t.value||{},o=n.turnType,a=n.turnUrl,s=void 0===a?"":a,u=(n.name,n.turnAppId);switch(this.notifyBarReport(r),o){case 2:var p=this.handleUrlTemplate(s);wx.navigateTo({url:"/finance-ext/pages/webview/index?target=".concat(encodeURIComponent(p))});break;case 5:wx.navigateTo({url:this.handleUrlTemplate(s)});break;case 6:wx.navigateToMiniProgram({appId:u,path:this.handleUrlTemplate(s),fail:function(){}})}},notifyBarReport:function(e){if(e){var t=this.properties.config,n=t.env,o=void 0===n?"":n,a=t.value,s=void 0===a?{}:a,u=s.adId,p=void 0===u?"":u,c=s.name,f=void 0===c?"":c,h=i(i({},this.getReportBizParam()),{},{current_comp_activity_id:p,notice_type:this.barTypeNum()});(0,r.default)(e,i(i({adId:p,name:f,env:o},this.properties.commonReportData),{},{biz_param:h}))}},hasConfig:function(){var e=this.properties.config;return!(void 0===e.value||"object"===t(e.value)&&!Object.keys(e.value).length)},isBusinessCustom:function(){return"BUSINESS"===(this.properties.config.value||{}).customContentSource},barType:function(){var e=(this.properties.config.value||{}).notifyBarType;return void 0===e?"":e},barTypeNum:function(){var e=o.BAR_TYPE_MAP[this.barType()];return e="number"==typeof e?e:o.BAR_TYPE_MAP.other,e},notifyArrowStatus:function(){var e=this.properties.config.value||{},t=e.turnType;e.turnUrl;return!(!this.hasConfig()||"text"!==this.barType()||1===t)},notifyText:function(){var e=this.properties.config.value||{},t=e.notifyBarContent,i=void 0===t?"":t,r=e.content;return this.isBusinessCustom()?r:i},barImgUrl:function(){var e=this.properties.config.value||{},t=e.notifyBarImgUrl,i=void 0===t?"":t,r=e.content;return this.isBusinessCustom()?r:i},barTagAndTextList:function(){var e=this.properties.config.value||{},t=e.notifyBarContent,i=void 0===t?[]:t,r=e.content,n=void 0===r?[]:r,o=this.isBusinessCustom()?n:i;return o&&Array.isArray(o)&&o.length?o.length>2?o.slice(0,2):o:[]}}});
},{isPage:false,isComponent:true,currentFile:'finance/components/notifyBar/index.js'});require("finance/components/notifyBar/index.js");