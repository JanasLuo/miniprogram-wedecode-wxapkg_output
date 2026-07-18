$gwx65_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx65_XC_47 || [];
function gz$gwx65_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx65_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx65_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx65_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'swiper-container'])
Z([[2,'&&'],[[2,'||'],[[2,'==='],[[7],[3,'autoPlay']],[1,'true']],[[2,'==='],[[7],[3,'autoPlay']],[1,true]]],[[7],[3,'pageShow']]])
Z([3,'swiperChange'])
Z([3,'touchEnd'])
Z([3,'touchStart'])
Z([[2,'||'],[[2,'==='],[[7],[3,'infinite']],[1,'true']],[[2,'==='],[[7],[3,'infinite']],[1,true]]])
Z([3,'swiper'])
Z([[7],[3,'swiperCurrent']])
Z([[2,'||'],[[7],[3,'displayMultipleItems']],[1,1]])
Z([1,false])
Z([[7],[3,'interval']])
Z([[7],[3,'swiperStyle']])
Z([[2,'==='],[[7],[3,'direction']],[1,'vertical']])
Z([[12],[[6],[[7],[3,'utils']],[3,'filter']],[[5],[[7],[3,'swiperItemArrays']]]])
Z([3,'index'])
Z([[2,'?:'],[[2,'||'],[[2,'==='],[[7],[3,'scrollable']],[1,'false']],[[2,'==='],[[7],[3,'scrollable']],[1,false]]],[1,'onItemMove'],[1,'']])
Z([a,[3,'swiper-item '],[[2,'?:'],[[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'infinite']],[1,'true']],[[2,'==='],[[7],[3,'infinite']],[1,true]]],[[2,'==='],[[7],[3,'direction']],[1,'vertical']]],[1,'position'],[1,'']],[3,'  '],[[12],[[6],[[7],[3,'utils']],[3,'formatClass']],[[5],[[5],[[7],[3,'index']]],[[2,'?:'],[[2,'==='],[[7],[3,'direction']],[1,'vertical']],[1,'v'],[1,'']]]]])
Z([[7],[3,'itemStyle']])
Z([[7],[3,'item']])
Z([3,'handleEvent'])
Z(z[18])
Z([[7],[3,'templateId']])
Z([[7],[3,'useMads']])
Z([[7],[3,'viewId']])
Z([[7],[3,'idctor']])
Z([[2,'||'],[[6],[[7],[3,'swiperItemArrays']],[3,'length']],[1,0]])
Z([[7],[3,'index']])
Z([[6],[[6],[[7],[3,'idctor']],[3,'a']],[1,'selected-color']])
Z([[6],[[7],[3,'idctor']],[3,'s']])
Z([[6],[[6],[[7],[3,'idctor']],[3,'a']],[1,'unselected-color']])
})(__WXML_GLOBAL__.ops_cached.$gwx65_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx65_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx65_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx65_XC_47=true;
var x=['./waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/SwiperContainer/Swiper.wxml','../../template/subtree.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx65_XC_47_1()
var tOT=e_[x[0]].i
_ai(tOT,x[1],e_,x[0],1,1)
var ePT=_n('view')
_rz(z,ePT,'class',0,e,s,gg)
var oRT=_mz(z,'swiper',['autoplay',1,'bindchange',1,'bindtouchend',2,'bindtouchstart',3,'circular',4,'class',5,'current',6,'displayMultipleItems',7,'indicatorDots',8,'interval',9,'style',10,'vertical',11],[],e,s,gg)
var xST=_v()
_(oRT,xST)
var oTT=function(cVT,fUT,hWT,gg){
var cYT=_mz(z,'swiper-item',['catchtouchmove',15,'class',1,'style',2],[],cVT,fUT,gg)
var oZT=_v()
_(cYT,oZT)
if(_oz(z,18,cVT,fUT,gg)){oZT.wxVkey=1
var l1T=_mz(z,'element-vhost',['bind:event',19,'nodes',1,'templateId',2,'useMads',3,'viewId',4],[],cVT,fUT,gg)
_(oZT,l1T)
}
oZT.wxXCkey=1
oZT.wxXCkey=3
_(hWT,cYT)
return hWT
}
xST.wxXCkey=4
_2z(z,13,oTT,e,s,gg,xST,'item','index','index')
_(ePT,oRT)
var bQT=_v()
_(ePT,bQT)
if(_oz(z,24,e,s,gg)){bQT.wxVkey=1
var a2T=_mz(z,'indicator',['count',25,'index',1,'selectedColor',2,'styleSheet',3,'unselectedColor',4],[],e,s,gg)
_(bQT,a2T)
}
bQT.wxXCkey=1
bQT.wxXCkey=3
_(r,ePT)
tOT.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx65_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx65_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/SwiperContainer/Swiper.wxml'] = [$gwx65_XC_47, './waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/SwiperContainer/Swiper.wxml'];else __wxAppCode__['waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/SwiperContainer/Swiper.wxml'] = $gwx65_XC_47( './waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/SwiperContainer/Swiper.wxml' );
	;__wxRoute = "waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/SwiperContainer/Swiper";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/SwiperContainer/Swiper.js";define("waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/SwiperContainer/Swiper.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(0,require("../../../../../../../mt-app-adaptor.js").Component)({properties:{viewId:null,templateId:null,useMads:null,index:{type:null,value:0},direction:{type:null,value:"horizontal"},autoPlay:{type:null,value:"true"},interval:{type:null,value:3e3},delay:{type:null,value:0},infinite:{type:null,value:"false"},scrollable:{type:null,value:"true"},minScrollOffset:{type:null,vlue:0},unselectedScale:{type:null,value:"100% 100%"},unselectedTranslate:{type:null,value:"0 0"},data:{type:null,value:[]},copyData:{type:null,value:[]},swiperItemArrays:{type:null,value:[]},idctor:{type:null,value:{}},styleSheet:{type:null,value:""},displayMultipleItems:{type:null,value:1},onIndexChangeCb:{type:null,value:""}},observers:{index:function(t){this.notification(t),this.properties.onIndexChangeCb&&this.triggerEvent("event",{type:"customeEvent",detail:{cbName:this.properties.onIndexChangeCb,params:[t]}},{})},styleSheet:function(t){var e=t.split(";"),a=[],i=[];e.forEach((function(t){(t=t.trim()).startsWith("padding")?i.push(t):a.push(t)})),this.setData({swiperStyle:a.join(";"),itemStyle:i.join(";")})},swiperItemArrays:function(){this.setData({swiperCurrent:0})}},pageLifetimes:{show:function(){this.setData({pageShow:!0})},hide:function(){this.setData({pageShow:!1})}},data:{slider:[{}],swiperCurrent:0,touchDotX:0,touchDotY:0,xAxis:1,yAxis:1,transform:!1,halfWidth:0,preIndex:0,swiperStyle:"",itemStyle:"",pageShow:!0},lifetimes:{ready:function(){var t=this;this.setData({slider:this.properties.swiperItemArrays,swiperCurrent:this.properties.index}),0!==this.properties.delay&&this.properties.autoPlay&&(this.setData({autoPlay:!1}),setTimeout((function(){t.setData({autoPlay:!0})}),this.properties.delay));var e=this.properties.unselectedScale.split(" "),a=parseInt(e[0])/100,i=parseInt(e[1])/100;this.setData({xAxis:a,yAxis:i,transform:!0});for(var s=this.properties.swiperItemArrays,r=this.properties.index,l=0,n=s;l<n.length;l++){var h=n[l];if(!h)return;h.scaleX=a,h.scaleY=i}s&&s[r]&&(s[r].scaleX=1,s[r].scaleY=1),this.setData({copyData:s}),1===a&&1===i||this.setData({transform:!0});var o=this.createSelectorQuery(),p=this;o.select(".swiper-item").fields({size:!0},(function(t){t||(t={width:0}),p.setData({halfWidth:t.width/2})})).exec(),this.properties.minScrollOffset||this.setData({minScrollOffset:this.data.halfWidth})},attached:function(){var t=this.properties.index;this.setData({swiperCurrent:t})}},methods:{swiperChange:function(t){var e=t.detail,a=void 0===e?{}:e;this.setData({index:a.current}),"touch"===a.source&&this.setData({swiperCurrent:a.current})},handleEvent:function(t){this.triggerEvent("event",null==t?void 0:t.detail)},notification:function(t){var e=this.data.xAxis,a=this.data.yAxis;if(this.data.transform){for(var i=this.properties.copyData,s=0,r=i;s<r.length;s++){var l=r[s];if(!l)return;l.scaleX=e,l.scaleY=a}i&&i[t]&&(i[t].scaleX=1,i[t].scaleY=1),this.setData({copyData:i})}},touchStart:function(t){"false"!==this.properties.scrollable&&this.setData({touchDotX:t.touches[0].pageX,touchDotY:t.touches[0].pageY,preIndex:this.properties.swiperCurrent})},touchEnd:function(t){if("false"!==this.properties.scrollable){var e=t.changedTouches[0].pageX,a=t.changedTouches[0].pageY,i=this.data.touchDotX,s=this.data.touchDotY,r=e-i;if("vertical"===this.properties.direction&&(r=a-s),this.properties.minScrollOffset<this.data.halfWidth&&Math.abs(r)>=this.properties.minScrollOffset&&Math.abs(r)<=this.data.halfWidth){var l=void 0,n=this.data.preIndex;(l=r<0?n===this.data.copyData.length-1?"true"===this.properties.infinite?0:n:n+1:0===n?"true"===this.properties.infinite?this.data.copyData.length-1:n:n-1)<0?l=0:l>=this.data.copyData.length&&(l=this.data.copyData.length-1),this.setData({swiperCurrent:l})}this.properties.minScrollOffset>this.data.halfWidth&&Math.abs(r)<=this.properties.minScrollOffset&&Math.abs(r)>=this.data.halfWidth&&(n=this.data.preIndex,this.setData({swiperCurrent:n}))}},onItemMove:function(){this.properties.scrollable}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/SwiperContainer/Swiper.js'});require("waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/SwiperContainer/Swiper.js");