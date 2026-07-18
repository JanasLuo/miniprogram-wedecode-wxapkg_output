$gwx78_XC_93=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx78_XC_93 || [];
function gz$gwx78_XC_93_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx78_XC_93_1)return __WXML_GLOBAL__.ops_cached.$gwx78_XC_93_1
__WXML_GLOBAL__.ops_cached.$gwx78_XC_93_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showAtmosphere']])
Z([3,'onAtmosphereClick'])
Z([3,'atmosphere'])
Z([a,[3,'background-image: url('],[[6],[[7],[3,'atmosphereInfo']],[3,'backGroundImage']],[3,');']])
Z([3,'book-tips'])
Z([[7],[3,'groupPrice']])
Z([[7],[3,'salePrice']])
Z([[6],[[6],[[7],[3,'atmosphereInfo']],[3,'bookTipTag']],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx78_XC_93_1);return __WXML_GLOBAL__.ops_cached.$gwx78_XC_93_1
}
__WXML_GLOBAL__.ops_set.$gwx78_XC_93=z;
__WXML_GLOBAL__.ops_init.$gwx78_XC_93=true;
var x=['./ticket/pages/deal/components/atmosphere/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx78_XC_93_1()
var eH9=_v()
_(r,eH9)
if(_oz(z,0,e,s,gg)){eH9.wxVkey=1
var bI9=_mz(z,'view',['bindtap',1,'class',1,'style',2],[],e,s,gg)
var oJ9=_n('view')
_rz(z,oJ9,'class',4,e,s,gg)
var xK9=_v()
_(oJ9,xK9)
if(_oz(z,5,e,s,gg)){xK9.wxVkey=1
}
var oL9=_v()
_(oJ9,oL9)
if(_oz(z,6,e,s,gg)){oL9.wxVkey=1
}
var fM9=_v()
_(oJ9,fM9)
if(_oz(z,7,e,s,gg)){fM9.wxVkey=1
}
xK9.wxXCkey=1
oL9.wxXCkey=1
fM9.wxXCkey=1
_(bI9,oJ9)
_(eH9,bI9)
}
eH9.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx78_XC_93";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx78_XC_93();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticket/pages/deal/components/atmosphere/index.wxml'] = [$gwx78_XC_93, './ticket/pages/deal/components/atmosphere/index.wxml'];else __wxAppCode__['ticket/pages/deal/components/atmosphere/index.wxml'] = $gwx78_XC_93( './ticket/pages/deal/components/atmosphere/index.wxml' );
	;__wxRoute = "ticket/pages/deal/components/atmosphere/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticket/pages/deal/components/atmosphere/index.js";define("ticket/pages/deal/components/atmosphere/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("ticket",{privacyMode:!0}),i=require("../../../../common/utils/typeof"),o=(e=require("../../../../behaviors/countdown"))&&e.__esModule?e:{default:e};Component({behaviors:[o.default],properties:{salePrice:{type:String,value:""},groupPrice:{type:String,value:""},atmosphereInfo:{type:Object,value:null},channelType:{type:String,value:""}},observers:{atmosphereInfo:function(e){var t=0,o=!1;if(e&&e.activityTipTag){var r=Date.now();t=Number(e.activityTipTag.expireTime),(0,i.isNumber)(t)&&r<t&&(o=!0,this.beginAutoHideAtmosphereTask(t-r))}this.setData({showAtmosphere:o,bExpireTime:t})}},data:{showAtmosphere:!1},methods:{_gotoGroupSaleChannelPage:function(){var e=this.properties,i=e.atmosphereInfo,o=e.channelType;if(i&&i.uri)try{if("cost_effective"===o)return;t.navigateTo({url:i.uri})}catch(e){}},onAtmosphereClick:function(){this._gotoGroupSaleChannelPage()},beginAutoHideAtmosphereTask:function(e){var t=this;this.taskId=setTimeout((function(){t.triggerEvent("hide"),t.setData({showAtmosphere:!1})}),e)}},lifetimes:{detached:function(){clearTimeout(this.taskId)}}});
},{isPage:false,isComponent:true,currentFile:'ticket/pages/deal/components/atmosphere/index.js'});require("ticket/pages/deal/components/atmosphere/index.js");