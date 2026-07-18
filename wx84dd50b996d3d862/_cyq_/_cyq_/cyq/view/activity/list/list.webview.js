$gwx8_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_13 || [];
function gz$gwx8_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wrapper'])
Z([[7],[3,'navigationHidden']])
Z([3,'活动列表'])
Z([3,'detail'])
Z([[9],[[8],'networkAwait',[[7],[3,'networkAwait']]],[[8],'networkFailed',[[7],[3,'networkFailed']]]])
Z([3,'page-loading'])
Z([[7],[3,'noneData']])
Z([[2,'!'],[[2,'!'],[[7],[3,'userinfo']]]])
Z([3,'list-wrapper'])
Z([[7],[3,'listData']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([3,'tapItem'])
Z([[6],[[7],[3,'item']],[3,'memberId']])
Z(z[10])
Z([[7],[3,'item']])
Z([[7],[3,'loadingMoreVisible']])
Z([3,'arcloading'])
Z([[2,'!'],[[7],[3,'loadingPageEnd']]])
Z([3,'https://www3.autoimg.cn/newsdfs/g30/M00/B4/F7/autohomecar__ChcCSV1Ta26ANgITAAAGPav_AFk386.gif'])
Z([3,' 正在加载中 '])
Z([[2,'&&'],[[7],[3,'loadingPageEnd']],[[2,'>'],[[6],[[7],[3,'listData']],[3,'length']],[1,8]]])
Z([3,' 已到底部，去看看其他内容 '])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_13=true;
var x=['./cyq/view/activity/list/list.wxml','/tmpl/loading/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_13_1()
var lQI=_n('view')
_rz(z,lQI,'class',0,e,s,gg)
var aRI=e_[x[0]].i
var eTI=_mz(z,'navigationBar',['navigationHidden',1,'title',1,'type',2],[],e,s,gg)
_(lQI,eTI)
_ai(aRI,x[1],e_,x[0],1,118)
var bUI=_v()
_(lQI,bUI)
var oVI=_oz(z,5,e,s,gg)
var xWI=_gd(x[0],oVI,e_,d_)
if(xWI){
var oXI=_1z(z,4,e,s,gg) || {}
var cur_globalf=gg.f
bUI.wxXCkey=3
xWI(oXI,oXI,bUI,gg)
gg.f=cur_globalf
}
else _w(oVI,x[0],1,171)
var tSI=_v()
_(lQI,tSI)
if(_oz(z,6,e,s,gg)){tSI.wxVkey=1
var fYI=_n('none-data')
_rz(z,fYI,'isLogin',7,e,s,gg)
_(tSI,fYI)
}
else{tSI.wxVkey=2
var h1I=_n('view')
_rz(z,h1I,'class',8,e,s,gg)
var o2I=_v()
_(h1I,o2I)
var c3I=function(l5I,o4I,a6I,gg){
var e8I=_mz(z,'list-item',['bindtap',11,'data-memberid',1,'id',2,'listData',3],[],l5I,o4I,gg)
_(a6I,e8I)
return a6I
}
o2I.wxXCkey=4
_2z(z,9,c3I,e,s,gg,o2I,'item','index','{{ item.id }}')
_(tSI,h1I)
var cZI=_v()
_(tSI,cZI)
if(_oz(z,15,e,s,gg)){cZI.wxVkey=1
var b9I=_n('view')
_rz(z,b9I,'class',16,e,s,gg)
var o0I=_v()
_(b9I,o0I)
if(_oz(z,17,e,s,gg)){o0I.wxVkey=1
var oBJ=_n('image')
_rz(z,oBJ,'src',18,e,s,gg)
_(o0I,oBJ)
var fCJ=_oz(z,19,e,s,gg)
_(o0I,fCJ)
}
var xAJ=_v()
_(b9I,xAJ)
if(_oz(z,20,e,s,gg)){xAJ.wxVkey=1
var cDJ=_oz(z,21,e,s,gg)
_(xAJ,cDJ)
}
o0I.wxXCkey=1
xAJ.wxXCkey=1
_(cZI,b9I)
}
cZI.wxXCkey=1
}
var hEJ=_n('van-toast')
_rz(z,hEJ,'id',22,e,s,gg)
_(lQI,hEJ)
tSI.wxXCkey=1
tSI.wxXCkey=3
tSI.wxXCkey=3
aRI.pop()
_(r,lQI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cyq/view/activity/list/list.wxml'] = [$gwx8_XC_13, './cyq/view/activity/list/list.wxml'];else __wxAppCode__['cyq/view/activity/list/list.wxml'] = $gwx8_XC_13( './cyq/view/activity/list/list.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['cyq/view/activity/list/list.wxss'] = setCssToHead([".",[1],"wrapper{background-color:#fff;min-height:100%}\n.",[1],"list-wrapper{padding:",[0,32]," ",[0,30]," ",[0,30],"}\n",],undefined,{path:"./cyq/view/activity/list/list.wxss"});
}