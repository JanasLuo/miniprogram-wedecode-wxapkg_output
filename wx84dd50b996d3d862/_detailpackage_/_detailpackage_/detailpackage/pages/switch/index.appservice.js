$gwx7_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_48 || [];
function gz$gwx7_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([[7],[3,'animationMove']])
Z([3,'transitionend'])
Z([3,'cover-images'])
Z([3,'movingCover'])
Z([3,'cover-images__box'])
Z([[6],[[7],[3,'selectedImg']],[3,'imgSrc']])
Z([[6],[[7],[3,'selectedImg']],[3,'text']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_48=true;
var x=['./detailpackage/pages/switch/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_48_1()
var c1Y=_mz(z,'app-navigation',['back',0,'home',1],[],e,s,gg)
_(r,c1Y)
var o2Y=_mz(z,'view',['animation',2,'bindtransitionend',1,'class',2,'id',3],[],e,s,gg)
var l3Y=_n('view')
_rz(z,l3Y,'class',6,e,s,gg)
var a4Y=_v()
_(l3Y,a4Y)
if(_oz(z,7,e,s,gg)){a4Y.wxVkey=1
}
var t5Y=_v()
_(l3Y,t5Y)
if(_oz(z,8,e,s,gg)){t5Y.wxVkey=1
}
a4Y.wxXCkey=1
t5Y.wxXCkey=1
_(o2Y,l3Y)
_(r,o2Y)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/pages/switch/index.wxml'] = [$gwx7_XC_48, './detailpackage/pages/switch/index.wxml'];else __wxAppCode__['detailpackage/pages/switch/index.wxml'] = $gwx7_XC_48( './detailpackage/pages/switch/index.wxml' );
	;__wxRoute = "detailpackage/pages/switch/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/pages/switch/index.js";define("detailpackage/pages/switch/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("../../../@babel/runtime/helpers/toConsumableArray"),a=(t=require("../../../utils/cache/cacheutil.js"))&&t.__esModule?t:{default:t},i=require("../../../pages/home/hepler/home.js");var s=[],n=[],r=[],o=[],h=wx.createAnimation({}),c=wx.createAnimation({}),d=wx.createAnimation({}),m=0;Page({data:{animationArray:[],animationMove:{},animationAdd:{},animationDel:{},imageArray:[],selectedImg:{},seatNumber:0,navigationBarHeight:getApp().globalData.navigationBarHeight,chemoNum:-1},onLoad:function(){var t=this;getApp().AH_STAT.Event.stat("evt","pv","auto_mini_home_channel_edit_pv");var s=this;this.selected=-1;var n=wx.getSystemInfoSync();this.isAndroid=-1!=n.system.toLocaleLowerCase().indexOf("android"),this.showDel=!1,this.time=0,a.default.get(a.default.HOMETAB).then((function(t){var e=[];t&&t.list&&(t.list.map((function(t,a){"chemo"==t.value?(s.data.chemoNum=a,s.data.chemoData=t):e.push(t)})),s.setData({imageArray:e||[],seatNumber:e.length+1},(function(){s._addObservers(),s._getSeats()})))})).catch((function(t){var a=[];i.hometab.map((function(t,i){"chemo"==t.value?(s.data.chemoNum=i,s.data.chemoData=t):a=[].concat(e(a),[t])})),s.setData({imageArray:a||[],seatNumber:a.length+1},(function(){s._addObservers(),s._getSeats()}))})),setTimeout((function(){t.setData({listShow:!0})}),500)},onReady:function(){var t=this;wx.createIntersectionObserver().relativeTo("#movingCover").observe("#del",(function(e){0==e.intersectionRatio?t.delete=!1:t.delete=!0}))},clearTimer:function(){this.focusTimer&&(clearTimeout(this.focusTimer),this.focusTimer=0),this.step=0},transitionend:function(){var t=this;if(this.data.transitionendStatus=!0,setTimeout((function(){t.data.transitionendStatus=!1}),500),1==this.step)h.scale(1.2).opacity(1).step({duration:100}),this.setData({selectedImg:this.data.imageArray[this.selected]||{},animationMove:h.export()||"",animationArray:this.data.animationArray||[]},(function(){o[t.selected].opacity(0).step({duration:0,timingFunction:"step-end"}),t.data.animationArray[t.selected]=o[t.selected].export(),t.setData({animationArray:t.data.animationArray||[]},(function(){t.startMove=!0}))})),this.step=2;else if(3==this.step){var e=s[n[this.selected]];o[this.selected].opacity(1).translate(e[0],e[1]).step({duration:10,timingFunction:"step-end"}),this.data.animationArray[this.selected]=o[this.selected].export(),this.setData({animationArray:this.data.animationArray||[]},(function(){t.setData({selectedImg:{}})})),this.step=4}},start:function(t){if(!(++m>1||this.data.transitionendStatus)){this.data.startDisable=!0;try{if(this.time=t.timeStamp,this.disableTap)return void(this.startEvent=!1);this.disableTap=!0,this.startEvent=!0,this.delete=!1,this.selected=t.currentTarget.dataset.index,this.startX=t.changedTouches[0].pageX,this.startY=t.changedTouches[0].pageY;var e=s[n[this.selected]];this.selectedPos=e,this.step=1,h.translate(e[0],e[1]).opacity(.8).step({duration:10,timingFunction:"step-end"}),this.setData({animationMove:h.export()||""})}catch(t){}}},move:function(t){if(!(m>1)){if(this.isAndroid){var e=t.timeStamp;if(e-this.time<10)return;this.time=e}if(this.trigger=!0,this.startMove){this.showDel||(d.translateY(-50).step(),this.setData({animationDel:d.export()||""}),this.showDel=!0);var a=t.changedTouches[0].pageX,i=t.changedTouches[0].pageY,s=this.selectedPos[0]+a-this.startX,n=this.selectedPos[1]+i-this.startY;h.translate(s,n).step({timingFunction:"step-start"}),this.setData({animationMove:h.export()||""})}}},end:function(t){var e=this;m=0,setTimeout((function(){e.disableTap=!1,e.startEvent=!1}),500),this.clearTimer();try{this.startMove=!1,this.trigger=!1,this.showDel&&(d.translateY(0).step(),this.setData({animationDel:d.export()||""}),this.showDel=!1),this.step=3;var a=s[n[this.selected]];h.translate(a[0],a[1]).scale(1).opacity(0).step({duration:10}),this.setData({animationMove:h.export()||""},(function(){e.getResult()}))}catch(t){}},_moveImages:function(t,e,a){for(var i=this.data.imageArray.length,r=0;r<i;r++){var h=void 0,c=n[r];t?c>=e&&c<a&&(h=c+1,n[r]=h,o[r].translate(s[h][0],s[h][1]).step(),this.data.animationArray[r]=o[r].export()):c>e&&c<=a&&(h=c-1,n[r]=h,o[r].translate(s[h][0],s[h][1]).step(),this.data.animationArray[r]=o[r].export())}t?(n[this.selected]=e,o[this.selected].translate(s[e][0]+1,s[e][1]).step()):(n[this.selected]=a,o[this.selected].translate(s[a][0]+1,s[a][1]).step()),this.data.animationArray[this.selected]=o[this.selected].export(),this.setData({animationArray:this.data.animationArray||[]})},getResult:function(){for(var t=this.data.imageArray.length,e=[],s=0;s<t;s++){e[n[s]]=this.data.imageArray[s]}try{this.data.chemoNum>-1&&e.splice(this.data.chemoNum,0,this.data.chemoData)}catch(t){}a.default.put(a.default.HOMETAB,{v:i.hometabsVersion,list:e},-1);try{var r=getCurrentPages();r.length>1&&(r[r.length-2].data.hometapChanged=!0)}catch(t){}},_addObservers:function(){for(var t=this,e=this.data.imageArray.length,a=function(e){var a=wx.createIntersectionObserver();a.relativeTo("#movingCover").observe("#inner"+e,(function(a){if(-1!=t.selected&&a.intersectionRatio>0&&a.id!="inner"+n[t.selected]){var i=n[t.selected];e<i?t._moveImages(!0,e,i):e>i&&t._moveImages(!1,i,e)}})),r[e]=a,n[e]=e},i=0;i<e;i++)a(i)},_getSeats:function(){var t=this;wx.createSelectorQuery().selectAll(".seats").boundingClientRect((function(e){if(e&&e.length){var a=[e[0].left,e[0].top||0],i=e.length;s=[],o=[],t.data.animationArray=[];for(var n=0;n<i;n++){var r=[e[n].left-a[0],e[n].top-a[1]];if(s.push(r),n<i-1){var h=wx.createAnimation({timingFunction:"easy-out"});o[n]=h,h.translate(r[0],r[1]).step({duration:10,timingFunction:"step-end"}),t.data.animationArray[n]=h.export()}}c.translate(e[i-1].left-a[0],e[i-1].top-a[1]),9==t.data.imageArray.length?c.opacity(0).step({duration:100,timingFunction:"step-end"}):t.changeOpacity?(c.opacity(1).step({duration:100,timingFunction:"step-end"}),t.changeOpacity=!1):c.step({duration:100,timingFunction:"step-end"}),t.setData({animationArray:t.data.animationArray||[],animationAdd:c.export()||""})}})).exec()}});
},{isPage:true,isComponent:true,currentFile:'detailpackage/pages/switch/index.js'});require("detailpackage/pages/switch/index.js");