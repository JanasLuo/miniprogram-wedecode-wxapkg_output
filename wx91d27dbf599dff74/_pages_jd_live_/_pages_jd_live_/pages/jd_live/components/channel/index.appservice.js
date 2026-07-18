$gwx83_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_2 || [];
function gz$gwx83_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'channel-container'])
Z([[7],[3,'navBarData']])
Z([3,'scroll-view'])
Z([3,'channel-list'])
Z([a,[3,'top: '],[[2,'+'],[[7],[3,'titleTop']],[1,76]],[3,'px; bottom: 0;']])
Z([[7],[3,'loading']])
Z([3,'skeleton'])
Z([3,'onAbort'])
Z([3,'onPulling'])
Z([3,'onRefresh'])
Z([3,'lodeMore'])
Z([[7],[3,'canRefresher']])
Z([[7],[3,'scrollHeight']])
Z([[7],[3,'dataList']])
Z([[7],[3,'newDataList']])
Z([[2,'!'],[[7],[3,'isNetworkError']]])
Z([[7],[3,'triggered']])
Z([[7],[3,'scrollTop']])
Z([[7],[3,'showFinish']])
Z([[7],[3,'showLoading']])
Z([[7],[3,'isNetworkError']])
Z([3,'onReload'])
Z([[7],[3,'errMsg']])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_2=true;
var x=['./pages/jd_live/components/channel/index.wxml','index.skeleton.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_2_1()
var t1=e_[x[0]].i
_ai(t1,x[1],e_,x[0],1,1)
var e2=_n('view')
_rz(z,e2,'class',0,e,s,gg)
var o4=_n('nav-bar')
_rz(z,o4,'navBarData',1,e,s,gg)
_(e2,o4)
var x5=_mz(z,'view',['class',2,'id',1,'style',2],[],e,s,gg)
var o6=_v()
_(x5,o6)
if(_oz(z,5,e,s,gg)){o6.wxVkey=1
var f7=_v()
_(o6,f7)
var c8=_oz(z,6,e,s,gg)
var h9=_gd(x[0],c8,e_,d_)
if(h9){
var o0={}
var cur_globalf=gg.f
f7.wxXCkey=3
h9(o0,o0,f7,gg)
gg.f=cur_globalf
}
else _w(c8,x[0],18,18)
}
var cAB=_mz(z,'live-list',['bind:refresherabort',7,'bind:refresherpulling',1,'bind:refresherrefresh',2,'bind:scrolltolower',3,'canRefresher',4,'height',5,'list',6,'newList',7,'refresherEnabled',8,'refresherTriggered',9,'scrollTop',10,'showFinish',11,'showLoading',12],[],e,s,gg)
_(x5,cAB)
o6.wxXCkey=1
_(e2,x5)
var b3=_v()
_(e2,b3)
if(_oz(z,20,e,s,gg)){b3.wxVkey=1
var oBB=_mz(z,'error',['bind:reload',21,'errMsg',1,'showBack',2],[],e,s,gg)
_(b3,oBB)
}
b3.wxXCkey=1
b3.wxXCkey=3
_(r,e2)
t1.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/channel/index.wxml'] = [$gwx83_XC_2, './pages/jd_live/components/channel/index.wxml'];else __wxAppCode__['pages/jd_live/components/channel/index.wxml'] = $gwx83_XC_2( './pages/jd_live/components/channel/index.wxml' );
	;__wxRoute = "pages/jd_live/components/channel/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/channel/index.js";define("pages/jd_live/components/channel/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){return t&&t.__esModule?t:{default:t}}var e=function(){function t(t,e){var n=[],i=!0,a=!1,o=void 0;try{for(var r,s=t[Symbol.iterator]();!(i=(r=s.next()).done)&&(n.push(r.value),!e||n.length!==e);i=!0);}catch(t){a=!0,o=t}finally{try{!i&&s.return&&s.return()}finally{if(a)throw o}}return n}return function(e,n){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return t(e,n);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),n=require("../../../../bases/component"),i=require("../../api/common"),a=require("../../utils/common"),o=require("../../behaviors/pv"),r=t(require("../../utils/jumpUtils")),s=t(require("../../utils/mping")),l=t(require("../../emitter/index"));new n.JDComponent({options:{pureDataPattern:/^_/,styleIsolation:"shared"},behaviors:[(0,o.componentPV)("WJDLive_List")],properties:{option:{type:Object,value:{}},showBack:{type:Boolean,value:!0}},data:{_currentCount:0,titleTop:0,scrollHeight:0,pageNo:1,timeStamp:"",dataList:[],newDataList:[],triggered:!1,showLoading:!1,showFinish:!1,isNetworkError:!1,errMsg:"",loading:!0,scrollTop:0,haveMore:!0,pageColor:"",navBarData:{backgroundValue:"rgba(255, 255, 255, 0)",capsuleType:"return",isCustom:!0,navigationBarTextStyle:"white"}},lifetimes:{attached:function(){var t=Date.now(),e=wx.getMenuButtonBoundingClientRect(),n=e.top,i=e.height;this.setData({timeStamp:t,titleTop:n+i/4}),this.isScrolling=!1,this.channelBackToTop=this.channelBackToTop.bind(this),l.default.on("channelBackToTop",this.channelBackToTop)},ready:function(){var t=this,e=(0,a.setShareInfo)({type:"channel"});this.triggerEvent("updateshareinfo",e),this.$setTimeout(function(){t.createSelectorQuery().select("#channel-list").boundingClientRect(function(e){t.setData({scrollHeight:e.height}),t.getChannelList()}).exec()},10)},detached:function(){l.default.off("channelBackToTop",this.channelBackToTop)}},pageLifetimes:{show:function(){}},methods:{getChannelList:function(){var t=this,n=this.data,a=n.dataList,o=n.pageNo,r=n.timeStamp,s=n.option,l=n._currentCount,h=void 0===l?0:l,u=s.innerLink,c={tabId:1,page:o,currentCount:h,timestamp:r,innerLink:u};(0,i.liveListWithTabToM)(c).then(function(n){var r=n.code,s=n.subCode,l=n.data;if(r===i.SUCCESS_CODE&&s===i.SUCCESS_CODE){var h=l.list,u=void 0===h?[]:h,c=l.currentCount,g=void 0===c?0:c,p=l.pageColor,d=void 0===p?{}:p;o>1&&0===u.length&&t.setData({haveMore:!1});var f=u.filter(function(t){return-100!==t.templateType&&(4===t.templateType?t.skuList&&t.skuList.length>2:9!==t.templateType||(t.list=t.list?t.list.filter(function(t){return-100!==t.bannerId}):[],t.list&&t.list.length>2))});if(1===o&&f.length){var v=e(f,2),T=v[0],m=v[1];9===T.templateType&&m&&m.templateType&&(1===m.templateType||3===m.templateType)&&(f[1].isFirst=!0),1!==T.templateType&&3!==T.templateType||(f[0].isFirst=!0),t.setData({_currentCount:g,dataList:f,pageColor:Object.keys(d)?"linear-gradient(90deg, "+d.startColor+", "+d.endColor+")":""})}else t.setData({newDataList:f,showLoading:!1,showFinish:0===u.length,_currentCount:g})}else 0===a.length&&t.setData({isNetworkError:!0,errMsg:"哎呀，直播列表不见了，刷新试试吧"});t.setData({loading:!1}),t.data.triggered&&1===o&&t.$setTimeout(function(){t.setData({triggered:!1}),t._freshing=!1},500),t.setData({showLoading:!1})})},onPulling:function(t){this.setData({canRefresher:t.detail.dy>60})},onRefresh:function(){this._freshing||(this._freshing=!0,this.setData({haveMore:!0,pageNo:1,_currentCount:0,triggered:!0}),this.getChannelList())},onAbort:function(){this._freshing=!1,this.setData({triggered:!1})},lodeMore:function(){this.data.haveMore&&(this.setData({showLoading:!0}),this.isScrolling||(this.isScrolling=!0,this.onScrollToLower()))},onScrollToLower:function(){var t=this,e=this.data.pageNo;this.setData({showLoading:!0,pageNo:e+1},function(){t.getChannelList(),t.isScrolling=!1})},onReload:function(){var t=this;this.setData({haveMore:!0,isNetworkError:!1},function(){t.getChannelList(),t.isScrolling=!1})},gotoSearch:function(t){var e=r.default.navigateToSearch();s.default.click({eventId:"WJDLive_List_Search",target:e,event:t})},goBack:function(){getCurrentPages().length>1?r.default.navigateBack({delta:1}):r.default.reLaunch()},channelBackToTop:function(){this.setData({scrollTop:0})}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/channel/index.js'});require("pages/jd_live/components/channel/index.js");