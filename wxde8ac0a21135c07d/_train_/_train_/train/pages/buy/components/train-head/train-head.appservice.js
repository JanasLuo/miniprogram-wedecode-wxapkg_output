$gwx97_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_29 || [];
function gz$gwx97_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!=='],[[6],[[7],[3,'trainInfo']],[3,'day_diff']],[1,'0']])
Z([3,'closeTimeTable'])
Z([[7],[3,'timeTable']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_29=true;
var x=['./train/pages/buy/components/train-head/train-head.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_29_1()
var eRD=_n('view')
var bSD=_v()
_(eRD,bSD)
if(_oz(z,0,e,s,gg)){bSD.wxVkey=1
}
var oTD=_mz(z,'time-table',['bindcloseTimeTable',1,'timeTable',1],[],e,s,gg)
_(eRD,oTD)
bSD.wxXCkey=1
_(r,eRD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/buy/components/train-head/train-head.wxml'] = [$gwx97_XC_29, './train/pages/buy/components/train-head/train-head.wxml'];else __wxAppCode__['train/pages/buy/components/train-head/train-head.wxml'] = $gwx97_XC_29( './train/pages/buy/components/train-head/train-head.wxml' );
	;__wxRoute = "train/pages/buy/components/train-head/train-head";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/buy/components/train-head/train-head.js";define("train/pages/buy/components/train-head/train-head.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../common/request");Component({behaviors:[],properties:{trainInfo:{type:Object,value:{}}},data:{timeTable:{isShow:!1,timeTable:[],train_code:""}},methods:{showTimeTable:function(){var e=this,a=this.data.timeTable;if(a.timeTable.length>0)return a.isShow=!a.isShow,void this.setData({timeTable:a});var i=this.data.trainInfo,o={train_code:i.train_code,start_date:i.start_date,from_station_telecode:i.from_station_telecode,from_station_name:i.from_station_name,to_station_telecode:i.to_station_telecode,to_station_name:i.to_station_name,full_train_code:""};t.trainNetWork.get("/train/timetable",o).then((function(t){var a=t.stations||[],n=!0;a.forEach((function(t){t.isOutStation=n,t.station_name===o.from_station_name?(t.isOutStation=!1,t.isFromOrTo=!0,n=!1):t.station_name===o.to_station_name&&(t.isOutStation=!1,t.isFromOrTo=!0,n=!0)})),e.setData({timeTable:{isShow:!0,timeTable:a,train_code:i.train_code}})}))},closeTimeTable:function(){var t=this.data.timeTable;t.isShow=!t.isShow,this.setData({timeTable:t})}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/buy/components/train-head/train-head.js'});require("train/pages/buy/components/train-head/train-head.js");