$gwx16_XC_57=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_57 || [];
function gz$gwx16_XC_57_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_57_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_57_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_57_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'noop'])
Z([[7],[3,'formatShowList']])
Z([3,'showId'])
Z([3,'onSessionItemClick'])
Z([a,[3,'session-item'],[[2,'?:'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'showStatus']],[[6],[[7],[3,'SHOW_STATUS']],[3,'NORMAL']]],[[2,'==='],[[7],[3,'selected']],[[6],[[7],[3,'item']],[3,'showId']]]],[1,' session-item--active'],[1,'']],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'showStatus']],[[6],[[7],[3,'SHOW_STATUS']],[3,'STOCK_OUT']]],[1,' session-item--stockout'],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'showStatus']],[[6],[[7],[3,'SHOW_STATUS']],[3,'SOLD_OUT']]],[1,' session-item--soldout'],[1,'']]],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'unusualStatus']],[1,2]],[1,'session-item--cancel'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'showStatus']],[[6],[[7],[3,'SHOW_STATUS']],[3,'TO_SALE']]],[1,'session-item--tosale'],[1,'']]])
Z([[7],[3,'index']])
Z([3,'session-item__content'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'showType']],[1,1]])
Z([3,'session-item__name'])
Z([[6],[[7],[3,'item']],[3,'showTagObj']])
Z([[6],[[7],[3,'item']],[3,'activityUrlObj']])
Z(z[8])
Z(z[9])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_57_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_57_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_57=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_57=true;
var x=['./pages/show/detail/components/session-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_57_1()
var cKM=_n('view')
_rz(z,cKM,'catchtouchmove',0,e,s,gg)
var oLM=_n('v-mask')
_(cKM,oLM)
var lMM=_v()
_(cKM,lMM)
var aNM=function(ePM,tOM,bQM,gg){
var xSM=_mz(z,'view',['bindtap',3,'class',1,'data-index',2],[],ePM,tOM,gg)
var oTM=_n('view')
_rz(z,oTM,'class',6,ePM,tOM,gg)
var fUM=_v()
_(oTM,fUM)
if(_oz(z,7,ePM,tOM,gg)){fUM.wxVkey=1
var cVM=_n('view')
_rz(z,cVM,'class',8,ePM,tOM,gg)
var hWM=_v()
_(cVM,hWM)
if(_oz(z,9,ePM,tOM,gg)){hWM.wxVkey=1
}
var oXM=_v()
_(cVM,oXM)
if(_oz(z,10,ePM,tOM,gg)){oXM.wxVkey=1
}
hWM.wxXCkey=1
oXM.wxXCkey=1
_(fUM,cVM)
}
else{fUM.wxVkey=2
var cYM=_n('view')
_rz(z,cYM,'class',11,ePM,tOM,gg)
var oZM=_v()
_(cYM,oZM)
if(_oz(z,12,ePM,tOM,gg)){oZM.wxVkey=1
}
var l1M=_v()
_(cYM,l1M)
if(_oz(z,13,ePM,tOM,gg)){l1M.wxVkey=1
}
oZM.wxXCkey=1
l1M.wxXCkey=1
_(fUM,cYM)
}
fUM.wxXCkey=1
_(xSM,oTM)
_(bQM,xSM)
return bQM
}
lMM.wxXCkey=2
_2z(z,1,aNM,e,s,gg,lMM,'item','index','showId')
_(r,cKM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_57";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_57();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/session-list/index.wxml'] = [$gwx16_XC_57, './pages/show/detail/components/session-list/index.wxml'];else __wxAppCode__['pages/show/detail/components/session-list/index.wxml'] = $gwx16_XC_57( './pages/show/detail/components/session-list/index.wxml' );
	;__wxRoute = "pages/show/detail/components/session-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/session-list/index.js";define("pages/show/detail/components/session-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("../constant"),e=require("miniprogram-computed");getApp().MovieComponent({behaviors:[e],properties:{selected:Number,stockout:Boolean,sessions:{type:Array,value:[],observer:function(t){var e=this,s=t||[];s&&s.forEach((function(t){t.activityUrlObj=e.getActivityUrl(t),t.showTagObj=e.showTagObj(t)})),this.setData({formatShowList:s.slice()})}}},data:{SHOW_STATUS:t.SHOW_STATUS},methods:{onSessionItemClick:function(t){var e=t.currentTarget.dataset.index,s=this.data.sessions[e];1===s.unusualStatus?this.triggerEvent("openShowDelay"):2===s.unusualStatus||(3===s.showStatus?this.triggerEvent("hintToSellEvent",s.onSaleTime):this.triggerEvent("tapsession",s))},noop:function(){},onSessionCloseClick:function(t){this.triggerEvent("close")},showTagObj:function(e){return 2===e.unusualStatus?{text:"演出取消",class:"show-item__cancel"}:1===e.unusualStatus?{text:"演出延期",class:"show-item__delay"}:e.showStatus===t.SHOW_STATUS.SOLD_OUT?{text:"售罄",class:"show-item__soldout"}:e.showStatus===t.SHOW_STATUS.TO_SALE?{text:"即将开售",class:"show-item__tosale"}:e.showStatus===t.SHOW_STATUS.STOCK_OUT?{text:"缺货登记",class:"show-item__soldout_register"}:e.promotionTags&&e.promotionTags.some((function(t){return 1===t.type}))?{text:"可兑",class:"show-item__redeem"}:e.promotionTags&&e.promotionTags.some((function(t){return 2===t.type}))?{text:"低价",class:"show-item__lowest_price"}:e.promotionTags&&e.promotionTags.some((function(t){return 3===t.type}))?{text:"惠",class:"show-item__discount"}:""},getActivityUrl:function(t){var e=t.promotionTags;return e?e.some((function(t){return 6===t.type}))?{url:e.find((function(t){return 6===t.type})).tag,style:"border-radius: 6rpx"}:e.some((function(t){return 7===t.type}))?{url:"https://p0.pipi.cn/rock/prod/common/image/1594dacead6439c4fa173ffb36427c29.png?imageMogr2/thumbnail/2500x2500%3E",style:"border-radius: 0px"}:void 0:""}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/session-list/index.js'});require("pages/show/detail/components/session-list/index.js");