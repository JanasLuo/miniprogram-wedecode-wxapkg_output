$gwx46_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_12 || [];
function gz$gwx46_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShowFloating']])
Z([[7],[3,'floatingAnimation']])
Z([3,'onClickEvent'])
Z([3,'floater-layer'])
Z([3,'floater-img'])
Z([[7],[3,'floatingImgUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_12=true;
var x=['./pepper/components/floater/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_12_1()
var oZD=_v()
_(r,oZD)
if(_oz(z,0,e,s,gg)){oZD.wxVkey=1
var c1D=_mz(z,'view',['animation',1,'bindtap',1,'class',2],[],e,s,gg)
var o2D=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(c1D,o2D)
_(oZD,c1D)
}
oZD.wxXCkey=1
oZD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/components/floater/index.wxml'] = [$gwx46_XC_12, './pepper/components/floater/index.wxml'];else __wxAppCode__['pepper/components/floater/index.wxml'] = $gwx46_XC_12( './pepper/components/floater/index.wxml' );
	;__wxRoute = "pepper/components/floater/index";__wxRouteBegin = true;__wxAppCurrentFile__="pepper/components/floater/index.js";define("pepper/components/floater/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../@babel/runtime/helpers/interopRequireWildcard").default,i=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../utils/pepperGetApp"),r=require("../../utils/page"),o=e(require("../../utils/event")),s=require("../../utils/utils"),l=require("../../utils/path"),u=t(require("../../services/wxCorpUser")),p=t(require("../../services/statistics/lx/index")),g=require("../../services/statistics/lx/user"),h=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("pepper",{privacyMode:!0});Component({properties:{scrollEventStatus:{type:Number,value:0,observer:function(t){this.data.isShowFloating&&(t===r.FloaterScrollStatus.FLOATERSCROLL_START?this.onShrink():t===r.FloaterScrollStatus.FLOATERSCROLL_END&&this.onExpand())}},isLoginState:{type:Boolean,value:!1,observer:function(t){t?this.reloadData():this.onLogout()}}},data:{isShowFloating:!1,floatingAnimation:{},floatingImgUrl:"",wxCorpUrl:"",isLoaded:!0},attached:function(){var t=this;this.isFirst=!0,this.getUserWXState(),this.cityChangeListener=o.default.on(o.EventNames.cityChange,(function(){t.reset()}))},detached:function(){var t;null===(t=this.cityChangeListener)||void 0===t||t.call(this)},pageLifetimes:{show:function(){this.isFirst||this.getUserWXState()},hide:function(){this.data.isLoaded=!1}},methods:{isFirst:!1,reloadData:function(){this.data.isLoaded&&this.getUserWXState()},onClickEvent:function(){(0,l.goWebview)(this.data.wxCorpUrl),p.default.commonReport(g.floatingLayerIds.FloatingMC)},onLogout:function(){this.reset()},reset:function(){this.setData({isShowFloating:!1}),this.onShowReset(),this.data.wxCorpUrl="",this.data.floatingAnimation="",u.default.resetConfig()},isLogin:function(){return!!(0,n.getPepperApp)().globalData.userInfo},getUserWXState:function(){var t=this;return a(i().mark((function e(){var a,r,o,l,p;return i().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=(0,n.getPepperApp)(),r=a.globalData.userInfo,t.isLogin()&&(null==r?void 0:r.isTalent)&&!t.wxStateLoading){e.next=5;break}return(0,s.triggerEvent)(t,"onFlaterLoad",{isShowFloating:!1}),e.abrupt("return");case 5:return t.wxStateLoading=!0,e.next=8,u.default.getWxUserCorpConfig();case 8:if((o=e.sent)&&(l=o.wxCorpUrl,p=o.pictureUrl),t.wxStateLoading=!1,null!=l&&null!=p){e.next=15;break}return!1!==t.data.isShowFloating&&t.setData({isShowFloating:!1}),(0,s.triggerEvent)(t,"onFlaterLoad",{isShowFloating:!1}),e.abrupt("return");case 15:l===t.data.wxCorpUrl&&p===t.data.floatingImgUrl&&t.data.isShowFloating||(t.setData({isShowFloating:!0,floatingImgUrl:p}),(0,s.triggerEvent)(t,"onFlaterLoad",{isShowFloating:!0}),t.data.wxCorpUrl=l,t.onReportShow());case 16:case"end":return e.stop()}}),e)})))()},onReportShow:function(){p.default.commonReport(g.floatingLayerIds.FloatingMV)},onShowReset:function(){this.executeAnimation(0,1,1)},onExpand:function(){this.executeAnimation(0,500,1)},onShrink:function(){this.executeAnimation(35,500,.5)},executeAnimation:function(t,e,i){var a=h.createAnimation({duration:e,timingFunction:"linear",delay:0});a.translateX(t).opacity(i).step(),this.setData({floatingAnimation:a.export()})}}});
},{isPage:false,isComponent:true,currentFile:'pepper/components/floater/index.js'});require("pepper/components/floater/index.js");