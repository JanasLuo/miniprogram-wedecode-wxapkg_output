$gwx61_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_8 || [];
function gz$gwx61_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'clearToast'])
Z([a,[3,'bitc-toast '],[[2,'?:'],[[2,'!'],[[7],[3,'message']]],[1,'bitc-toast--notitle'],[1,'']]])
Z([3,'bitc-toast-wrap'])
Z([[7],[3,'customStyleStr']])
Z([[2,'||'],[[7],[3,'icon']],[[7],[3,'image']]])
Z([[7],[3,'image']])
Z([3,'bitc-toast__icon bitc-toast__icon-image'])
Z([a,[3,'background-image: url('],z[6],[3,');']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'image']]],[[2,'==='],[[7],[3,'icon']],[1,'loading']]])
Z([3,'bitc-toast__icon bitc-toast__icon-loading'])
Z([3,'bitc-loading'])
Z([[7],[3,'message']])
Z([3,'bitc-toast__message'])
Z([a,[[7],[3,'message']]])
Z([[2,'&&'],[[7],[3,'show']],[[7],[3,'forbidClick']]])
Z([3,'bitc-toast__mask'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_8=true;
var x=['./maicai/bitc/toast/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_8_1()
var fID=_v()
_(r,fID)
if(_oz(z,0,e,s,gg)){fID.wxVkey=1
var hKD=_mz(z,'view',['bindtap',1,'class',1,'id',2,'style',3],[],e,s,gg)
var oLD=_v()
_(hKD,oLD)
if(_oz(z,5,e,s,gg)){oLD.wxVkey=1
var oND=_v()
_(oLD,oND)
if(_oz(z,6,e,s,gg)){oND.wxVkey=1
var aPD=_mz(z,'view',['class',7,'style',1],[],e,s,gg)
_(oND,aPD)
}
var lOD=_v()
_(oLD,lOD)
if(_oz(z,9,e,s,gg)){lOD.wxVkey=1
var tQD=_n('view')
_rz(z,tQD,'class',10,e,s,gg)
var eRD=_n('view')
_rz(z,eRD,'class',11,e,s,gg)
_(tQD,eRD)
_(lOD,tQD)
}
oND.wxXCkey=1
lOD.wxXCkey=1
}
var cMD=_v()
_(hKD,cMD)
if(_oz(z,12,e,s,gg)){cMD.wxVkey=1
var bSD=_n('view')
_rz(z,bSD,'class',13,e,s,gg)
var oTD=_oz(z,14,e,s,gg)
_(bSD,oTD)
_(cMD,bSD)
}
oLD.wxXCkey=1
cMD.wxXCkey=1
_(fID,hKD)
}
var cJD=_v()
_(r,cJD)
if(_oz(z,15,e,s,gg)){cJD.wxVkey=1
var xUD=_n('view')
_rz(z,xUD,'class',16,e,s,gg)
_(cJD,xUD)
}
fID.wxXCkey=1
cJD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai/bitc/toast/index.wxml'] = [$gwx61_XC_8, './maicai/bitc/toast/index.wxml'];else __wxAppCode__['maicai/bitc/toast/index.wxml'] = $gwx61_XC_8( './maicai/bitc/toast/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['maicai/bitc/toast/index.wxss'] = setCssToHead([".",[1],"bitc-toast{align-items:center;background:rgba(0,0,0,.8);border-radius:",[0,20],";box-sizing:border-box;color:#fff;display:flex;font-family:PingFangSC-Medium;font-size:",[0,32],";justify-content:center;left:50%;line-height:",[0,45],";margin:0 auto;padding:",[0,20]," ",[0,27],";position:fixed;text-align:center;top:42%;transform:translate3d(-50%,-100%,0);z-index:9999}\n.",[1],"bitc-toast--notitle{padding:",[0,40],"}\n.",[1],"bitc-toast__icon{display:block;font-size:",[0,38],";height:",[0,80],";line-height:",[0,80],";margin:0 auto;padding:",[0,24]," ",[0,30],";text-align:center;width:",[0,80],"}\n.",[1],"bitc-toast__icon-loading{line-height:0}\n.",[1],"bitc-toast__message{font-family:PingFangSC-Regular;max-width:",[0,373],";white-space:pre-wrap}\n.",[1],"bitc-loading{animation:weuiLoading 1s steps(12) infinite;background:transparent url(data:image/svg+xml;base64,PHN2ZyBjbGFzcz0iciIgd2lkdGg9IjEyMCIgaGVpZ2h0PSIxMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgdmlld0JveD0iMCAwIDEwMCAxMDAiPjxwYXRoIGZpbGw9Im5vbmUiIGNsYXNzPSJiayIgZD0iTTAgMGgxMDB2MTAwSDB6Ii8+PHJlY3QgeD0iNDYuNSIgeT0iNDAiIHdpZHRoPSI3IiBoZWlnaHQ9IjIwIiByeD0iNSIgcnk9IjUiIGZpbGw9IiNFOUU5RTkiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAgLTMwKSIvPjxyZWN0IHg9IjQ2LjUiIHk9IjQwIiB3aWR0aD0iNyIgaGVpZ2h0PSIyMCIgcng9IjUiIHJ5PSI1IiBmaWxsPSIjOTg5Njk3IiB0cmFuc2Zvcm09InJvdGF0ZSgzMCAxMDUuOTggNjUpIj5yZXBlYXRDb3VudD0mYXBvcztpbmRlZmluaXRlJmFwb3M7LyZndDs8L3JlY3Q+PHJlY3QgeD0iNDYuNSIgeT0iNDAiIHdpZHRoPSI3IiBoZWlnaHQ9IjIwIiByeD0iNSIgcnk9IjUiIGZpbGw9IiM5Qjk5OUEiIHRyYW5zZm9ybT0icm90YXRlKDYwIDc1Ljk4IDY1KSI+cmVwZWF0Q291bnQ9JmFwb3M7aW5kZWZpbml0ZSZhcG9zOy8mZ3Q7PC9yZWN0PjxyZWN0IHg9IjQ2LjUiIHk9IjQwIiB3aWR0aD0iNyIgaGVpZ2h0PSIyMCIgcng9IjUiIHJ5PSI1IiBmaWxsPSIjQTNBMUEyIiB0cmFuc2Zvcm09InJvdGF0ZSg5MCA2NSA2NSkiLz48cmVjdCB4PSI0Ni41IiB5PSI0MCIgd2lkdGg9IjciIGhlaWdodD0iMjAiIHJ4PSI1IiByeT0iNSIgZmlsbD0iI0FCQTlBQSIgdHJhbnNmb3JtPSJyb3RhdGUoMTIwIDU4LjY2IDY1KSIvPjxyZWN0IHg9IjQ2LjUiIHk9IjQwIiB3aWR0aD0iNyIgaGVpZ2h0PSIyMCIgcng9IjUiIHJ5PSI1IiBmaWxsPSIjQjJCMkIyIiB0cmFuc2Zvcm09InJvdGF0ZSgxNTAgNTQuMDIgNjUpIi8+PHJlY3QgeD0iNDYuNSIgeT0iNDAiIHdpZHRoPSI3IiBoZWlnaHQ9IjIwIiByeD0iNSIgcnk9IjUiIGZpbGw9IiNCQUI4QjkiIHRyYW5zZm9ybT0icm90YXRlKDE4MCA1MCA2NSkiLz48cmVjdCB4PSI0Ni41IiB5PSI0MCIgd2lkdGg9IjciIGhlaWdodD0iMjAiIHJ4PSI1IiByeT0iNSIgZmlsbD0iI0MyQzBDMSIgdHJhbnNmb3JtPSJyb3RhdGUoLTE1MCA0NS45OCA2NSkiLz48cmVjdCB4PSI0Ni41IiB5PSI0MCIgd2lkdGg9IjciIGhlaWdodD0iMjAiIHJ4PSI1IiByeT0iNSIgZmlsbD0iI0NCQ0JDQiIgdHJhbnNmb3JtPSJyb3RhdGUoLTEyMCA0MS4zNCA2NSkiLz48cmVjdCB4PSI0Ni41IiB5PSI0MCIgd2lkdGg9IjciIGhlaWdodD0iMjAiIHJ4PSI1IiByeT0iNSIgZmlsbD0iI0QyRDJEMiIgdHJhbnNmb3JtPSJyb3RhdGUoLTkwIDM1IDY1KSIvPjxyZWN0IHg9IjQ2LjUiIHk9IjQwIiB3aWR0aD0iNyIgaGVpZ2h0PSIyMCIgcng9IjUiIHJ5PSI1IiBmaWxsPSIjREFEQURBIiB0cmFuc2Zvcm09InJvdGF0ZSgtNjAgMjQuMDIgNjUpIi8+PHJlY3QgeD0iNDYuNSIgeT0iNDAiIHdpZHRoPSI3IiBoZWlnaHQ9IjIwIiByeD0iNSIgcnk9IjUiIGZpbGw9IiNFMkUyRTIiIHRyYW5zZm9ybT0icm90YXRlKC0zMCAtNS45OCA2NSkiLz48L3N2Zz4\x3d) no-repeat;background-size:100%;display:inline-block;height:",[0,40],";vertical-align:middle;width:",[0,40],"}\n.",[1],"bitc-toast__icon-loading .",[1],"bitc-loading{height:",[0,80],";width:",[0,80],"}\n.",[1],"bitc-toast__icon-image{background-position:50%;background-repeat:no-repeat;background-size:",[0,80],"}\n.",[1],"bitc-toast__mask{background-color:initial;bottom:0;left:0;position:fixed;right:0;top:0;z-index:9998}\n",],undefined,{path:"./maicai/bitc/toast/index.wxss"});
}