$gwx24_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx24_XC_1 || [];
function gz$gwx24_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx24_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx24_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'countdown'])
Z([[7],[3,'timePrefix']])
Z([[12],[[7],[3,'Number']],[[5],[[7],[3,'day']]]])
Z([[2,'!'],[[2,'&&'],[[2,'==='],[[7],[3,'type']],[1,'shopping']],[[2,'>'],[[12],[[7],[3,'Number']],[[5],[[7],[3,'day']]]],[1,0]]]])
Z([[7],[3,'timeSuffix']])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_1=true;
var x=['./shopping/components/deal-shelf/components/countdown/countdown.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_1_1()
var oH=_v()
_(r,oH)
if(_oz(z,0,e,s,gg)){oH.wxVkey=1
var cI=_n('view')
_rz(z,cI,'class',1,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,2,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,3,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(cI,aL)
if(_oz(z,4,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(cI,tM)
if(_oz(z,5,e,s,gg)){tM.wxVkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
tM.wxXCkey=1
_(oH,cI)
}
oH.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shopping/components/deal-shelf/components/countdown/countdown.wxml'] = [$gwx24_XC_1, './shopping/components/deal-shelf/components/countdown/countdown.wxml'];else __wxAppCode__['shopping/components/deal-shelf/components/countdown/countdown.wxml'] = $gwx24_XC_1( './shopping/components/deal-shelf/components/countdown/countdown.wxml' );
	;__wxRoute = "shopping/components/deal-shelf/components/countdown/countdown";__wxRouteBegin = true;__wxAppCurrentFile__="shopping/components/deal-shelf/components/countdown/countdown.js";define("shopping/components/deal-shelf/components/countdown/countdown.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{endTime:{type:Number,value:0,observer:"_endTimeChange"},startTime:{type:Number,value:0,observer:"_endTimeChange"},type:{type:String,value:""},timePrefix:{type:String,value:""},timeSuffix:{type:String,value:""},item:{type:Object}},data:{day:"00",hour:"00",minute:"00",second:"00",isShow:!0},methods:{_endTimeChange:function(e){e>0&&this._countdown(e)},_countdown:function(e){var t=this,n=setInterval((function(){var o=(new Date).getTime(),r=Math.floor(e>o?e-o:(o-e)/1e3);if(r<=0)clearInterval(n),t.triggerEvent("countdownEnd",t.properties.item),t.setData({isShow:!1});else{var a=Math.floor(r/864e5),i=Math.floor(r%864e5/36e5),u=Math.floor(r%36e5/6e4),s=Math.floor(r%6e4/1e3);t.setData({day:a<10?"0"+a:a,hour:i<10?"0"+i:i,minute:u<10?"0"+u:u,second:s<10?"0"+s:s})}}),1e3)}}});
},{isPage:false,isComponent:true,currentFile:'shopping/components/deal-shelf/components/countdown/countdown.js'});require("shopping/components/deal-shelf/components/countdown/countdown.js");