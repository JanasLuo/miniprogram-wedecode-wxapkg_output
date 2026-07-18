$gwx35_XC_84=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_84 || [];
function gz$gwx35_XC_84_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_84_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_84_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_84_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([3,'height: 85%;'])
Z([1,false])
Z([[7],[3,'show']])
Z([3,'ht-calendar'])
Z([3,'title-bar'])
Z([3,'name'])
Z(z[0])
Z([3,'close'])
Z([3,'text'])
Z([a,[[7],[3,'title']]])
Z([3,'week'])
Z([[7],[3,'weekList']])
Z([3,'item'])
Z([[2,'?:'],[[7],[3,'index']],[1,'normal'],[1,'theme']])
Z([a,[[7],[3,'item']]])
Z([3,'onScroll'])
Z([a,[3,'scroll-view '],[[2,'?:'],[[2,'||'],[[2,'!'],[[7],[3,'isDoubleCheck']]],[[7],[3,'checkOutDate']]],[1,''],[1,'bottom-none']]])
Z([1,true])
Z([[7],[3,'panel']])
Z([3,'month'])
Z(z[20])
Z([a,[[6],[[7],[3,'item']],[3,'month']]])
Z([3,'days'])
Z([3,'chilIndex'])
Z([3,'chilItem'])
Z([[6],[[7],[3,'item']],[3,'days']])
Z([3,'chilItem.formatDate'])
Z([3,'onClick'])
Z([3,'day'])
Z([[2,'?:'],[[2,'==='],[[2,'%'],[[7],[3,'chilIndex']],[1,7]],[1,0]],[1,'topLeft'],[[2,'?:'],[[2,'==='],[[2,'%'],[[7],[3,'chilIndex']],[1,7]],[1,6]],[1,'topRight'],[1,'top']]])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'chilItem']],[3,'timeStamp']],[[7],[3,'checkInStamp']]],[[7],[3,'startTips']],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'chilItem']],[3,'timeStamp']],[[7],[3,'checkOutStamp']]],[[7],[3,'endTips']],[1,'']]])
Z([[2,'||'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'chilItem']],[3,'timeStamp']],[[7],[3,'checkInStamp']]],[[7],[3,'startTips']]],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'chilItem']],[3,'timeStamp']],[[7],[3,'checkOutStamp']]],[[7],[3,'endTips']]]])
Z([3,'onSelect'])
Z([a,[3,'item '],[[2,'?:'],[[6],[[7],[3,'chilItem']],[3,'disable']],[1,'disable'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'chilItem']],[3,'timeStamp']],[[7],[3,'checkInStamp']]],[1,'start'],[1,'']],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'chilItem']],[3,'timeStamp']],[[7],[3,'checkInStamp']]],[[2,'!'],[[7],[3,'isDoubleCheck']]]],[1,'startend'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'chilItem']],[3,'timeStamp']],[[7],[3,'checkOutStamp']]],[1,'end'],[1,'']],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'>'],[[6],[[7],[3,'chilItem']],[3,'timeStamp']],[[7],[3,'checkInStamp']]],[[2,'<'],[[6],[[7],[3,'chilItem']],[3,'timeStamp']],[[7],[3,'checkOutStamp']]]],[1,'range'],[1,'']]])
Z([[7],[3,'chilItem']])
Z([3,'date'])
Z([a,[[6],[[7],[3,'chilItem']],[3,'text']]])
Z([[2,'==='],[[6],[[7],[3,'chilItem']],[3,'timeStamp']],[[7],[3,'checkInStamp']]])
Z([3,'sub'])
Z([a,[[7],[3,'startSelectedTitle']]])
Z([[2,'==='],[[6],[[7],[3,'chilItem']],[3,'timeStamp']],[[7],[3,'checkOutStamp']]])
Z(z[39])
Z([a,[[7],[3,'endSelectedTitle']]])
Z([[2,'||'],[[2,'!'],[[7],[3,'isDoubleCheck']]],[[7],[3,'checkOutDate']]])
Z([3,'confirm'])
Z([3,'onConfirm'])
Z(z[9])
Z([3,'完成'])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_84_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_84_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_84=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_84=true;
var x=['./hotel/htc/components/ht-calendar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_84_1()
var aT8B=_mz(z,'ht-modal-popup',['bind:CLOSE',0,'customStyle',1,'needTemplate',1,'show',2],[],e,s,gg)
var tU8B=_n('view')
_rz(z,tU8B,'class',4,e,s,gg)
var bW8B=_n('view')
_rz(z,bW8B,'class',5,e,s,gg)
var oX8B=_n('view')
_rz(z,oX8B,'class',6,e,s,gg)
var xY8B=_mz(z,'ht-icon',['bind:TAP',7,'type',1],[],e,s,gg)
_(oX8B,xY8B)
var oZ8B=_n('text')
_rz(z,oZ8B,'class',9,e,s,gg)
var f18B=_oz(z,10,e,s,gg)
_(oZ8B,f18B)
_(oX8B,oZ8B)
_(bW8B,oX8B)
var c28B=_n('view')
_rz(z,c28B,'class',11,e,s,gg)
var h38B=_v()
_(c28B,h38B)
var o48B=function(o68B,c58B,l78B,gg){
var t98B=_n('text')
_rz(z,t98B,'class',14,o68B,c58B,gg)
var e08B=_oz(z,15,o68B,c58B,gg)
_(t98B,e08B)
_(l78B,t98B)
return l78B
}
h38B.wxXCkey=2
_2z(z,12,o48B,e,s,gg,h38B,'item','index','item')
_(bW8B,c28B)
_(tU8B,bW8B)
var bA9B=_mz(z,'scroll-view',['bindscroll',16,'class',1,'scrollY',2],[],e,s,gg)
var oB9B=_v()
_(bA9B,oB9B)
var xC9B=function(fE9B,oD9B,cF9B,gg){
var oH9B=_n('view')
var cI9B=_n('view')
_rz(z,cI9B,'class',21,fE9B,oD9B,gg)
var oJ9B=_oz(z,22,fE9B,oD9B,gg)
_(cI9B,oJ9B)
_(oH9B,cI9B)
var lK9B=_n('view')
_rz(z,lK9B,'class',23,fE9B,oD9B,gg)
var aL9B=_v()
_(lK9B,aL9B)
var tM9B=function(bO9B,eN9B,oP9B,gg){
var oR9B=_mz(z,'ht-tooltip',['bindtap',28,'class',1,'placement',2,'title',3,'visible',4],[],bO9B,eN9B,gg)
var fS9B=_mz(z,'view',['catchtap',33,'class',1,'data-value',2],[],bO9B,eN9B,gg)
var oV9B=_n('text')
_rz(z,oV9B,'class',36,bO9B,eN9B,gg)
var cW9B=_oz(z,37,bO9B,eN9B,gg)
_(oV9B,cW9B)
_(fS9B,oV9B)
var cT9B=_v()
_(fS9B,cT9B)
if(_oz(z,38,bO9B,eN9B,gg)){cT9B.wxVkey=1
var oX9B=_n('text')
_rz(z,oX9B,'class',39,bO9B,eN9B,gg)
var lY9B=_oz(z,40,bO9B,eN9B,gg)
_(oX9B,lY9B)
_(cT9B,oX9B)
}
var hU9B=_v()
_(fS9B,hU9B)
if(_oz(z,41,bO9B,eN9B,gg)){hU9B.wxVkey=1
var aZ9B=_n('text')
_rz(z,aZ9B,'class',42,bO9B,eN9B,gg)
var t19B=_oz(z,43,bO9B,eN9B,gg)
_(aZ9B,t19B)
_(hU9B,aZ9B)
}
cT9B.wxXCkey=1
hU9B.wxXCkey=1
_(oR9B,fS9B)
_(oP9B,oR9B)
return oP9B
}
aL9B.wxXCkey=4
_2z(z,26,tM9B,fE9B,oD9B,gg,aL9B,'chilItem','chilIndex','chilItem.formatDate')
_(oH9B,lK9B)
_(cF9B,oH9B)
return cF9B
}
oB9B.wxXCkey=4
_2z(z,19,xC9B,e,s,gg,oB9B,'item','index','month')
_(tU8B,bA9B)
var eV8B=_v()
_(tU8B,eV8B)
if(_oz(z,44,e,s,gg)){eV8B.wxVkey=1
var e29B=_n('view')
_rz(z,e29B,'class',45,e,s,gg)
var b39B=_mz(z,'view',['bindtap',46,'class',1],[],e,s,gg)
var o49B=_oz(z,48,e,s,gg)
_(b39B,o49B)
_(e29B,b39B)
_(eV8B,e29B)
}
eV8B.wxXCkey=1
_(aT8B,tU8B)
_(r,aT8B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_84";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_84();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/htc/components/ht-calendar/index.wxml'] = [$gwx35_XC_84, './hotel/htc/components/ht-calendar/index.wxml'];else __wxAppCode__['hotel/htc/components/ht-calendar/index.wxml'] = $gwx35_XC_84( './hotel/htc/components/ht-calendar/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['hotel/htc/components/ht-calendar/index.wxss'] = setCssToHead([".",[1],"ht-calendar{color:#333;display:flex;flex-direction:column;font-size:",[0,30],";height:100%;position:relative}\n.",[1],"ht-calendar .",[1],"title-bar{position:relative;z-index:100}\n.",[1],"ht-calendar .",[1],"title-bar .",[1],"name{align-items:center;color:#333;display:flex;font-family:PingFangSC-Regular;font-size:",[0,34],";height:",[0,88],";padding:0 ",[0,32],"}\n.",[1],"ht-calendar .",[1],"title-bar .",[1],"name .",[1],"text{flex:1;text-align:center}\n.",[1],"ht-calendar .",[1],"title-bar .",[1],"week{color:#666;display:flex;font-family:PingFangSC-Regular;font-size:",[0,30],";height:",[0,60],";line-height:",[0,60],"}\n.",[1],"ht-calendar .",[1],"title-bar .",[1],"week wx-text{flex:1;text-align:center}\n.",[1],"ht-calendar .",[1],"title-bar .",[1],"week .",[1],"theme{color:#ff5452}\n.",[1],"ht-calendar .",[1],"scroll-view{box-sizing:border-box;height:100%;padding-bottom:",[0,128],";padding-top:",[0,148],";transform:translateY(",[0,-148],")}\n.",[1],"ht-calendar .",[1],"scroll-view.",[1],"bottom-none{padding-bottom:0}\n.",[1],"ht-calendar .",[1],"scroll-view .",[1],"month{background:#fff;border-bottom:",[0,1]," solid #e5e8e9;height:",[0,70],";left:0;line-height:",[0,70],";position:sticky;text-align:center;top:0;z-index:10}\n.",[1],"ht-calendar .",[1],"scroll-view .",[1],"days{border-bottom:",[0,20]," solid #f4f5f8;display:flex;flex-wrap:wrap;justify-content:start}\n.",[1],"ht-calendar .",[1],"scroll-view .",[1],"days .",[1],"day{height:",[0,100],";line-height:",[0,100],";text-align:center;width:14.28%}\n.",[1],"ht-calendar .",[1],"scroll-view .",[1],"days .",[1],"day .",[1],"item{height:100%;width:100%}\n.",[1],"ht-calendar .",[1],"scroll-view .",[1],"days .",[1],"day .",[1],"item.",[1],"disable{color:#ccc}\n.",[1],"ht-calendar .",[1],"scroll-view .",[1],"days .",[1],"day .",[1],"item.",[1],"end,.",[1],"ht-calendar .",[1],"scroll-view .",[1],"days .",[1],"day .",[1],"item.",[1],"start,.",[1],"ht-calendar .",[1],"scroll-view .",[1],"days .",[1],"day .",[1],"item.",[1],"startend{background:#ff5452;color:#fff}\n.",[1],"ht-calendar .",[1],"scroll-view .",[1],"days .",[1],"day .",[1],"item.",[1],"start{border-bottom-left-radius:",[0,8],";border-top-left-radius:",[0,8],"}\n.",[1],"ht-calendar .",[1],"scroll-view .",[1],"days .",[1],"day .",[1],"item.",[1],"startend{border-radius:",[0,4],"}\n.",[1],"ht-calendar .",[1],"scroll-view .",[1],"days .",[1],"day .",[1],"item.",[1],"end{border-bottom-right-radius:",[0,8],";border-top-right-radius:",[0,8],"}\n.",[1],"ht-calendar .",[1],"scroll-view .",[1],"days .",[1],"day .",[1],"item.",[1],"range{background:#feeded}\n.",[1],"ht-calendar .",[1],"scroll-view .",[1],"days .",[1],"day .",[1],"item .",[1],"date{height:100%;left:0;position:absolute;top:0;width:100%}\n.",[1],"ht-calendar .",[1],"scroll-view .",[1],"days .",[1],"day .",[1],"item .",[1],"sub{bottom:0;font-size:",[0,20],";left:0;line-height:",[0,30],";position:absolute;text-align:center;width:100%}\n.",[1],"ht-calendar .",[1],"scroll-view .",[1],"days .",[1],"day .",[1],"item .",[1],"tips{background:rgba(0,0,0,.8);font-size:",[0,12],";height:",[0,30],";left:50%;line-height:",[0,30],";padding:0 ",[0,10],";position:absolute;top:",[0,-30],";transform:translateX(-50%);width:100%;z-index:1000}\n.",[1],"ht-calendar .",[1],"confirm{background-color:#fff;border-top:",[0,1]," solid #e5e8e9;bottom:0;box-sizing:border-box;left:0;padding:",[0,20]," ",[0,40],";position:absolute;width:100%}\n.",[1],"ht-calendar .",[1],"confirm .",[1],"text{background:#ff5452;color:#fff;font-size:",[0,34],";height:100%;line-height:",[0,88],";text-align:center;width:100%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./hotel/htc/components/ht-calendar/index.wxss:1:532)",{path:"./hotel/htc/components/ht-calendar/index.wxss"});
}