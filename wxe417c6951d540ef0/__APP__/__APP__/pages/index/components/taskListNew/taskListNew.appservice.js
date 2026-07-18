$gwx_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_30 || [];
function gz$gwx_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'tabGroup']],[3,'length']])
Z([[7],[3,'currList']])
Z([3,'id'])
Z([[7],[3,'bankCode']])
Z([[6],[[7],[3,'item']],[3,'clstag']])
Z([[6],[[7],[3,'item']],[3,'buttonText']])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'buttonFunc']],[1,'5']],[[7],[3,'isBaiXinToBind']]],[[2,'==='],[[6],[[7],[3,'item']],[3,'userStatus']],[[6],[[7],[3,'USER_STATUSES']],[3,'COMPLETED']]]],[[2,'==='],[[6],[[7],[3,'item']],[3,'userStatus']],[[6],[[7],[3,'USER_STATUSES']],[3,'EXPIRED']]]])
Z([3,'btn'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_30=true;
var x=['./pages/index/components/taskListNew/taskListNew.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_30_1()
var eBF=_v()
_(r,eBF)
if(_oz(z,0,e,s,gg)){eBF.wxVkey=1
var bCF=_v()
_(eBF,bCF)
var oDF=function(oFF,xEF,fGF,gg){
var hIF=_mz(z,'service-bind-card',['bankCode',3,'btnClstag',1,'btnText',2,'degrade',3,'extraClass',4],[],oFF,xEF,gg)
_(fGF,hIF)
return fGF
}
bCF.wxXCkey=4
_2z(z,1,oDF,e,s,gg,bCF,'item','index','id')
}
eBF.wxXCkey=1
eBF.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/components/taskListNew/taskListNew.wxml'] = [$gwx_XC_30, './pages/index/components/taskListNew/taskListNew.wxml'];else __wxAppCode__['pages/index/components/taskListNew/taskListNew.wxml'] = $gwx_XC_30( './pages/index/components/taskListNew/taskListNew.wxml' );
	;__wxRoute = "pages/index/components/taskListNew/taskListNew";__wxRouteBegin = true;__wxAppCurrentFile__="pages/index/components/taskListNew/taskListNew.js";define("pages/index/components/taskListNew/taskListNew.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/interopRequireDefault")(require("../../behaviors/task"));Component({behaviors:[t.default],properties:{myActivityTaskList:{type:Array,value:[]},finishActivityTaskList:{type:Array,value:[]}},observers:{"myActivityTaskList,finishActivityTaskList":function(t,i){var e=[];if((null==t?void 0:t.length)>0&&e.push({name:"我的任务",list:t}),(null==i?void 0:i.length)>0){var a=(null==t?void 0:t.length)>0?"已完成":"已完成任务";e.push({name:a,list:i})}this.setData({tabGroup:e,showTabUnderline:e.length>1})},"activeIndex, tabGroup":function(t,i){var e,a=(null===(e=i[t])||void 0===e?void 0:e.list)||[];this.setData({currList:a})}},data:{tabGroup:[],currList:[],activeIndex:0,showTabUnderline:!1},methods:{handleClickTab:function(t){var i,e=((null==t||null===(i=t.currentTarget)||void 0===i?void 0:i.dataset)||{}).index;this.setData({activeIndex:e})}}});
},{isPage:false,isComponent:true,currentFile:'pages/index/components/taskListNew/taskListNew.js'});require("pages/index/components/taskListNew/taskListNew.js");