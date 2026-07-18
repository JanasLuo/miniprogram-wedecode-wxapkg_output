$gwx_XC_85=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_85 || [];
function gz$gwx_XC_85_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_85_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_85_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_85_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'club-channel-tab'])
Z([[7],[3,'switchCurrent']])
Z([3,'tabChange'])
Z([1,true])
Z(z[3])
Z([3,'transparent'])
Z([[2,'?:'],[[2,'=='],[[7],[3,'switchCurrent']],[1,0]],[1,'570rpx'],[1,'710rpx']])
Z([[7],[3,'tabList']])
Z([1,false])
Z([[2,'&&'],[[2,'=='],[[7],[3,'switchCurrent']],[1,0]],[[6],[[7],[3,'tabList']],[3,'length']]])
Z([[7],[3,'showHotSortPopup']])
Z([[7],[3,'hotSortList']])
Z([3,'index'])
Z([3,'clickHotSortItem'])
Z([a,[3,'sort-content-item '],[[2,'?:'],[[2,'=='],[[7],[3,'hotSortCurrent']],[[6],[[7],[3,'item']],[3,'id']]],[1,'sort-content-item-active'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[2,'=='],[[7],[3,'hotSortCurrent']],[[6],[[7],[3,'item']],[3,'id']]])
Z([[7],[3,'showAllSortPopup']])
Z([[7],[3,'allSortList']])
Z(z[12])
Z([3,'clickAllSortItem'])
Z([a,z[14][1],[[2,'?:'],[[2,'=='],[[7],[3,'allSortCurrent']],[[6],[[7],[3,'item']],[3,'id']]],[1,'sort-content-item-active'],[1,'']]])
Z(z[15])
Z([[2,'=='],[[7],[3,'allSortCurrent']],[[6],[[7],[3,'item']],[3,'id']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_85_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_85_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_85=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_85=true;
var x=['./pages/club/component/channel-component/channel-tab/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_85_1()
var f9T=_n('view')
_rz(z,f9T,'class',0,e,s,gg)
var cCU=_mz(z,'app-tab-list',['slide',-1,'activeClub',1,'bind:switch',1,'clubActive',2,'dropDown',3,'tabBackgroundColor',4,'tabWidth',5,'tabs',6,'underline',7],[],e,s,gg)
_(f9T,cCU)
var c0T=_v()
_(f9T,c0T)
if(_oz(z,9,e,s,gg)){c0T.wxVkey=1
}
var hAU=_v()
_(f9T,hAU)
if(_oz(z,10,e,s,gg)){hAU.wxVkey=1
var oDU=_v()
_(hAU,oDU)
var lEU=function(tGU,aFU,eHU,gg){
var oJU=_mz(z,'view',['catchtap',13,'class',1,'data-id',2],[],tGU,aFU,gg)
var xKU=_v()
_(oJU,xKU)
if(_oz(z,16,tGU,aFU,gg)){xKU.wxVkey=1
}
xKU.wxXCkey=1
_(eHU,oJU)
return eHU
}
oDU.wxXCkey=2
_2z(z,11,lEU,e,s,gg,oDU,'item','index','index')
}
var oBU=_v()
_(f9T,oBU)
if(_oz(z,17,e,s,gg)){oBU.wxVkey=1
var oLU=_v()
_(oBU,oLU)
var fMU=function(hOU,cNU,oPU,gg){
var oRU=_mz(z,'view',['catchtap',20,'class',1,'data-id',2],[],hOU,cNU,gg)
var lSU=_v()
_(oRU,lSU)
if(_oz(z,23,hOU,cNU,gg)){lSU.wxVkey=1
}
lSU.wxXCkey=1
_(oPU,oRU)
return oPU
}
oLU.wxXCkey=2
_2z(z,18,fMU,e,s,gg,oLU,'item','index','index')
}
c0T.wxXCkey=1
hAU.wxXCkey=1
oBU.wxXCkey=1
_(r,f9T)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_85";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_85();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/club/component/channel-component/channel-tab/index.wxml'] = [$gwx_XC_85, './pages/club/component/channel-component/channel-tab/index.wxml'];else __wxAppCode__['pages/club/component/channel-component/channel-tab/index.wxml'] = $gwx_XC_85( './pages/club/component/channel-component/channel-tab/index.wxml' );
	;__wxRoute = "pages/club/component/channel-component/channel-tab/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/club/component/channel-component/channel-tab/index.js";define("pages/club/component/channel-component/channel-tab/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=e(require("../../../../../utils/debounce.js")),r=e(require("../../../../../utils/cache/cacheutil"));function e(t){return t&&t.__esModule?t:{default:t}}var o=[{id:2,name:"最新发布"},{id:1,name:"最后回复"},{id:3,name:"热门排序"}],a=[{id:2,name:"最新发布"},{id:1,name:"最后回复"}];Component({properties:{tabList:{type:Array,value:[]},bbsInfo:{type:Object,value:{}}},data:{allSortList:o,hotSortList:[{id:1,name:"全部"},{id:2,name:"热门"}],switchCurrent:0,allSortCurrent:2,allSortCurrentName:"最新发布",showAllSortPopup:!1,hotSortCurrent:1,showHotSortPopup:!1},lifetimes:{attached:function(){},detached:function(){}},methods:{handRightInfo:function(t){var r=this;this.setData({allSortCurrent:t.allSortCurrent,allSortCurrentName:t.allSortCurrentName},(function(){r.clickAllSortItem(t)}))},tabChange:(0,t.default)((function(t){var r=this,e=t.detail,o=e.current,a=e.index,n=e.obj,i=this.data,u=i.switchCurrent,l=i.showHotSortPopup,s=i.showAllSortPopup,c=i.allSortCurrent,h=i.hotSortCurrent;l||!s?o!==u||0!=a?this.setData({switchCurrent:o,showHotSortPopup:!1},(function(){getApp().AH_STAT.Event.stat("evt","click","auto_mini_bbs_forum_lable_click",{bbsid:r.data.bbsInfo.bbsid,lablename:n.tagName}),r.triggerEvent("currentTab",{switchCurrent:o,allSortCurrent:c,hotSortCurrent:h})})):this.setData({showHotSortPopup:!l,switchCurrent:o},(function(){0!=o||1!=h&&2!=h?(r.triggerEvent("sortClick",l),r.triggerEvent("currentTab",{switchCurrent:o,allSortCurrent:c,hotSortCurrent:h})):r.triggerEvent("sortClick",l)})):this.setData({showAllSortPopup:!1})}),300),clickHotSortItem:(0,t.default)((function(t){var r=this,e=t.currentTarget.dataset.id,n=this.data,i=n.hotSortCurrent,u=n.hotSortList,l=n.tabList,s=n.switchCurrent,c=n.allSortCurrent,h=n.allSortCurrentName;if(i!=e){var S=u.filter((function(t){return t.id==e}));l.forEach((function(t,r){0==r&&(t.name=S[0].name,t.value=S[0].name)}));var C=1==e?o:a;this.setData({allSortList:C,tabList:l,hotSortCurrent:e,showHotSortPopup:!1,allSortCurrent:1==e?c:2,allSortCurrentName:1==e?h:"最新发布"},(function(){getApp().AH_STAT.Event.stat("evt","click","auto_mini_bbs_forum_all_hot_click",{bbsid:r.data.bbsInfo.bbsid}),r.triggerEvent("sortClick",!0),r.triggerEvent("currentTab",{switchCurrent:s,allSortCurrent:c,hotSortCurrent:e})}))}})),clickAllSort:function(){var t=this,r=this.data,e=r.showAllSortPopup,o=r.showHotSortPopup;if(o&&!e)return o=!1,void this.setData({showHotSortPopup:o});this.setData({showAllSortPopup:!e},(function(){t.triggerEvent("sortClick",e)}))},clickAllSortItem:(0,t.default)((function(t){var e=this,o=2;o=t&&t.currentTarget?t.currentTarget.dataset.id:t&&t.allSortCurrent;var a=this.data,n=a.allSortList,i=a.switchCurrent,u=a.hotSortCurrent,l=n.filter((function(t){return t.id==o}));this.setData({allSortCurrentName:t&&t.currentTarget?l[0].name:t&&t.allSortCurrentName,allSortCurrent:o,showAllSortPopup:!1},(function(){getApp().AH_STAT.Event.stat("evt","click","auto_mini_bbs_forum_sort_click",{type:2==o?0:1==o?1:2}),r.default.put(r.default.ClubSortItem,{allSortCurrent:o,allSortCurrentName:t&&t.currentTarget?l[0].name:t&&t.allSortCurrentName}),e.triggerEvent("sortClick",!0),e.triggerEvent("currentTab",{switchCurrent:i,allSortCurrent:o,hotSortCurrent:u})}))})),cancelSort:(0,t.default)((function(t){var r=t.currentTarget.dataset.position,e=this.data,o=e.showHotSortPopup,a=e.showAllSortPopup;"left"==r?this.setData({showHotSortPopup:!o}):this.setData({showAllSortPopup:!a}),this.triggerEvent("sortClick",!0)}),300)}});
},{isPage:false,isComponent:true,currentFile:'pages/club/component/channel-component/channel-tab/index.js'});require("pages/club/component/channel-component/channel-tab/index.js");