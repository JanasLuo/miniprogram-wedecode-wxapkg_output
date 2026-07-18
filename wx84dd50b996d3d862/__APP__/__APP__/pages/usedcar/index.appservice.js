$gwx_XC_145=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_145 || [];
function gz$gwx_XC_145_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_145_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_145_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_145_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-wrap'])
Z([1,true])
Z([3,'transparent'])
Z([3,'car'])
Z(z[1])
Z([3,'二手车'])
Z([[7],[3,'cityInfo']])
Z([3,'left: 16rpx;'])
Z([3,'locateClosed'])
Z([3,'locateLoaded'])
Z([3,'margin-bottom: 24rpx;'])
Z([3,'guideLocate'])
Z([3,'142'])
Z([[7],[3,'UsedCarShadingWordIndex']])
Z([1,7])
Z([3,'used'])
Z(z[6])
Z(z[6])
Z([[7],[3,'current']])
Z([[7],[3,'linkNum']])
Z([[7],[3,'pageHeight']])
Z([3,'cityChange'])
Z([3,'userInfoClick'])
Z([3,'appLogin'])
Z([3,'usedInquiryId'])
Z([[2,'!'],[[7],[3,'guideLocShow']]])
Z([3,'privacyAgree'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_145_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_145_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_145=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_145=true;
var x=['./pages/usedcar/index.wxml','/tmpl/list-view.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_145_1()
var t7HB=e_[x[0]].i
_ai(t7HB,x[1],e_,x[0],1,1)
var b9HB=_n('view')
_rz(z,b9HB,'class',0,e,s,gg)
var xAIB=_mz(z,'app-navigation',['back',1,'background',1,'from',2,'home',3,'title',4],[],e,s,gg)
var oBIB=_v()
_(xAIB,oBIB)
if(_oz(z,6,e,s,gg)){oBIB.wxVkey=1
}
oBIB.wxXCkey=1
_(b9HB,xAIB)
var fCIB=_mz(z,'app-guide-locate',['autoLeft',7,'bind:close',1,'bind:loaded',2,'bottomStyle',3,'id',4,'left',5],[],e,s,gg)
_(b9HB,fCIB)
var cDIB=_mz(z,'search-box',['UsedCarShadingWordIndex',13,'sourceid',1,'used',2],[],e,s,gg)
_(b9HB,cDIB)
var o0HB=_v()
_(b9HB,o0HB)
if(_oz(z,16,e,s,gg)){o0HB.wxVkey=1
var hEIB=_mz(z,'used-car',['cityInfo',17,'currentName',1,'linkNum',2,'pageHeight',3],[],e,s,gg)
_(o0HB,hEIB)
}
o0HB.wxXCkey=1
o0HB.wxXCkey=3
_(r,b9HB)
var oFIB=_n('switch-city-popup')
_rz(z,oFIB,'bind:citychange',21,e,s,gg)
_(r,oFIB)
var cGIB=_mz(z,'app-user-login',['bind:userinfo',22,'id',1],[],e,s,gg)
_(r,cGIB)
var oHIB=_n('used-inquiry')
_rz(z,oHIB,'id',24,e,s,gg)
_(r,oHIB)
var e8HB=_v()
_(r,e8HB)
if(_oz(z,25,e,s,gg)){e8HB.wxVkey=1
var lIIB=_n('app-guide-addrule')
_(e8HB,lIIB)
}
var aJIB=_mz(z,'app-privacy-setting',['bind:agree',26,'id',1],[],e,s,gg)
_(r,aJIB)
e8HB.wxXCkey=1
e8HB.wxXCkey=3
t7HB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_145";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_145();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/usedcar/index.wxml'] = [$gwx_XC_145, './pages/usedcar/index.wxml'];else __wxAppCode__['pages/usedcar/index.wxml'] = $gwx_XC_145( './pages/usedcar/index.wxml' );
	;__wxRoute = "pages/usedcar/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/usedcar/index.js";define("pages/usedcar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/objectSpread2"),e=c(require("../../utils/debounce.js")),i=c(require("../../service/location.js")),a=c(require("../../utils/util")),n=require("../../utils/shadingWord");function c(t){return t&&t.__esModule?t:{default:t}}var o=getApp().globalData,s=o.windowWidth,r=o.navigationBarHeight;Page({data:{pageHeight:"height: 100%;",tabsHeight:parseInt(88*s/750+r),current:"usedcar",cityInfo:null,linkNum:1,guideLocShow:!0},onLoad:function(t){var e=this;t.linkNum&&(this.data.linkNum=t.linkNum),getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_home_sbu_usedcar_pv"),i.default.getArea().then((function(t){e.setData({cityInfo:t})}))},onReady:function(){},onShow:function(){var t=this;if(this.data.selcity){if(this.data.cityInfo.cityid==this.data.selcity.id&&this.data.cityInfo.cityid!=getApp().globalData.defArea.cityid)return;this.setData({cityInfo:{isCache:this.data.selcity.isCache,provinceid:this.data.selcity.provinceid,cityid:this.data.selcity.id,cityname:this.data.selcity.name}},(function(){console.log(t.data.cityInfo)})),this.data.selcity=""}else this.data.cityInfo&&i.default.getArea().then((function(e){!t.data.cityInfo.cityid||t.data.cityInfo.cityid==e.cityid&&t.data.cityInfo.latitude==e.latitude||t.setData({cityInfo:e})}));var e=(0,n.getUsedCarShadingWord)();this.setData({UsedCarShadingWordIndex:e})},onPullDownRefresh:function(){},onReachBottom:function(){},onShareTimeline:function(){var t=this.options;return{title:"二手车频道-真实二手车源，覆盖品牌全面，一键获取底价",query:a.default.setQueryParam(t).replace("?",""),imageUrl:"https://z.autoimg.cn/miniprogram_service/wxapp/share/timeline/ershouche.jpg"}},onShareAppMessage:function(){return{title:"二手车频道-真实二手车源，覆盖品牌全面，一键获取底价",imageUrl:"https://z.autoimg.cn/miniprogram_service/wxapp/share/app/ershouche.jpg",path:"/pages/usedcar/index"}},selectCity:(0,e.default)((function(){wx.navigateTo({url:"/view/city/index"})}),300),cityChange:function(e){var i=e.detail;this.setData({cityInfo:t({isCache:!0},i)}),wx.setStorageSync("selcity",{isCache:!0,id:i.cityid,name:i.cityname,provinceid:i.provinceid})},locateLoaded:function(t){var e=t.detail;this.setData({guideLocShow:e})},locateClosed:function(){},privacyAgree:function(){var t=this;i.default.getArea(!0,!0).then((function(e){t.setData({cityInfo:JSON.parse(JSON.stringify(e))});try{var i=t.selectComponent("#guideLocate");i&&i.checkAuthLocate()}catch(t){}}))}});
},{isPage:true,isComponent:true,currentFile:'pages/usedcar/index.js'});require("pages/usedcar/index.js");