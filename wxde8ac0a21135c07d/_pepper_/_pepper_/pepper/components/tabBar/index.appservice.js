$gwx46_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_36 || [];
function gz$gwx46_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tab-bar-scroll'])
Z([[7],[3,'_scrollTop']])
Z([[7],[3,'fitPosition']])
Z([1,false])
Z([3,'tab-bar-content'])
Z([3,'content'])
Z([a,[3,'padding-left: '],[[7],[3,'paddingLeft']],[3,'rpx; justify-content:'],[[7],[3,'justifyContent']]])
Z([3,'tabIndex'])
Z([[7],[3,'tabList']])
Z([3,'index'])
Z([3,'onClick'])
Z([a,[3,'tab-bar-item '],[[2,'?:'],[[7],[3,'isWhite']],[1,'is-white'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[[7],[3,'tabIndex']]],[1,'active'],[1,'']]])
Z([[7],[3,'tabIndex']])
Z([a,[3,'font-size: '],[[7],[3,'titleSize']],[3,'rpx; line-height: '],[[7],[3,'titleLineHeight']],[3,'rpx; margin-right:'],[[2,'?:'],[[7],[3,'showSpace']],[1,60],[1,0]],[3,'rpx']])
Z([3,'tab-item-box'])
Z([3,'onActived'])
Z(z[12])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'icon']],[[6],[[7],[3,'item']],[3,'selectedIcon']]])
Z([3,'tab-icon'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'index']],[[7],[3,'tabIndex']]],[[6],[[7],[3,'item']],[3,'selectedIcon']],[[6],[[7],[3,'item']],[3,'icon']]])
Z([[2,'==='],[[7],[3,'index']],[[7],[3,'tabIndex']]])
Z([[6],[[7],[3,'item']],[3,'count']])
Z([[7],[3,'showSpace']])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_36=true;
var x=['./pepper/components/tabBar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_36_1()
var b5T=_mz(z,'scroll-view',['enhanced',-1,'scrollWithAnimation',-1,'class',0,'scrollLeft',1,'scrollX',1,'showScrollbar',2],[],e,s,gg)
var o6T=_mz(z,'view',['class',4,'id',1,'style',2],[],e,s,gg)
var o8T=_v()
_(o6T,o8T)
var f9T=function(hAU,c0T,oBU,gg){
var oDU=_mz(z,'view',['bindtap',10,'class',1,'data-index',2,'style',3],[],hAU,c0T,gg)
var aFU=_n('view')
_rz(z,aFU,'class',14,hAU,c0T,gg)
var eHU=_mz(z,'mp-dom-exposure',['bindonActived',15,'data-index',1],[],hAU,c0T,gg)
var bIU=_v()
_(eHU,bIU)
if(_oz(z,17,hAU,c0T,gg)){bIU.wxVkey=1
var oJU=_mz(z,'image',['class',18,'src',1],[],hAU,c0T,gg)
_(bIU,oJU)
}
bIU.wxXCkey=1
bIU.wxXCkey=3
_(aFU,eHU)
var tGU=_v()
_(aFU,tGU)
if(_oz(z,20,hAU,c0T,gg)){tGU.wxVkey=1
}
tGU.wxXCkey=1
_(oDU,aFU)
var lEU=_v()
_(oDU,lEU)
if(_oz(z,21,hAU,c0T,gg)){lEU.wxVkey=1
}
lEU.wxXCkey=1
_(oBU,oDU)
return oBU
}
o8T.wxXCkey=4
_2z(z,8,f9T,e,s,gg,o8T,'item','tabIndex','index')
var x7T=_v()
_(o6T,x7T)
if(_oz(z,22,e,s,gg)){x7T.wxVkey=1
}
x7T.wxXCkey=1
_(b5T,o6T)
_(r,b5T)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/components/tabBar/index.wxml'] = [$gwx46_XC_36, './pepper/components/tabBar/index.wxml'];else __wxAppCode__['pepper/components/tabBar/index.wxml'] = $gwx46_XC_36( './pepper/components/tabBar/index.wxml' );
	;__wxRoute = "pepper/components/tabBar/index";__wxRouteBegin = true;__wxAppCurrentFile__="pepper/components/tabBar/index.js";define("pepper/components/tabBar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{tabList:{type:Array,value:[],observer:function(){var t=this;setTimeout((function(){t.init()}),10)}},showSpace:{type:Boolean,value:!0},fitPosition:{type:Boolean,value:!0},fixedPosition:{type:Boolean,value:!1},fixedPositionY:{type:Number,value:0},bgColor:{type:String,value:null},paddingLeft:{type:Number,value:46},titleSize:{type:Number,value:32},titleLineHeight:{type:Number,value:75},justifyContent:{type:String,value:"flex-start"},isWhite:{type:Boolean,value:!1},index:{type:Number,value:0,observer:function(t,e){if(t!==e&&this.data._tabRect.length){this.properties.tabList.length;var i=this.properties.fitPosition;this.setData({_scrollTop:i?this.data._tabRect[t>e?t:0===t?0:t-1].left-this.data._tabRect[0].left:0})}}}},data:{_tabRect:[],_lineLeft:0,_scrollTop:0},methods:{scrollLeft:0,onActived:function(t){var e,i=(null===(e=null==t?void 0:t.currentTarget)||void 0===e?void 0:e.dataset).index;this.triggerEvent("onActived",i)},onClick:function(t){var e,i=this.properties.index,n=(null===(e=null==t?void 0:t.currentTarget)||void 0===e?void 0:e.dataset).index;n!==i&&this.triggerEvent("onChange",n)},init:function(){var t=this,e=this.createSelectorQuery();e.selectAll(".tab-bar-item").boundingClientRect(),e.exec((function(e){var i;if(null===(i=null==e?void 0:e[0])||void 0===i?void 0:i.length){var n=e[0].map((function(t){return{left:null==t?void 0:t.left,width:null==t?void 0:t.width}}));t.setData({_tabRect:n})}}))}}});
},{isPage:false,isComponent:true,currentFile:'pepper/components/tabBar/index.js'});require("pepper/components/tabBar/index.js");