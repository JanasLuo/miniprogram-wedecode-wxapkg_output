$gwx_XC_98=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_98 || [];
function gz$gwx_XC_98_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_98_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_98_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_98_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'!'],[[7],[3,'isLoad']]],[[6],[[7],[3,'list']],[3,'length']]])
Z([a,[[7],[3,'golbalClassName']],[3,' grayscaleEle resource '],[[2,'||'],[[2,'!'],[[6],[[7],[3,'list']],[3,'length']]],[1,'resource--light']]])
Z([[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
Z([[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,1]])
Z([[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_98_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_98_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_98=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_98=true;
var x=['./pages/home/component/feed-resource/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_98_1()
var lOY=_v()
_(r,lOY)
if(_oz(z,0,e,s,gg)){lOY.wxVkey=1
var aPY=_n('view')
_rz(z,aPY,'class',1,e,s,gg)
var tQY=_v()
_(aPY,tQY)
if(_oz(z,2,e,s,gg)){tQY.wxVkey=1
}
var eRY=_v()
_(aPY,eRY)
if(_oz(z,3,e,s,gg)){eRY.wxVkey=1
}
var bSY=_v()
_(aPY,bSY)
if(_oz(z,4,e,s,gg)){bSY.wxVkey=1
}
tQY.wxXCkey=1
eRY.wxXCkey=1
bSY.wxXCkey=1
_(lOY,aPY)
}
lOY.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_98";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_98();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/home/component/feed-resource/index.wxml'] = [$gwx_XC_98, './pages/home/component/feed-resource/index.wxml'];else __wxAppCode__['pages/home/component/feed-resource/index.wxml'] = $gwx_XC_98( './pages/home/component/feed-resource/index.wxml' );
	;__wxRoute = "pages/home/component/feed-resource/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/home/component/feed-resource/index.js";define("pages/home/component/feed-resource/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/toConsumableArray"),a=require("../../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),s=c(require("../../../../utils/debounce.js")),n=c(require("../../../../service/location.js")),i=c(require("../../../../utils/cache/cacheutil.js")),u=c(require("../../../../utils/dayjs")),o=require("../../../../service/handleAdData.js");function c(e){return e&&e.__esModule?e:{default:e}}Component({options:{addGlobalClass:!0},properties:{golbalClassName:String,businessLinks:{type:Array,value:[]}},data:{autoPlay:!1,isLoad:!1,list:[]},lifetimes:{ready:function(){this.getFeedResource()}},pageLifetimes:{show:function(){this.setData({autoPlay:!0})},hide:function(){this.setData({autoPlay:!1})}},methods:{getFeedResource:function(){var s=this;return r(e().mark((function r(){var c,l,d,f,h;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,i.default.get(i.default.RecrodHomeResourceCloseDate);case 3:if(!(c=e.sent)||c!==(0,u.default)().format("YYYYMMDD")){e.next=9;break}return s.setData({isLoad:!0}),e.abrupt("return");case 9:c&&i.default.remove(i.default.RecrodHomeResourceCloseDate);case 10:e.next=14;break;case 12:e.prev=12,e.t0=e.catch(0);case 14:return l=s.data.businessLinks.map((function(e){return a(a({},e),{},{SweetName:e.title})})),e.next=17,n.default.getArea();case 17:return d=e.sent,f=[],e.prev=19,e.next=22,(0,o.getPlainSweetByManager)({cityid:d.cityid,province:d.provinceid,clientType:305});case 22:if((h=e.sent).length){e.next=25;break}throw h;case 25:f=h,e.next=30;break;case 28:e.prev=28,e.t1=e.catch(19);case 30:return e.prev=30,s.setData({list:[].concat(t(l),t(f)),isLoad:!0,autoPlay:!0},(function(){s.showEvent()})),e.finish(30);case 33:case"end":return e.stop()}}),r,null,[[0,12],[19,28,30,33]])})))()},swiperChange:function(e){var t=e.detail.current;this.showEvent(t)},tapResource:(0,s.default)((function(e){var t=e.currentTarget.dataset.item;this.triggerEvent("sweet",t)}),300),closeClick:(0,s.default)((function(){this.setData({list:[]}),i.default.put(i.default.RecrodHomeResourceCloseDate,(0,u.default)().format("YYYYMMDD"),-1)}),300),showEvent:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,t=this.data.list;if(t.length){var a=t[e];a.isBusiness&&getApp().businesReport(a.pvurls),a.ShowPoint&&getApp().ah_stat().Event.stat("evt","show",a.ShowPoint,a.SweetName)}}}});
},{isPage:false,isComponent:true,currentFile:'pages/home/component/feed-resource/index.js'});require("pages/home/component/feed-resource/index.js");