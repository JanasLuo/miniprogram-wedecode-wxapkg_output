$gwx_XC_138=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_138 || [];
function gz$gwx_XC_138_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_138_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_138_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_138_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-wrap'])
Z([1,true])
Z(z[1])
Z([3,'新车'])
Z([3,'1'])
Z([[7],[3,'newCarShadingWord']])
Z([1,5])
Z([[6],[[7],[3,'cityInfo']],[3,'cityid']])
Z([[7],[3,'current']])
Z([[7],[3,'isReady']])
Z([[7],[3,'sendType']])
Z([[7],[3,'tabsHeight']])
Z([3,'userInfoClick'])
Z([3,'appLogin'])
Z([[2,'&&'],[[7],[3,'cityInfo']],[[6],[[7],[3,'cityInfo']],[3,'cityid']]])
Z(z[7])
Z([[6],[[7],[3,'cityInfo']],[3,'cityname']])
Z([3,'appInquiry'])
Z([1,9000])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_138_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_138_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_138=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_138=true;
var x=['./pages/newcar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_138_1()
var lYGB=_n('view')
_rz(z,lYGB,'class',0,e,s,gg)
var aZGB=_mz(z,'app-navigation',['back',1,'home',1,'title',2],[],e,s,gg)
_(lYGB,aZGB)
var t1GB=_mz(z,'search-box',['current',4,'newCarShadingWord',1,'sourceid',2],[],e,s,gg)
_(lYGB,t1GB)
var e2GB=_mz(z,'new-car',['cityId',7,'currentName',1,'isReady',2,'sendType',3,'tabsHeight',4],[],e,s,gg)
_(lYGB,e2GB)
_(r,lYGB)
var b3GB=_mz(z,'app-user-login',['bind:userinfo',12,'id',1],[],e,s,gg)
_(r,b3GB)
var oXGB=_v()
_(r,oXGB)
if(_oz(z,14,e,s,gg)){oXGB.wxVkey=1
var o4GB=_mz(z,'app-inquiry',['cityId',15,'cityName',1,'id',2,'zIndex',3],[],e,s,gg)
_(oXGB,o4GB)
}
var x5GB=_n('app-privacy-setting')
_rz(z,x5GB,'id',19,e,s,gg)
_(r,x5GB)
oXGB.wxXCkey=1
oXGB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_138";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_138();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/newcar/index.wxml'] = [$gwx_XC_138, './pages/newcar/index.wxml'];else __wxAppCode__['pages/newcar/index.wxml'] = $gwx_XC_138( './pages/newcar/index.wxml' );
	;__wxRoute = "pages/newcar/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/newcar/index.js";define("pages/newcar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../@babel/runtime/helpers/asyncToGenerator"),i=r(require("../../service/location.js")),a=r(require("../../utils/util")),n=require("../../utils/shadingWord");function r(t){return t&&t.__esModule?t:{default:t}}var s,c=getApp().globalData,o=c.windowWidth,h=c.navigationBarHeight;Page({data:{pageHeight:"height: 100%;",tabsHeight:parseInt(88*o/750+h),current:"newcar",cityInfo:"",isReady:!1},onLoad:function(t){var e=this;getApp().ah_stat().Page.init(),this._isFirst=!0,getApp().AH_STAT.Event.stat("evt","pv","auto_mini_home_sbu_newcar_pv"),this.setData({sendType:t.sendType||""}),i.default.getArea().then((function(t){e.setData({cityInfo:t})}))},onShow:(s=e(t().mark((function e(){var a,r=this;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,n.newCarShadingWord)();case 2:if(a=t.sent,this.setData({newCarShadingWord:a}),!this.data.selcity){t.next=11;break}if(this.data.cityInfo.cityid!=this.data.selcity.id){t.next=7;break}return t.abrupt("return");case 7:this.setData({cityInfo:{isCache:this.data.selcity.isCache,provinceid:this.data.selcity.provinceid,cityid:this.data.selcity.id,cityname:this.data.selcity.name}}),this.data.selcity="",t.next=12;break;case 11:this._isFirst||i.default.getArea().then((function(t){r.setData({cityInfo:{provinceid:t.provinceid,cityid:t.cityid,cityname:t.cityname}})}));case 12:this._isFirst=!1;case 13:case"end":return t.stop()}}),e,this)}))),function(){return s.apply(this,arguments)}),onReady:function(){this.setData({isReady:!0})},onHide:function(){},onUnload:function(){},onShareTimeline:function(){var t=this.options;return{title:"新车频道-新车车型大全，覆盖品牌全面，一键查询经销商底价",query:a.default.setQueryParam(t).replace("?",""),imageUrl:"https://z.autoimg.cn/miniprogram_service/wxapp/share/timeline/xinche.jpg"}},onShareAppMessage:function(){return{title:"新车频道-新车车型大全，覆盖品牌全面，一键查询经销商底价",imageUrl:"https://z.autoimg.cn/miniprogram_service/wxapp/share/app/xinche.jpg",path:"/pages/newcar/index"}}});
},{isPage:true,isComponent:true,currentFile:'pages/newcar/index.js'});require("pages/newcar/index.js");