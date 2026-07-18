$gwx_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_23 || [];
function gz$gwx_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handlerTouchend'])
Z([3,'handlerTouchmove'])
Z([3,'handlerTouchstart'])
Z([3,'i-swipeout-item'])
Z([[12],[[6],[[7],[3,'parse']],[3,'setPosition']],[[5],[[7],[3,'position']]]])
Z([3,'content'])
Z([[2,'>'],[[6],[[7],[3,'actions']],[3,'length']],[1,0]])
Z([3,'loop'])
Z([3,'i-swipeout-button-right-group'])
Z([[7],[3,'actions']])
Z([3,'index'])
Z([3,'handlerButton'])
Z([3,'i-swipeout-button-right-item'])
Z([[7],[3,'index']])
Z([a,[[12],[[6],[[7],[3,'parse']],[3,'setStyle']],[[5],[[7],[3,'item']]]],[3,';width:'],[[6],[[7],[3,'item']],[3,'width']],[3,'px;']])
Z([[6],[[7],[3,'item']],[3,'icon']])
Z([[6],[[7],[3,'item']],[3,'color']])
Z([[6],[[7],[3,'item']],[3,'fontsize']])
Z(z[15])
Z([[2,'==='],[[6],[[7],[3,'actions']],[3,'length']],[1,0]])
Z([3,'handlerParentButton'])
Z(z[7])
Z(z[8])
Z([a,[3,'width:'],[[7],[3,'operateWidth']],[3,'px;right:-'],[[7],[3,'operateWidth']],z[14][4]])
Z([3,'button'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_23=true;
var x=['./dist/swipeout/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_23_1()
var tCD=_mz(z,'view',['bindtouchend',0,'bindtouchmove',1,'bindtouchstart',1,'class',2,'style',3],[],e,s,gg)
var oFD=_n('slot')
_rz(z,oFD,'name',5,e,s,gg)
_(tCD,oFD)
var eDD=_v()
_(tCD,eDD)
if(_oz(z,6,e,s,gg)){eDD.wxVkey=1
var xGD=_mz(z,'view',['catchtouchend',7,'class',1],[],e,s,gg)
var oHD=_v()
_(xGD,oHD)
var fID=function(hKD,cJD,oLD,gg){
var oND=_mz(z,'view',['bind:tap',11,'class',1,'data-index',2,'style',3],[],hKD,cJD,gg)
var lOD=_v()
_(oND,lOD)
if(_oz(z,15,hKD,cJD,gg)){lOD.wxVkey=1
var aPD=_mz(z,'i-icon',['color',16,'size',1,'type',2],[],hKD,cJD,gg)
_(lOD,aPD)
}
lOD.wxXCkey=1
lOD.wxXCkey=3
_(oLD,oND)
return oLD
}
oHD.wxXCkey=4
_2z(z,9,fID,e,s,gg,oHD,'item','index','index')
_(eDD,xGD)
}
var bED=_v()
_(tCD,bED)
if(_oz(z,19,e,s,gg)){bED.wxVkey=1
var tQD=_mz(z,'view',['bind:tap',20,'catchtouchend',1,'class',2,'style',3],[],e,s,gg)
var eRD=_n('slot')
_rz(z,eRD,'name',24,e,s,gg)
_(tQD,eRD)
_(bED,tQD)
}
eDD.wxXCkey=1
eDD.wxXCkey=3
bED.wxXCkey=1
_(r,tCD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dist/swipeout/index.wxml'] = [$gwx_XC_23, './dist/swipeout/index.wxml'];else __wxAppCode__['dist/swipeout/index.wxml'] = $gwx_XC_23( './dist/swipeout/index.wxml' );
	;__wxRoute = "dist/swipeout/index";__wxRouteBegin = true;__wxAppCurrentFile__="dist/swipeout/index.js";define("dist/swipeout/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t,e,a,o){return Math.abs(t-e)>=Math.abs(a-o)?t-e>0?"Left":"Right":a-o>0?"Up":"Down"}Component({externalClasses:["i-class"],properties:{actions:{value:[],type:Array,observer:"_updateButtonSize"},unclosable:{value:!1,type:Boolean},toggle:{value:!1,type:Boolean,observer:"closeButtonGroup"},operateWidth:{type:Number,value:160}},options:{multipleSlots:!0},data:{tStart:{pageX:0,pageY:0},limitMove:0,position:{pageX:0,pageY:0}},methods:{loop:function(){},_updateButtonSize:function(){var t=this.data.actions;if(t.length>0){wx.createSelectorQuery().in(this);var e=0;t.forEach((function(t){e+=t.width||0})),this.data.limitMove=e}else this.data.limitMove=this.data.operateWidth},handlerTouchstart:function(t){var e=t.touches?t.touches[0]:{},a=this.data.tStart;if(e)for(var o in a)e[o]&&(a[o]=e[o])},swipper:function(t){var e=this.data,a=e.tStart,o={pageX:t.pageX-a.pageX,pageY:t.pageY-a.pageY};e.limitMove<Math.abs(o.pageX)&&(o.pageX=-e.limitMove),this.setData({position:o})},handlerTouchmove:function(e){var a=this.data.tStart,o=e.touches?e.touches[0]:{};o&&("Left"===t(a.pageX,o.pageX,a.pageY,o.pageY)&&this.swipper(o))},handlerTouchend:function(e){var a=this.data.tStart,o=e.changedTouches?e.changedTouches[0]:{};if(o){var i=t(a.pageX,o.pageX,a.pageY,o.pageY),n={pageX:o.pageX-a.pageX,pageY:o.pageY-a.pageY};Math.abs(n.pageX)>=40&&"Left"===i?n.pageX=n.pageX<0?-this.data.limitMove:this.data.limitMove:n.pageX=0,this.setData({position:n})}},handlerButton:function(t){this.data.unclosable||this.closeButtonGroup();var e=t.currentTarget.dataset;this.triggerEvent("change",{index:e.index})},closeButtonGroup:function(){this.setData({position:{pageX:0,pageY:0}})},handlerParentButton:function(t){this.data.unclosable||this.closeButtonGroup()}},ready:function(){this._updateButtonSize()}});
},{isPage:false,isComponent:true,currentFile:'dist/swipeout/index.js'});require("dist/swipeout/index.js");