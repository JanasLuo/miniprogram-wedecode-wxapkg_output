$gwx46_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_25 || [];
function gz$gwx46_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'touchend'])
Z([3,'touchstart'])
Z([3,'popup-bg'])
Z([a,[3,'align-items: '],[[7],[3,'align']]])
Z([[2,'?:'],[[7],[3,'isDisableMove']],[1,'disableMove'],[1,'']])
Z([a,[3,'popup-panel-anim-'],[[7],[3,'animType']],[3,'-init '],[[2,'?:'],[[2,'==='],[[7],[3,'panelAnimFlag']],[1,true]],[[2,'+'],[1,'popup-panel-anim-'],[[7],[3,'animType']]],[[2,'?:'],[[2,'==='],[[7],[3,'panelAnimFlag']],[1,false]],[[2,'+'],[1,'popup-anim-close-'],[[7],[3,'animType']]],[1,'']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_25=true;
var x=['./pepper/components/popup/popup.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_25_1()
var bQM=_v()
_(r,bQM)
if(_oz(z,0,e,s,gg)){bQM.wxVkey=1
var oRM=_mz(z,'view',['bindtouchend',1,'bindtouchstart',1,'class',2,'style',3],[],e,s,gg)
var xSM=_mz(z,'view',['catch:touchmove',5,'class',1],[],e,s,gg)
var oTM=_n('slot')
_(xSM,oTM)
_(oRM,xSM)
_(bQM,oRM)
}
bQM.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/components/popup/popup.wxml'] = [$gwx46_XC_25, './pepper/components/popup/popup.wxml'];else __wxAppCode__['pepper/components/popup/popup.wxml'] = $gwx46_XC_25( './pepper/components/popup/popup.wxml' );
	;__wxRoute = "pepper/components/popup/popup";__wxRouteBegin = true;__wxAppCurrentFile__="pepper/components/popup/popup.js";define("pepper/components/popup/popup.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{isPopupShow:{type:Boolean,value:!1,observer:function(t){if(t)return this.open();this.close()}},animType:{type:String,value:"down"},align:{type:String,value:"center"},isDisableMove:{type:Boolean,value:!0}},data:{isShow:!1,bgOpacity:0,panelAnimFlag:null},bgFlag:!1,isMaskTapFlag:!1,detached:function(){clearTimeout(this.maskTimer)},methods:{open:function(){var t=this;if(this.data.isShow)return this.close();this.setData({isShow:!0}),clearTimeout(this.maskTimer),this.maskTimer=setTimeout((function(){t.isMaskTapFlag=!0}),600),clearTimeout(this.opentTimer),this.opentTimer=setTimeout((function(){t.setData({bgOpacity:.6,panelAnimFlag:!0})}),100)},_bgTranstionend:function(){this.bgFlag&&(this.setData({isShow:!1,panelAnimFlag:null}),this.bgFlag=!1,this.triggerEvent("onBgAnimEnd"))},close:function(){this.data.isShow&&(this.bgFlag=!0,this._panelCloseAnim=!0,this.setData({bgOpacity:0,panelAnimFlag:!1}),this.isMaskTapFlag=!1,clearTimeout(this.maskTimer))},disableMove:function(){},onMask:function(){this.isMaskTapFlag&&this.triggerEvent("onMask")},touchstart:function(t){var i=t.changedTouches[0].clientY;this.clientY=i,this.touchTime=+new Date},touchend:function(t){var i=t.changedTouches[0].clientY,e=this.clientY-i;e<0&&Math.abs(e)>80&&+new Date-this.touchTime<250&&this.triggerEvent("onTouchDown",{y:e})}}});
},{isPage:false,isComponent:true,currentFile:'pepper/components/popup/popup.js'});require("pepper/components/popup/popup.js");