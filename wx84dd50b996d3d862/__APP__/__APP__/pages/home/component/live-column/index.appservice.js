$gwx_XC_105=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_105 || [];
function gz$gwx_XC_105_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_105_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_105_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_105_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'hotList']],[3,'length']])
Z([3,'column-box'])
Z([[7],[3,'showHotMore']])
Z([[7],[3,'hotList']])
Z([3,'index'])
Z([3,'handleLiver'])
Z([a,[[7],[3,'golbalClassName']],[3,' grayscaleEle column__up']])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'living']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_105_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_105_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_105=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_105=true;
var x=['./pages/home/component/live-column/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_105_1()
var cY1=_v()
_(r,cY1)
if(_oz(z,0,e,s,gg)){cY1.wxVkey=1
var oZ1=_n('view')
_rz(z,oZ1,'class',1,e,s,gg)
var l11=_v()
_(oZ1,l11)
if(_oz(z,2,e,s,gg)){l11.wxVkey=1
}
var a21=_v()
_(oZ1,a21)
var t31=function(b51,e41,o61,gg){
var o81=_mz(z,'view',['bindtap',5,'class',1,'data-item',2],[],b51,e41,gg)
var f91=_v()
_(o81,f91)
if(_oz(z,8,b51,e41,gg)){f91.wxVkey=1
}
f91.wxXCkey=1
_(o61,o81)
return o61
}
a21.wxXCkey=2
_2z(z,3,t31,e,s,gg,a21,'item','index','index')
l11.wxXCkey=1
_(cY1,oZ1)
}
cY1.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_105";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_105();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/home/component/live-column/index.wxml'] = [$gwx_XC_105, './pages/home/component/live-column/index.wxml'];else __wxAppCode__['pages/home/component/live-column/index.wxml'] = $gwx_XC_105( './pages/home/component/live-column/index.wxml' );
	;__wxRoute = "pages/home/component/live-column/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/home/component/live-column/index.js";define("pages/home/component/live-column/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../../@babel/runtime/helpers/defineProperty"),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),o=l(require("../../../../utils/debounce.js")),a=l(require("../../../../service/user")),n=require("../../../../service/follow.js"),s=require("../../../../utils/liveSourceidData");function l(e){return e&&e.__esModule?e:{default:e}}Component({options:{addGlobalClass:!0},properties:{golbalClassName:String,hotList:Array,showHotMore:Boolean},data:{},pageLifetimes:{show:function(){var e=getCurrentPages(),t=e[e.length-1];t&&t.data&&t.data.switchCurrent&&("live"===t.data.switchCurrent&&t.getHotwithvideoList())}},methods:{handleMore:function(){this.triggerEvent("more"),this.trackHotLive({position:0})},handleLiver:function(e){var t=e.currentTarget.dataset.item,i=a.default.getUser();if(!(t.living||i&&i.userid))return getApp().AH_STAT.Event.stat("evt","click","auto_login_enter_click",{source:2}),void a.default.appLogin({statArgv:{source:2}});var r,o=s.sourceids.home_live_zhubo||0;(0,s.applyEvt)("click",{sourceid:o,roomber:t.livingId}),this.trackHotLive({position:t.position,authorId:t.userid,typeid:0}),r=t.living?"/tool-package/pages/live-room/index?objectid=".concat(t.livingId,"&sourceid=").concat(o):"/tool-package/pages/editor/index?identitytype=0&memberid=".concat(t.userid),wx.navigateTo({url:r})},trackHotLive:function(e){getApp().AH_STAT.Event.stat("evt","click","auto_mini_list_hot_user_click",e)},followClick:(0,o.default)(function(){var e=r(t().mark((function e(r){var o,a,s,l,c,u,d,p;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(o=r.currentTarget.dataset,a=o.item,s=o.index,this.trackHotLive({position:a.position,authorId:a.userid,typeid:1}),1!==a.relationLevel&&3!==a.relationLevel){e.next=4;break}return e.abrupt("return");case 4:return e.next=6,(0,n.followAction)(1,a.userid,0,!0);case 6:"toLogin"===(l=e.sent)||l&&(this.setData({followed:l}),c=getCurrentPages(),u=c[c.length-1],d="topHotList[".concat(s,"].relationLevel"),p="pageLive.pageList[".concat(s,"].relationLevel"),u.setData(i(i({},d,1),p,1)));case 8:case"end":return e.stop()}}),e,this)})));return function(t){return e.apply(this,arguments)}}(),300),loginSuccessByFollow:function(){this.__loginBackFuncName&&"followClick"===this.__loginBackFuncName&&(this.followClick({currentTarget:{dataset:e({},this._attentionUserInfo)}}),this.__loginBackFuncName="",this._attentionUserid="")}}});
},{isPage:false,isComponent:true,currentFile:'pages/home/component/live-column/index.js'});require("pages/home/component/live-column/index.js");