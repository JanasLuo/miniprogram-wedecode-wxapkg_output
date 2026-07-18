$gwx10_XC_80=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_80 || [];
function gz$gwx10_XC_80_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_80_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_80_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_80_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'油卡管理'])
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([[7],[3,'oilList']])
Z([3,'index'])
Z([3,'handleOilCard'])
Z([a,[3,'list__item '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'cardType']],[1,1]],[1,'zsh'],[1,'zsy']]])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'isDefault']])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_80_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_80_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_80=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_80=true;
var x=['./tool-package/pages/oilsecure/card-manage/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_80_1()
var cZW=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,cZW)
var h1W=_mz(z,'app-loading',['bind:reload',3,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(r,h1W)
var o2W=_v()
_(r,o2W)
var c3W=function(l5W,o4W,a6W,gg){
var e8W=_mz(z,'view',['bindtap',8,'class',1,'data-item',2],[],l5W,o4W,gg)
var b9W=_v()
_(e8W,b9W)
if(_oz(z,11,l5W,o4W,gg)){b9W.wxVkey=1
}
b9W.wxXCkey=1
_(a6W,e8W)
return a6W
}
o2W.wxXCkey=2
_2z(z,6,c3W,e,s,gg,o2W,'item','index','index')
var o0W=_n('app-privacy-setting')
_rz(z,o0W,'id',12,e,s,gg)
_(r,o0W)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_80";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_80();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/oilsecure/card-manage/index.wxml'] = [$gwx10_XC_80, './tool-package/pages/oilsecure/card-manage/index.wxml'];else __wxAppCode__['tool-package/pages/oilsecure/card-manage/index.wxml'] = $gwx10_XC_80( './tool-package/pages/oilsecure/card-manage/index.wxml' );
	;__wxRoute = "tool-package/pages/oilsecure/card-manage/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/oilsecure/card-manage/index.js";define("tool-package/pages/oilsecure/card-manage/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t,r=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=o(require("../../../../utils/debounce.js")),i=o(require("../../../../requests/request")),s=o(require("../../../../utils/util.js")),u=require("../../../utils/helper.js");function o(e){return e&&e.__esModule?e:{default:e}}Page({data:{networkAwait:!1,networkFailed:!1,oilList:[]},onLoad:(t=n(r().mark((function e(t){return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,this.getUserInfo();case 2:return e.next=4,this.getOilCardList();case 4:case"end":return e.stop()}}),e,this)}))),function(e){return t.apply(this,arguments)}),onShow:(e=n(r().mark((function e(){return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!this.data.myInfo){e.next=3;break}return e.next=3,this.getOilCardList();case 3:case"end":return e.stop()}}),e,this)}))),function(){return e.apply(this,arguments)}),getUserInfo:function(){var e=this;return n(r().mark((function t(){var n;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,u.getUserInfo)();case 2:(n=t.sent).userid&&(s.default.bindUserInfo(),e.setData({myInfo:n}));case 4:case"end":return t.stop()}}),t)})))()},getOilCardList:function(){var e=this;return n(r().mark((function t(){var n,a;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,n=e.data.myInfo,t.next=4,i.default.getOilCardlist({data:{userId:n.userid,platform:"706"}});case 4:a=t.sent,console.log(a,"listoil"),e.setData({oilList:a.data}),t.next=12;break;case 9:throw t.prev=9,t.t0=t.catch(0),t.t0;case 12:case"end":return t.stop()}}),t,null,[[0,9]])})))()},toAddCard:(0,a.default)((function(){var e=this.data.myInfo,t=e.userid,r=e.nickname,n=s.default.queryString({userid:t,nickname:r});wx.navigateTo({url:"/tool-package/pages/oilsecure/card-edit/index?".concat(n)})}),300),toEditCard:(0,a.default)((function(e){var t=e.currentTarget.dataset.item,r=t.id,n=t.oilNum,a=t.mobile,i=s.default.queryString({id:r,oilNum:n,mobile:a,oilCode:"123"});wx.navigateTo({url:"/tool-package/pages/oilsecure/card-edit/index?".concat(i)})}),300),handleOilCard:(0,a.default)((function(e){console.log(1)}),300)});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/oilsecure/card-manage/index.js'});require("tool-package/pages/oilsecure/card-manage/index.js");