$gwx10_XC_78=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_78 || [];
function gz$gwx10_XC_78_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_78_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_78_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_78_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'scrollShowNav']],[1,'#fff'],[1,'']])
Z([3,'我的挪车码'])
Z([[6],[[7],[3,'myCodeList']],[3,'length']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'pageLoading']]],[[2,'==='],[[6],[[7],[3,'myCodeList']],[3,'length']],[1,0]]])
Z([3,'暂无数据'])
Z([3,'appLogin'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_78_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_78_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_78=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_78=true;
var x=['./tool-package/pages/mycode/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_78_1()
var oPW=_mz(z,'app-navigation',['back',-1,'home',-1,'background',0,'title',1],[],e,s,gg)
_(r,oPW)
var oNW=_v()
_(r,oNW)
if(_oz(z,2,e,s,gg)){oNW.wxVkey=1
}
var cOW=_v()
_(r,cOW)
if(_oz(z,3,e,s,gg)){cOW.wxVkey=1
var lQW=_n('app-nodata')
_rz(z,lQW,'text',4,e,s,gg)
_(cOW,lQW)
}
var aRW=_n('app-user-login')
_rz(z,aRW,'id',5,e,s,gg)
_(r,aRW)
var tSW=_n('app-privacy-setting')
_rz(z,tSW,'id',6,e,s,gg)
_(r,tSW)
oNW.wxXCkey=1
cOW.wxXCkey=1
cOW.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_78";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_78();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/mycode/index.wxml'] = [$gwx10_XC_78, './tool-package/pages/mycode/index.wxml'];else __wxAppCode__['tool-package/pages/mycode/index.wxml'] = $gwx10_XC_78( './tool-package/pages/mycode/index.wxml' );
	;__wxRoute = "tool-package/pages/mycode/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/mycode/index.js";define("tool-package/pages/mycode/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=s(require("../../../utils/util.js")),n=s(require("../../../requests/request")),a=s(require("../../../service/user"));function s(e){return e&&e.__esModule?e:{default:e}}Page({data:{myCodeList:[],pageLoading:!0,firstShow:!0},onLoad:function(){var r=this;return t(e().mark((function n(){var s;return e().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.next=2,a.default.getUser();case 2:if((s=n.sent).session){n.next=6;break}return a.default.appLogin({statArgv:{source:0}}),n.abrupt("return");case 6:r.setData({auth:s.session,firstShow:!1},t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,r.getMyMoveCarCode();case 2:getApp().AH_STAT.Event.stat("evt","pv","auto_mini_my_move_car_page_pv");case 3:case"end":return e.stop()}}),t)}))));case 7:case"end":return n.stop()}}),n)})))()},onShow:function(){var r=this;return t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r.data.firstShow){e.next=3;break}return e.next=3,r.getMyMoveCarCode();case 3:case"end":return e.stop()}}),t)})))()},getMyMoveCarCode:function(){var r=this;return t(e().mark((function t(){var a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,n.default.getUserMoveCarCode({data:{auth:r.data.auth}});case 3:if(0===(a=e.sent).returncode){e.next=6;break}return e.abrupt("return");case 6:console.log(a.result,"res---所有挪车码"),r.setData({myCodeList:a.result,pageLoading:!1}),e.next=13;break;case 10:e.prev=10,e.t0=e.catch(0),console.error(e.t0);case 13:case"end":return e.stop()}}),t,null,[[0,10]])})))()},handleEdit:function(e){var t=e.currentTarget.dataset.item,n=r.default.setQueryParam({infoId:t.infoId,openFrom:1,currentPage:"edit",userPhone:t.phone,numberPlate:t.numberPlate,newEenergy:t.newEnergy,seriesId:t.seriesId});getApp().AH_STAT.Event.stat("evt","click","auto_mini_my_move_car_page_edit_click"),wx.navigateTo({url:"/tool-package/pages/movecar-code/index".concat(n)})},getUserInfo:function(e){console.log(e),this.setData({userInfo:e.detail.userInfo})}});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/mycode/index.js'});require("tool-package/pages/mycode/index.js");