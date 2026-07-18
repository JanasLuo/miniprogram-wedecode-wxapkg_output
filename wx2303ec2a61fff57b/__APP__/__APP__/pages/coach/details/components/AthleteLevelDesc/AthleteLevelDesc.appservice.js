$gwx_XC_122=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_122 || [];
function gz$gwx_XC_122_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_122_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_122_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_122_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([3,'height: 80%'])
Z([3,'bottom'])
Z([[7],[3,'show']])
Z([[7],[3,'level']])
Z([3,'index'])
Z([3,'process-item'])
Z([[6],[[7],[3,'item']],[3,'icon']])
Z([[2,'!=='],[[6],[[7],[3,'level']],[3,'length']],[[2,'+'],[[7],[3,'index']],[1,1]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_122_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_122_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_122=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_122=true;
var x=['./pages/coach/details/components/AthleteLevelDesc/AthleteLevelDesc.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_122_1()
var eZBB=_mz(z,'van-popup',['closeable',-1,'round',-1,'bind:close',0,'customStyle',1,'position',1,'show',2],[],e,s,gg)
var b1BB=_v()
_(eZBB,b1BB)
var o2BB=function(o4BB,x3BB,f5BB,gg){
var h7BB=_n('view')
_rz(z,h7BB,'class',6,o4BB,x3BB,gg)
var c9BB=_n('oss-image')
_rz(z,c9BB,'url',7,o4BB,x3BB,gg)
_(h7BB,c9BB)
var o8BB=_v()
_(h7BB,o8BB)
if(_oz(z,8,o4BB,x3BB,gg)){o8BB.wxVkey=1
}
o8BB.wxXCkey=1
_(f5BB,h7BB)
return f5BB
}
b1BB.wxXCkey=4
_2z(z,4,o2BB,e,s,gg,b1BB,'item','index','index')
_(r,eZBB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_122";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_122();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/coach/details/components/AthleteLevelDesc/AthleteLevelDesc.wxml'] = [$gwx_XC_122, './pages/coach/details/components/AthleteLevelDesc/AthleteLevelDesc.wxml'];else __wxAppCode__['pages/coach/details/components/AthleteLevelDesc/AthleteLevelDesc.wxml'] = $gwx_XC_122( './pages/coach/details/components/AthleteLevelDesc/AthleteLevelDesc.wxml' );
	;__wxRoute = "pages/coach/details/components/AthleteLevelDesc/AthleteLevelDesc";__wxRouteBegin = true;__wxAppCurrentFile__="pages/coach/details/components/AthleteLevelDesc/AthleteLevelDesc.js";define("pages/coach/details/components/AthleteLevelDesc/AthleteLevelDesc.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({options:{addGlobalClass:!0},properties:{show:Boolean},data:{level:[{name:"国际级运动健将",icon:"/miniprogram/athlete-level-1.png",iconWidth:"170rpx",desc:"中国运动员技术等级最高称号，由国家体委根据《运动员技术等级制度》规定的条件批准授予"},{name:"运动健将",icon:"/miniprogram/athlete-level-2.png",iconWidth:"144rpx",desc:"中国运动员技术等级称号，是国内最高级别的运动等级称号。仅次于国际运动健将"},{name:"一级运动员",icon:"/miniprogram/athlete-level-3.png",iconWidth:"144rpx",desc:"一级运动员是指在某个专项运动中成绩最好的部分人，达到一级运动员的条件后，可以升级为一级运动员。"},{name:"二级运动员",icon:"/miniprogram/athlete-level-4.png",iconWidth:"144rpx",desc:"二级运动员指国家二级运动员，是在比赛中获得一定成绩就可申报。 《中华人民共和国体育法》第三十条规定国家实行运动员技术等级、裁判员技术等级和教练员专业技术职务等级制度。"},{name:"三级运动员",icon:"/miniprogram/athlete-level-5.png",iconWidth:"144rpx",desc:"三级运动员申请资格凡符合下列条件之一者，可申请授予三级运动员称号。"}]},methods:{onClose:function(){this.setData({show:!1}),this.triggerEvent("close")}}});
},{isPage:false,isComponent:true,currentFile:'pages/coach/details/components/AthleteLevelDesc/AthleteLevelDesc.js'});require("pages/coach/details/components/AthleteLevelDesc/AthleteLevelDesc.js");