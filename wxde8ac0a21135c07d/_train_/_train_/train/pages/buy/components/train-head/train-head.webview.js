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
Z([3,'train-head'])
Z([3,'from-station'])
Z([3,'station-name'])
Z([a,[[6],[[7],[3,'trainInfo']],[3,'from_station_name']]])
Z([3,'station-date'])
Z([a,[[6],[[7],[3,'trainInfo']],[3,'start_time']]])
Z([3,'showTimeTable'])
Z([3,'traincode-info'])
Z([3,'traincode-name'])
Z([a,[[6],[[7],[3,'trainInfo']],[3,'train_code']]])
Z([3,'traincode-time-table-border'])
Z([3,'traincode-time-table'])
Z([3,'时刻表'])
Z([3,'to-station'])
Z(z[2])
Z([a,[[6],[[7],[3,'trainInfo']],[3,'to_station_name']]])
Z(z[4])
Z([a,[[6],[[7],[3,'trainInfo']],[3,'arrive_time']]])
Z([[2,'!=='],[[6],[[7],[3,'trainInfo']],[3,'day_diff']],[1,'0']])
Z([3,'diff-date'])
Z([a,[3,'+'],[[6],[[7],[3,'trainInfo']],[3,'day_diff']]])
Z([3,'closeTimeTable'])
Z([[7],[3,'timeTable']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_29=true;
var x=['./train/pages/buy/components/train-head/train-head.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_29_1()
var e8P=_n('view')
var b9P=_n('view')
_rz(z,b9P,'class',0,e,s,gg)
var o0P=_n('view')
_rz(z,o0P,'class',1,e,s,gg)
var xAQ=_n('view')
_rz(z,xAQ,'class',2,e,s,gg)
var oBQ=_oz(z,3,e,s,gg)
_(xAQ,oBQ)
_(o0P,xAQ)
var fCQ=_n('view')
_rz(z,fCQ,'class',4,e,s,gg)
var cDQ=_oz(z,5,e,s,gg)
_(fCQ,cDQ)
_(o0P,fCQ)
_(b9P,o0P)
var hEQ=_mz(z,'view',['bindtap',6,'class',1],[],e,s,gg)
var oFQ=_n('view')
_rz(z,oFQ,'class',8,e,s,gg)
var cGQ=_oz(z,9,e,s,gg)
_(oFQ,cGQ)
_(hEQ,oFQ)
var oHQ=_n('view')
var lIQ=_n('view')
_rz(z,lIQ,'class',10,e,s,gg)
_(oHQ,lIQ)
var aJQ=_n('view')
_rz(z,aJQ,'class',11,e,s,gg)
var tKQ=_oz(z,12,e,s,gg)
_(aJQ,tKQ)
_(oHQ,aJQ)
_(hEQ,oHQ)
_(b9P,hEQ)
var eLQ=_n('view')
_rz(z,eLQ,'class',13,e,s,gg)
var bMQ=_n('view')
_rz(z,bMQ,'class',14,e,s,gg)
var oNQ=_oz(z,15,e,s,gg)
_(bMQ,oNQ)
_(eLQ,bMQ)
var xOQ=_n('view')
_rz(z,xOQ,'class',16,e,s,gg)
var fQQ=_oz(z,17,e,s,gg)
_(xOQ,fQQ)
var oPQ=_v()
_(xOQ,oPQ)
if(_oz(z,18,e,s,gg)){oPQ.wxVkey=1
var cRQ=_n('text')
_rz(z,cRQ,'class',19,e,s,gg)
var hSQ=_oz(z,20,e,s,gg)
_(cRQ,hSQ)
_(oPQ,cRQ)
}
oPQ.wxXCkey=1
_(eLQ,xOQ)
_(b9P,eLQ)
_(e8P,b9P)
var oTQ=_mz(z,'time-table',['bindcloseTimeTable',21,'timeTable',1],[],e,s,gg)
_(e8P,oTQ)
_(r,e8P)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_29";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/buy/components/train-head/train-head.wxml'] = [$gwx97_XC_29, './train/pages/buy/components/train-head/train-head.wxml'];else __wxAppCode__['train/pages/buy/components/train-head/train-head.wxml'] = $gwx97_XC_29( './train/pages/buy/components/train-head/train-head.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/buy/components/train-head/train-head.wxss'] = setCssToHead([".",[1],"train-head{background:#fff;display:flex}\n.",[1],"train-head .",[1],"from-station,.",[1],"train-head .",[1],"to-station{flex:1;line-height:1;padding:",[0,6]," 0 ",[0,32],"}\n.",[1],"train-head .",[1],"from-station .",[1],"station-name,.",[1],"train-head .",[1],"to-station .",[1],"station-name{color:#353535;font-size:",[0,28],";line-height:",[0,40],"}\n.",[1],"train-head .",[1],"from-station .",[1],"station-date,.",[1],"train-head .",[1],"to-station .",[1],"station-date{color:#000;font-size:",[0,48],";line-height:",[0,66],"}\n.",[1],"train-head .",[1],"from-station{text-align:right}\n.",[1],"train-head .",[1],"diff-date{color:#888;font-size:",[0,22],"}\n.",[1],"train-head .",[1],"traincode-info{padding:0 ",[0,86],";text-align:center}\n.",[1],"train-head .",[1],"traincode-info .",[1],"traincode-name{color:#888;font-size:",[0,22],";line-height:",[0,32],";margin-top:",[0,10],"}\n.",[1],"train-head .",[1],"traincode-info .",[1],"traincode-time-table-border{background:#888;height:",[0,1],";margin:",[0,22]," auto 0;position:relative;width:",[0,208],";z-index:98}\n.",[1],"train-head .",[1],"traincode-info .",[1],"traincode-time-table{background:#fff;border:1px solid #888;border-radius:",[0,6],";color:#353535;font-size:",[0,24],";height:",[0,36],";line-height:",[0,36],";margin:0 auto;position:relative;top:",[0,-18],";width:",[0,120],";z-index:99}\n",],undefined,{path:"./train/pages/buy/components/train-head/train-head.wxss"});
}