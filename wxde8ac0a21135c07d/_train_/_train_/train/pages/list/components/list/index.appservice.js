$gwx97_XC_68=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_68 || [];
function gz$gwx97_XC_68_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_68_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_68_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_68_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'list '],[[2,'?:'],[[6],[[7],[3,'tipsInfo']],[3,'desc']],[1,'list-mt'],[1,'']]])
Z([[7],[3,'isLoaded']])
Z([3,'#FFF0F0'])
Z([3,'#B8605F'])
Z([[6],[[7],[3,'tipsInfo']],[3,'desc']])
Z([3,'idx'])
Z([3,'traincode'])
Z([[7],[3,'traincodes']])
Z([3,'unique'])
Z([3,'clickTrainCodeHandler'])
Z([3,'list-item'])
Z([[7],[3,'idx']])
Z([3,'ticket-station'])
Z([3,'list-arrow-image'])
Z([3,'https://p0.meituan.net/travelcube/4e165dcb95b639a2d983313d1cdb56c6156.png@108w_6h_80q'])
Z([3,'ticket-right'])
Z([[6],[[6],[[7],[3,'traincode']],[3,'show']],[3,'isMoney']])
Z([[6],[[6],[[7],[3,'traincode']],[3,'show']],[3,'discountText']])
Z([[2,'&&'],[[6],[[6],[[7],[3,'traincode']],[3,'show']],[3,'isShowSeat']],[[2,'!=='],[[6],[[6],[[7],[3,'traincode']],[3,'status']],[3,'code']],[1,1]]])
Z([3,'sidx'])
Z([3,'seat'])
Z([[6],[[7],[3,'traincode']],[3,'seats']])
Z(z[8])
Z([[2,'&&'],[[2,'<'],[[7],[3,'sidx']],[1,4]],[[2,'!=='],[[6],[[6],[[7],[3,'traincode']],[3,'status']],[3,'code']],[1,1]]])
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'seat']],[3,'seat_type_name_show']],[1,'无座']],[[2,'>='],[[6],[[7],[3,'seat']],[3,'seat_yupiao']],[[7],[3,'yupiaoThreshold']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'seat']],[3,'seat_type_name_show']],[1,'无座']],[[2,'<'],[[6],[[7],[3,'seat']],[3,'seat_yupiao']],[[7],[3,'yupiaoThreshold']]]],[[2,'>'],[[6],[[7],[3,'seat']],[3,'seat_yupiao']],[1,0]]])
Z([[2,'&&'],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'seat']],[3,'seat_type_name_show']],[1,'无座']],[[2,'<'],[[6],[[7],[3,'seat']],[3,'seat_yupiao']],[[7],[3,'yupiaoThreshold']]]],[[2,'<='],[[6],[[7],[3,'seat']],[3,'seat_yupiao']],[1,0]]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'seat']],[3,'seat_type_name_show']],[1,'无座']],[[2,'==='],[[6],[[7],[3,'seat']],[3,'seat_yupiao']],[1,0]]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'seat']],[3,'seat_type_name_show']],[1,'无座']],[[2,'>'],[[6],[[7],[3,'seat']],[3,'seat_yupiao']],[1,0]]])
Z([[2,'||'],[[2,'==='],[[6],[[6],[[7],[3,'traincode']],[3,'status']],[3,'code']],[1,1]],[[2,'==='],[[6],[[6],[[7],[3,'traincode']],[3,'status']],[3,'code']],[1,2]]])
Z([[2,'==='],[[7],[3,'qiangpiaoStatus']],[1,true]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_68_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_68_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_68=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_68=true;
var x=['./train/pages/list/components/list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_68_1()
var oPN=_mz(z,'view',['class',0,'hidden',1],[],e,s,gg)
var cQN=_mz(z,'t-tips',['backgroundColor',2,'color',1,'content',2],[],e,s,gg)
_(oPN,cQN)
var oRN=_v()
_(oPN,oRN)
var lSN=function(tUN,aTN,eVN,gg){
var oXN=_mz(z,'view',['bindtap',9,'class',1,'data-index',2],[],tUN,aTN,gg)
var oZN=_n('view')
_rz(z,oZN,'class',12,tUN,aTN,gg)
var f1N=_mz(z,'image',['class',13,'src',1],[],tUN,aTN,gg)
_(oZN,f1N)
var c2N=_n('view')
_rz(z,c2N,'class',15,tUN,aTN,gg)
var h3N=_v()
_(c2N,h3N)
if(_oz(z,16,tUN,aTN,gg)){h3N.wxVkey=1
}
var o4N=_v()
_(c2N,o4N)
if(_oz(z,17,tUN,aTN,gg)){o4N.wxVkey=1
}
h3N.wxXCkey=1
o4N.wxXCkey=1
_(oZN,c2N)
_(oXN,oZN)
var xYN=_v()
_(oXN,xYN)
if(_oz(z,18,tUN,aTN,gg)){xYN.wxVkey=1
var c5N=_v()
_(xYN,c5N)
var o6N=function(a8N,l7N,t9N,gg){
var bAO=_v()
_(t9N,bAO)
if(_oz(z,23,a8N,l7N,gg)){bAO.wxVkey=1
var oBO=_n('text')
var xCO=_v()
_(oBO,xCO)
if(_oz(z,24,a8N,l7N,gg)){xCO.wxVkey=1
}
var oDO=_v()
_(oBO,oDO)
if(_oz(z,25,a8N,l7N,gg)){oDO.wxVkey=1
}
var fEO=_v()
_(oBO,fEO)
if(_oz(z,26,a8N,l7N,gg)){fEO.wxVkey=1
}
var cFO=_v()
_(oBO,cFO)
if(_oz(z,27,a8N,l7N,gg)){cFO.wxVkey=1
}
var hGO=_v()
_(oBO,hGO)
if(_oz(z,28,a8N,l7N,gg)){hGO.wxVkey=1
}
xCO.wxXCkey=1
oDO.wxXCkey=1
fEO.wxXCkey=1
cFO.wxXCkey=1
hGO.wxXCkey=1
_(bAO,oBO)
}
bAO.wxXCkey=1
return t9N
}
c5N.wxXCkey=2
_2z(z,21,o6N,tUN,aTN,gg,c5N,'seat','sidx','unique')
}
else if(_oz(z,29,tUN,aTN,gg)){xYN.wxVkey=2
var oHO=_v()
_(xYN,oHO)
if(_oz(z,30,tUN,aTN,gg)){oHO.wxVkey=1
}
oHO.wxXCkey=1
}
xYN.wxXCkey=1
_(eVN,oXN)
return eVN
}
oRN.wxXCkey=4
_2z(z,7,lSN,e,s,gg,oRN,'traincode','idx','unique')
_(r,oPN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_68";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_68();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/list/components/list/index.wxml'] = [$gwx97_XC_68, './train/pages/list/components/list/index.wxml'];else __wxAppCode__['train/pages/list/components/list/index.wxml'] = $gwx97_XC_68( './train/pages/list/components/list/index.wxml' );
	;__wxRoute = "train/pages/list/components/list/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/list/components/list/index.js";define("train/pages/list/components/list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{traincodes:{type:Array,value:[]},screen:{type:Object,value:{}},isLoaded:{type:Boolean,value:!0},qiangpiaoStatus:{type:Boolean,value:!1},tipsInfo:{type:Object,value:{}},yupiaoThreshold:{type:Number,value:20}},data:{},methods:{clickTrainCodeHandler:function(e){this.triggerEvent("clickTrainCodeHandler",e.currentTarget.dataset)}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/list/components/list/index.js'});require("train/pages/list/components/list/index.js");