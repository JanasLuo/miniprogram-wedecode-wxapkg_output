$gwx10_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_37 || [];
function gz$gwx10_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_37=true;
var x=['./tool-package/pages/finance/loan-limit-result/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_37_1()
var cBL=_v()
_(r,cBL)
if(_oz(z,0,e,s,gg)){cBL.wxVkey=1
}
var hCL=_n('app-privacy-setting')
_rz(z,hCL,'id',1,e,s,gg)
_(r,hCL)
cBL.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/finance/loan-limit-result/index.wxml'] = [$gwx10_XC_37, './tool-package/pages/finance/loan-limit-result/index.wxml'];else __wxAppCode__['tool-package/pages/finance/loan-limit-result/index.wxml'] = $gwx10_XC_37( './tool-package/pages/finance/loan-limit-result/index.wxml' );
	;__wxRoute = "tool-package/pages/finance/loan-limit-result/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/finance/loan-limit-result/index.js";define("tool-package/pages/finance/loan-limit-result/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=i(require("../../../../requests/request.js")),n=i(require("../../../../utils/debounce.js")),r=i(require("../../../../utils/util.js"));function i(e){return e&&e.__esModule?e:{default:e}}var s=getApp().AH_STAT;Page({data:{loadStr:"",cityId:0,moreData:{title:"查看更多",linkUrl:"https://m.mall.autohome.com.cn/wowfe/zulin/list"},list:[]},onLoad:function(e){var t=this;s.Event.stat("evt","pv","auto_10%_down_payment_loan_success_pv"),this.setData({loadStr:e.loadStr,cityId:e.cityId},(function(){t.getBaseData()}))},toMore:(0,n.default)((function(e){var t=e.currentTarget.dataset.item;wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent(t.linkUrl))}),s.Event.stat("evt","click","auto_10%_down_payment_loan_success_click",{typeid:1})}),300),toDetail:(0,n.default)((function(e){var t=e.currentTarget.dataset.item;try{s.Event.stat("evt","click","auto_10%_down_payment_loan_success_click",{typeid:0,seriesid:t.seriesId,specid:t.specId})}catch(e){}var a=getCurrentPages(),n=a.map((function(e){return e.route})),i=n.indexOf("tool-package/pages/finance/index"),c=n.indexOf("tool-package/pages/finance/loan-limit-result/index"),l=r.default.setQueryParam({objectid:t.itemId,seriesid:t.seriesId,specid:t.specId,linkid:""});i>=0&&c>i?(a[i].setData({reloadPage:"/tool-package/pages/finance/index".concat(l)}),wx.navigateBack({delta:c-i})):(a[a.length-2].setData({reloadPage:"/tool-package/pages/finance/index".concat(l)}),wx.navigateBack())}),300),getBaseData:function(){var n=this;return t(e().mark((function t(){var r,i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=n.data.cityId,e.prev=1,e.next=4,a.default.getFinanceZhizuApi({data:{_appid:"mall",urltype:"list",cityId:r}});case 4:if(0!==(i=e.sent).returncode||!i.result.list||!i.result.list.length){e.next=10;break}console.log("精选列表",i.result),n.setData({list:i.result.list.slice(0,4)}),e.next=11;break;case 10:throw i;case 11:e.next=16;break;case 13:e.prev=13,e.t0=e.catch(1),console.error("精选列表",e.t0);case 16:case"end":return e.stop()}}),t,null,[[1,13]])})))()}});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/finance/loan-limit-result/index.js'});require("tool-package/pages/finance/loan-limit-result/index.js");