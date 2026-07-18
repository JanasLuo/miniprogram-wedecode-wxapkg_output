var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/schedule/pages/calendar/calendar',{"navigationBarBackgroundColor":"#fff","navigationBarTextStyle":"black","navigationBarTitleText":"选择日期","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/schedule/pages/cardAdd/flight/components/addFlightTravel/addFlightTravel',{"component":true,"usingComponents":{"formid-button":"../../../../../timelineComponent/formid-button/formid-button","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"componentPlaceholder":{"formid-button":"view"}});__wxCodeSpace__.addComponentStaticConfig('pages/schedule/pages/cardAdd/flight/components/searchLoading/searchLoading',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/schedule/pages/cardAdd/flight/components/searchNoResult/searchNoResult',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/schedule/pages/cardAdd/flight/components/selectAirportNameHistory/selectAirportNameHistory',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/schedule/pages/cardAdd/flight/flight',{"navigationBarTitleText":"关注航班","navigationBarBackgroundColor":"#fff","navigationBarTextStyle":"black","usingComponents":{"searchNoResult":"./components/searchNoResult/searchNoResult","addFlightTravel":"./components/addFlightTravel/addFlightTravel","selectAirportNameHistory":"./components/selectAirportNameHistory/selectAirportNameHistory","searchLoading":"./components/searchLoading/searchLoading","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/schedule/pages/cardAdd/trainAdd/trainAdd',{"navigationBarTitleText":"关注火车","navigationBarBackgroundColor":"#ffffff","navigationBarTextStyle":"black","backgroundTextStyle":"dark","usingComponents":{"formid-button":"../../../timelineComponent/formid-button/formid-button","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"componentPlaceholder":{"formid-button":"view"}});__wxCodeSpace__.addComponentStaticConfig('pages/schedule/pages/cardDetail/train/train',{"navigationBarTitleText":"车次信息","navigationBarBackgroundColor":"#1980FE","navigationBarTextStyle":"white","backgroundTextStyle":"dark","enablePullDownRefresh":true,"usingComponents":{"train-compt":"../../components/train-compt/train-compt","detail-header-compt":"../../components/detail-header-compt/detail-header-compt","bottom-options":"../../components/detailBottomOptions/detailBottomOptions","loading-fail":"../../components/loadingFail/loadingFail","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/schedule/pages/cardShare/trainShare/trainShare',{"navigationBarTitleText":"车次信息","navigationBarBackgroundColor":"#1980FE","navigationBarTextStyle":"white","backgroundTextStyle":"dark","enablePullDownRefresh":true,"usingComponents":{"train-compt":"../../components/train-compt/train-compt","detail-card-container":"../../components/detailCardContainer/detailCardContainer","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/schedule/pages/cardShare/travelplanShare/cardItem/cardItem',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/schedule/pages/cardShare/travelplanShare/dailyMemo/dailyMemo',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/schedule/pages/cardShare/travelplanShare/trafficItem/trafficItem',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/schedule/pages/cardShare/travelplanShare/travelplanShare',{"navigationBarTitleText":"行程","navigationBarBackgroundColor":"#ffffff","navigationBarTextStyle":"black","backgroundTextStyle":"dark","enablePullDownRefresh":false,"usingComponents":{"card-item":"./cardItem/cardItem","traffic-item":"./trafficItem/trafficItem","daily-memo":"./dailyMemo/dailyMemo","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/schedule/pages/components/detail-header-compt/detail-header-compt',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/schedule/pages/components/detail-mapView-compt/detail-mapView-compt',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/schedule/pages/components/detailBottomOptions/detailBottomOptions',{"component":true,"usingComponents":{"formid-button":"../../../timelineComponent/formid-button/formid-button","Icon":"../../../timelineComponent/ICON/ICON","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"componentPlaceholder":{"formid-button":"view","Icon":"view"}});__wxCodeSpace__.addComponentStaticConfig('pages/schedule/pages/components/detailCardContainer/detailCardContainer',{"component":true,"usingComponents":{"detail-header-compt":"../detail-header-compt/detail-header-compt","bottom-options":"../detailBottomOptions/detailBottomOptions","loading-fail":"../loadingFail/loadingFail","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/schedule/pages/components/loadingFail/loadingFail',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/schedule/pages/components/train-compt/train-compt',{"component":true,"usingComponents":{"detail-header-compt":"../../components/train-compt/train-compt","detail-mapView-compt":"../../components/detail-mapView-compt/detail-mapView-compt","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/schedule/pages/components/travel-card-view/travel-card-view',{"component":true,"usingComponents":{"Icon":"../../../timelineComponent/ICON/ICON","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"componentPlaceholder":{"Icon":"view"}});__wxCodeSpace__.addComponentStaticConfig('pages/schedule/pages/shareList/shareList',{"navigationBarBackgroundColor":"#ffffff","navigationBarTextStyle":"black","backgroundTextStyle":"dark","enablePullDownRefresh":true,"backgroundColor":"#ffffff","usingComponents":{"bottom-options":"../components/detailBottomOptions/detailBottomOptions","card-item":"../../timelineComponent/cardItem/baseItem/baseItem","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"componentPlaceholder":{"card-item":"view"}});__wxCodeSpace__.addComponentStaticConfig('pages/schedule/pages/travelLineList/travelLineList',{"navigationBarTitleText":"行程","navigationBarBackgroundColor":"#FFFFFF","navigationBarTextStyle":"black","enablePullDownRefresh":true,"usingComponents":{"travel-card-view":"../components/travel-card-view/travel-card-view","Icon":"../../timelineComponent/ICON/ICON","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"componentPlaceholder":{"Icon":"view"}});__wxCodeSpace__.enableCodeChunk();__wxCodeSpace__.initializeCodeChunk("__COMMON__",["pages/schedule/pages/cardShare/travelplanShare/tool.wxs"]);__wxCodeSpace__.initializeCodeChunk("pages/schedule/pages/chunk_0",["pages/schedule/pages/calendar/calendar"]);__wxCodeSpace__.initializeCodeChunk("pages/schedule/pages/chunk_1",["pages/schedule/pages/cardAdd/flight/components/addFlightTravel/addFlightTravel","pages/schedule/pages/cardAdd/flight/components/searchLoading/searchLoading","pages/schedule/pages/cardAdd/flight/components/searchNoResult/searchNoResult","pages/schedule/pages/cardAdd/flight/components/selectAirportNameHistory/selectAirportNameHistory","pages/schedule/pages/cardAdd/flight/flight"]);__wxCodeSpace__.initializeCodeChunk("pages/schedule/pages/chunk_2",["pages/schedule/pages/cardAdd/trainAdd/trainAdd"]);__wxCodeSpace__.initializeCodeChunk("pages/schedule/pages/chunk_3",["pages/schedule/pages/cardDetail/train/train"]);__wxCodeSpace__.initializeCodeChunk("pages/schedule/pages/chunk_4",["pages/schedule/pages/cardShare/trainShare/trainShare","pages/schedule/pages/components/detailCardContainer/detailCardContainer"]);__wxCodeSpace__.initializeCodeChunk("pages/schedule/pages/chunk_5",["pages/schedule/pages/cardShare/travelplanShare/cardItem/cardItem","pages/schedule/pages/cardShare/travelplanShare/dailyMemo/dailyMemo","pages/schedule/pages/cardShare/travelplanShare/trafficItem/trafficItem","pages/schedule/pages/cardShare/travelplanShare/travelplanShare"]);__wxCodeSpace__.initializeCodeChunk("pages/schedule/pages/chunk_6",["pages/schedule/pages/components/detail-header-compt/detail-header-compt","pages/schedule/pages/components/detail-mapView-compt/detail-mapView-compt","pages/schedule/pages/components/loadingFail/loadingFail","pages/schedule/pages/components/train-compt/train-compt"]);__wxCodeSpace__.initializeCodeChunk("pages/schedule/pages/chunk_7",["pages/schedule/pages/components/detailBottomOptions/detailBottomOptions"]);__wxCodeSpace__.initializeCodeChunk("pages/schedule/pages/chunk_8",["pages/schedule/pages/components/travel-card-view/travel-card-view","pages/schedule/pages/travelLineList/travelLineList"]);__wxCodeSpace__.initializeCodeChunk("pages/schedule/pages/chunk_9",["pages/schedule/pages/shareList/shareList"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx39 || [];
__WXML_GLOBAL__.ops_set.$gwx39=z;
__WXML_GLOBAL__.ops_init.$gwx39=true;
var nv_require=function(){var nnm={"m_./pages/schedule/pages/cardShare/travelplanShare/cardItem/cardItem.wxml:priceTool":np_0,"m_./pages/schedule/pages/components/travel-card-view/travel-card-view.wxml:util":np_2,"p_./pages/schedule/pages/cardShare/travelplanShare/tool.wxs":np_1,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/schedule/pages/cardShare/travelplanShare/cardItem/cardItem.wxml']={};
f_['./pages/schedule/pages/cardShare/travelplanShare/cardItem/cardItem.wxml']['tool'] =f_['./pages/schedule/pages/cardShare/travelplanShare/tool.wxs'] || nv_require("p_./pages/schedule/pages/cardShare/travelplanShare/tool.wxs");
f_['./pages/schedule/pages/cardShare/travelplanShare/cardItem/cardItem.wxml']['tool']();
f_['./pages/schedule/pages/cardShare/travelplanShare/cardItem/cardItem.wxml']['priceTool'] =nv_require("m_./pages/schedule/pages/cardShare/travelplanShare/cardItem/cardItem.wxml:priceTool");
function np_0(){var nv_module={nv_exports:{}};function nv_priceTemplate(nv_item){if (!nv_item.nv_price)return('');;if (nv_item.nv_poiType === 1){if (nv_item.nv_price === 0)return('priceFree');;return('pricePoi')} else {return('priceFood')}};nv_module.nv_exports = ({nv_priceTemplate:nv_priceTemplate,});return nv_module.nv_exports;}

f_['./pages/schedule/pages/cardShare/travelplanShare/tool.wxs'] = nv_require("p_./pages/schedule/pages/cardShare/travelplanShare/tool.wxs");
function np_1(){var nv_module={nv_exports:{}};var nv_poiTypeIconCfg = ({nv_t_1:"../../images/shareTravelLine/line_poi_icon.png",nv_t_2:"../../images/shareTravelLine/line_food_icon.png",nv_t_4:"../../images/shareTravelLine/line_shopping_icon.png",nv_t_5:"../../images/shareTravelLine/line_flight_icon.png",nv_t_6:"../../images/shareTravelLine/line_train_icon.png",nv_t_7:"../../images/shareTravelLine/line_ship_icon.png",nv_t_8:"../../images/shareTravelLine/line_bus_icon.png",nv_traffic_1:"../../images/shareTravelLine/line_flight_icon.png",nv_traffic_2:"../../images/shareTravelLine/line_train_icon.png",nv_traffic_3:"../../images/shareTravelLine/line_bus_icon.png",});var nv_hotelIcon = "../../images/shareTravelLine/line_hotel_icon.png";function nv_getTypeIcon(nv_item){if (nv_item.nv_type == 2){return(nv_hotelIcon)} else if (nv_item.nv_type == 3){nv_key = 'traffic_'.nv_concat(nv_item.nv_trafficType);return(nv_poiTypeIconCfg[((nt_0=(nv_key),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))])} else {nv_key = 't_'.nv_concat(nv_item.nv_poiType);return(nv_poiTypeIconCfg[((nt_1=(nv_key),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))])}};function nv_titleTagColor(nv_item){if (nv_item.nv_type == 2){return('#fff')} else {if (nv_item.nv_poiType === 1)return('#999');};return('#0086f6')};function nv_titleTagBgColor(nv_item){if (nv_item.nv_type === 2){return('#E3CE96')} else {if (nv_item.nv_poiType === 1)return('#f4f4f4');};return('#f2f8fe')};function nv_descriptionColor(nv_item){if (nv_item.nv_poiType === 1){return('#328b6d')} else if (nv_item.nv_poiType === 2){return('#c8534b')};return('#333')};nv_module.nv_exports = ({nv_getTypeIcon:nv_getTypeIcon,nv_titleTagColor:nv_titleTagColor,nv_titleTagBgColor:nv_titleTagBgColor,nv_descriptionColor:nv_descriptionColor,});return nv_module.nv_exports;}

f_['./pages/schedule/pages/cardShare/travelplanShare/travelplanShare.wxml']={};
f_['./pages/schedule/pages/cardShare/travelplanShare/travelplanShare.wxml']['tool'] =f_['./pages/schedule/pages/cardShare/travelplanShare/tool.wxs'] || nv_require("p_./pages/schedule/pages/cardShare/travelplanShare/tool.wxs");
f_['./pages/schedule/pages/cardShare/travelplanShare/travelplanShare.wxml']['tool']();

f_['./pages/schedule/pages/components/travel-card-view/travel-card-view.wxml']={};
f_['./pages/schedule/pages/components/travel-card-view/travel-card-view.wxml']['util'] =nv_require("m_./pages/schedule/pages/components/travel-card-view/travel-card-view.wxml:util");
function np_2(){var nv_module={nv_exports:{}};var nv_recoveryAnim = (function (nv_flag){var nv_className = "";if (nv_flag == 1){nv_className = "recoveryAnim1"} else if (nv_flag == 2){nv_className = "recoveryAnim2"} else {nv_className = ""};return(nv_className)});nv_module.nv_exports = ({nv_recoveryAnim:nv_recoveryAnim,});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx39();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/schedule/pages/calendar/utils/date.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../cwx/cwx.js");function e(e){return wx.j("FxB"),t._.isString(e)&&(e=e.replace(/-/g,"/")),new Date(e)}function r(t,r){wx.j("EjW");var n=new Date;r&&(n=e(r));var i={"M+":n.getMonth()+1,"d+":n.getDate(),"h+":n.getHours(),"m+":n.getMinutes(),"s+":n.getSeconds(),"q+":Math.floor((n.getMonth()+3)/3),S:n.getMilliseconds()};for(var o in t||(t="yyyy-MM-dd hh:mm:ss"),/(y+)/.test(t)&&(t=t.replace(RegExp.$1,(n.getFullYear()+"").substr(4-RegExp.$1.length))),i)new RegExp("("+o+")").test(t)&&(t=t.replace(RegExp.$1,1==RegExp.$1.length?i[o]:("00"+i[o]).substr((""+i[o]).length)));return t}function n(t,e,r){wx.j("fl7");var n=new Date;this.serverTime=t||n,this.clientTime=e||n,this.tzone=r||0}n.create=function(t,e,r){return wx.j("4Y8"),new n(t,e,r)},n.prototype={constructor:n,setZone:function(t){return wx.j("tmi"),"number"==typeof t&&(this.tzone=t),this},getNow:function(){wx.j("niV");var t=new Date;return new Date(this.serverTime.getTime()+(t-this.clientTime)+1e3*this.tzone)},simpleToday:function(){return wx.j("xW9"),r("yyyy-M-d",this.getNow())},simpleTomorrow:function(){wx.j("ZNI");var t=this.getNow(),e=t.getDate();return t.setDate(e+1),r("yyyy-M-d",t)},today:function(){return wx.j("MSs"),r("yyyy-MM-dd",this.getNow())},tomorrow:function(){wx.j("IKV");var t=this.getNow(),e=t.getDate();return t.setDate(e+1),r("yyyy-MM-dd",t)},aftertomorrow:function(){wx.j("mmC");var t=this.getNow(),e=t.getDate();return t.setDate(e+2),r("yyyy-MM-dd",t)}},module.exports={parse:e,simpleToday:function(){return wx.j("UWh"),this.formatTime("yyyy-M-d",new Date)},simpleTomorrow:function(){wx.j("mTT");var t=new Date,e=t.getDate();return t.setDate(e+1),this.formatTime("yyyy-M-d",t)},today:function(){return wx.j("nbZ"),this.formatTime("yyyy-MM-dd",new Date)},tomorrow:function(){wx.j("O9y");var t=new Date,e=t.getDate();return t.setDate(e+1),this.formatTime("yyyy-MM-dd",t)},aftertomorrow:function(){wx.j("nvE");var t=new Date,e=t.getDate();return t.setDate(e+2),this.formatTime("yyyy-MM-dd",t)},addDay:function(t,r){wx.j("AOQ");var n=e(t).getTime(),i=new Date(n+=864e5*r);return this.formatTime("yyyy-MM-dd",i)},calDays:function(t,r){return wx.j("MHm"),(e(r).getTime()-e(t).getTime())/60/60/24/1e3},formatTime:r,dateStrToDate:function(t){wx.j("Wkd");try{return t=t.split("-").join("/")+" 00:00:00",new Date(t)}catch(t){return null}},Math:{_getExt:function(t,e){wx.j("B9Y");var r=(String(t||0).split(".")[1]||"").length,n=(String(e||0).split(".")[1]||"").length,i=Math.max(r,n);return Math.pow(10,i)},plus:function(t,e){wx.j("k94");var r=this._getExt(t,e);return((t=this.multi(t,r))+(e=this.multi(e,r)))/r},minus:function(t,e){wx.j("VHq");var r=this._getExt(t,e);return((t=this.multi(t,r))-(e=this.multi(e,r)))/r},multi:function(t,e){wx.j("VAL");var r=(String(t||0).split(".")[1]||"").length+(String(e||0).split(".")[1]||"").length;return(t=Number(String(t||0).replace(".","")))*(e=Number(String(e||0).replace(".","")))/Math.pow(10,r)},div:function(t,e){wx.j("44A");var r=this._getExt(t,e);return(t=this.multi(t,r))/(e=this.multi(e,r))}},TimeZoneDate:n};
},{isPage:false,isComponent:false,currentFile:'pages/schedule/pages/calendar/utils/date.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/schedule/pages/calendar/utils/util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var n=require("../../../../../cwx/cwx.js"),r=function(){wx.j("F6t");var n={};return["Boolean","Number","String","Function","Array","Date","RegExp","Object","Error"].forEach((function(r){wx.j("sYL"),n["[object "+r+"]"]=r.toLowerCase()})),function(r){return wx.j("OpM"),null==r?String(r):n[{}.toString.call(r)]||"unknown"}}(),t=function(n){return wx.j("uix"),"object"===r(n)&&Object.getPrototypeOf(n)==Object.prototype},e=function(n){return wx.j("IhT"),"array"===r(n)},u=function(n){for(var r in wx.j("jiM"),n)if(n.hasOwnProperty(r))return!1;return!0},i=function(n){switch(wx.j("aYu"),r(n)){case"string":return 0===n.trim().length;case"object":return u(n);case"null":case"undefined":return!0;case"array":return 0===n.length}return!1};module.exports={pluck:function(n,r){wx.j("uxy");var t=[];return n instanceof Array?(n.forEach((function(n){wx.j("KSm"),t.push(n[r])})),t):t},clone:function(n){return wx.j("WFW"),JSON.parse(JSON.stringify(n))},type:r,extend:function n(r,u,i){for(var o in wx.j("Anf"),u)u.hasOwnProperty(o)&&(i&&(t(u[o])||e(u[o]))?(t(u[o])&&!t(r[o])&&(r[o]={}),e(u[o])&&!e(r[o])&&(r[o]=[]),n(r[o],u[o],i)):void 0!==u[o]&&(r[o]=u[o]));return r},successSoaResponse:function(n){if(wx.j("DKD"),!n||!n.data)return!1;var r=function(n){return wx.j("8MX"),t(n.ResponseStatus)&&("Success"===n.ResponseStatus.Ack||0===n.ResponseStatus.Ack)};return!n.data.ResponseStatus&&t(n.data.head)?r(n.data.head):r(n.data)},isNumber:function(n){return wx.j("VU9"),"number"===r(n)},isFunction:function(n){return wx.j("ACl"),"function"===r(n)},isNumeric:function(n){wx.j("pLI");var t=r(n);return("number"===t||"string"===t)&&!isNaN(n-parseFloat(n))},isArray:e,isPlainObject:t,jsonToArray:function(n){if(wx.j("xbr"),!t(n))return[];var r=[];for(var e in n)n.hasOwnProperty(e)&&1===n[e]&&r.push(e);return r},isEmptyObject:u,isEmpty:i,keys:function(n){if(wx.j("mjF"),i(n)||!t(n))return[];var r=[];for(var e in n)n.hasOwnProperty(e)&&r.push(e);return r},isIPhoneX:function(){wx.j("Wyx");var n=!1,r=wx.getSystemInfoSync();if(r){var t=r.screenWidth,e=r.screenHeight;"ios"===r.platform&&t%375==0&&e%812==0&&(n=!0)}return n},getUnion:function(){return wx.j("Akp"),n.cwx.mkt.getUnion()||{allianceid:262684,sid:711465}}};
},{isPage:false,isComponent:false,currentFile:'pages/schedule/pages/calendar/utils/util.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/schedule/pages/cardAdd/flight/biz.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.valicateAirportIsSame=exports.processLongText=exports.isSearchConditionValid=exports.isFlightNoValid=exports.getFormatTimeForShow=exports.getFormatTimeForCalendar=exports.getFormatTimeForAddSuccss=exports.HISTORY_SELECTED_AIRPORT_KEY=void 0;var t=require("../../ctsDateUtil.js"),r=exports.isSearchConditionValid=function(t){return wx.j("xM7"),null!=t&&null!=t&&t.length>0&&" "!=t[0]&&" "!=t[t.length-1]};exports.HISTORY_SELECTED_AIRPORT_KEY="historySelectedAirport",exports.getFormatTimeForShow=function(r){return wx.j("VY9"),r&&"00010101000000"!==r?(0,t.ctsFormatFromStringDate)(r,t.CTS_DATE_FORMATE.FORMATE_01,t.CTS_DATE_FORMATE.FORMATE_06):"--"},exports.getFormatTimeForCalendar=function(r){return wx.j("mao"),r&&"00010101000000"!==r?(0,t.ctsFormatFromStringDate)(r,t.CTS_DATE_FORMATE.FORMATE_02,t.CTS_DATE_FORMATE.FORMATE_01):null},exports.getFormatTimeForAddSuccss=function(r){return wx.j("NLq"),r&&"00010101000000"!==r?(0,t.ctsFormatFromStringDate)(r,t.CTS_DATE_FORMATE.FORMATE_01,t.CTS_DATE_FORMATE.FORMATE_03):null},exports.valicateAirportIsSame=function(t,e){return wx.j("upr"),r(t)&&r(e)&&t==e},exports.isFlightNoValid=function(t){wx.j("D94");var r=new RegExp("^[0-9]*$");return r.test(t)?(wx.showToast({icon:"none",title:"请输入完整的航班号"}),!1):!!(r=new RegExp("\\b[A-Z0-9a-z]{0,7}\\b")).test(t)||(wx.showToast({icon:"none",title:"请填写正确的航班号"}),!1)},exports.processLongText=function(t){wx.j("3ph");var r=t.length;return r<=5?t:r>5&&r<=10?t.substring(0,5)+"\r\n"+t.substring(5,r):t.substring(0,5)+"\r\n"+t.substring(5,9)+"..."};
},{isPage:false,isComponent:false,currentFile:'pages/schedule/pages/cardAdd/flight/biz.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/schedule/pages/cardAdd/trainAdd/biz.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.timeDiff=exports.getTrainList=exports.getToday=exports.getStationNameList=exports.getHotCityNameList=exports.getGtTrainList=exports.getFormatTimeForDateBox=exports.getFormatTimeForAddSuccss=exports.getFormatTimeForAddService=exports.getEndDate=void 0;var t=require("../../ctsDateUtil.js"),e=(exports.getStationNameList=function(t){return wx.j("Thg"),t?t.map((function(t){return t.name})):null},exports.getHotCityNameList=function(t){return wx.j("j3L"),t?t.map((function(t){return t.name})):[]},exports.getTrainList=function(t){return wx.j("gOh"),t&&0!=t.length?t.map((function(t){return wx.j("1Zv"),{arrivalStationName:t.arrivalStationName,arrivalTime:r(t.arrivalTime),departureStationName:t.departureStationName,departureTime:r(t.departureTime),trainName:t.trainName,duration:e(t.arrivalTime,t.departureTime)}})):null},exports.getGtTrainList=function(t){return wx.j("rTJ"),t&&0!=t.length?t.filter((function(t){return t.trainName&&("G"===t.trainName.charAt(0)||"D"===t.trainName.charAt(0))})):null},exports.getToday=function(){wx.j("wqQ");var t=new Date;return t.getFullYear()+"-"+n(t.getMonth()+1)+"-"+n(t.getDate())},exports.getEndDate=function(){wx.j("ULr");var t=new Date;return t.setFullYear(t.getFullYear()+1),t.getFullYear()+"-"+n(t.getMonth()+1)+"-"+n(t.getDate())},exports.timeDiff=function(e,r){if(wx.j("qAL"),!e||14!==e.length||"00010101000000"===e)return console.log("endTimeStr error"),null;if(!r||14!==r.length||"00010101000000"===r)return console.log("beginTimeStr error"),null;var n=(0,t.ctsFormate01DateWithString)(e),a=(0,t.ctsFormate01DateWithString)(r),o=n.getTime()-a.getTime(),i=Math.floor(o/36e5),u=Math.floor(o%36e5),T=Math.floor(u/6e4);return 0==i?T+"分":0==T?i+"时":i+"时"+T+"分"}),r=(exports.getFormatTimeForDateBox=function(e){return wx.j("UT0"),e&&"00010101000000"!==e?(0,t.ctsFormatFromStringDate)(e,t.CTS_DATE_FORMATE.FORMATE_02,t.CTS_DATE_FORMATE.FORMATE_03):null},exports.getFormatTimeForAddService=function(e){return wx.j("mqY"),e&&"00010101000000"!==e?(0,t.ctsFormatFromStringDate)(e,t.CTS_DATE_FORMATE.FORMATE_02,t.CTS_DATE_FORMATE.FORMATE_01):null},exports.getFormatTimeForAddSuccss=function(e){return wx.j("xTo"),e&&"00010101000000"!==e?(0,t.ctsFormatFromStringDate)(e,t.CTS_DATE_FORMATE.FORMATE_01,t.CTS_DATE_FORMATE.FORMATE_03):null},function(e){return wx.j("cfI"),e&&"00010101000000"!==e?(0,t.ctsFormatFromStringDate)(e,t.CTS_DATE_FORMATE.FORMATE_01,t.CTS_DATE_FORMATE.FORMATE_06):"--"}),n=function(t){return wx.j("rqO"),t<10?"0"+t:t};
},{isPage:false,isComponent:false,currentFile:'pages/schedule/pages/cardAdd/trainAdd/biz.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/schedule/pages/cardDetail/train/biz.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.loadNeededCardData=void 0;var r=require("../../ctsDateUtil.js"),a=require("../../../pages/components/detail-mapView-compt/detail-mapView-compt-biz.js"),e=(exports.loadNeededCardData=function(r){if(wx.j("v6W"),!r||!r.trainCard)throw new Error("trainCardInfo error");var i={departureCityName:r.trainCard.departureCityName,departureStationName:r.trainCard.departureStationName,departureDateTime:r.trainCard.departureTime,departureTime:e(r.trainCard.departureTime),departureDate:t(r.trainCard.departureTime),arrivalCityName:r.trainCard.arrivalCityName,arrivalStationName:r.trainCard.arrivalStationName,arrivalTime:e(r.trainCard.arrivalTime),arrivalDate:t(r.trainCard.arrivalTime),trainName:r.trainCard.trainName,ticketGates:r.trainCard.ticketGates,ticketCode:r.trainCard.electronicOrderNo,passengerList:r.trainCard.passengerList,orderDetailUrl:r.trainCard.orderDetailUrl,orderStatusName:r.trainCard.orderStatusName,smartTripId:r.smartTripId,isOrder:(1==r.cardSource||10==r.cardSource||11==r.cardSource||13==r.cardSource)&&r.trainCard.orderId&&r.trainCard.orderId>0,isShowHeader:1==r.cardSource};return r.trainCard.departureLocation&&(0,a.isValidCoordinate)(r.trainCard.departureLocation.latitude,r.trainCard.departureLocation.longitude)&&r.trainCard.departureStationName&&r.trainCard.departureAddress&&(i.location={latitude:r.trainCard.departureLocation.latitude,longitude:r.trainCard.departureLocation.longitude,name:r.trainCard.departureStationName,title:r.trainCard.departureStationName,description:r.trainCard.departureAddress,address:r.trainCard.departureAddress,actionCode:"c_train_detail_map_navigate_click"}),i.isFixed=r.trainCard.isFixed,r.trainCard.grabTrainOrderInfo&&(i.grabTrainOrderInfo={isReserve:r.trainCard.grabTrainOrderInfo.isReserve,buyingStatus:r.trainCard.grabTrainOrderInfo.buyingStatus,departureDates:r.trainCard.grabTrainOrderInfo.departureDates,trainNames:r.trainCard.grabTrainOrderInfo.trainNames,hasMultipleTrains:r.trainCard.grabTrainOrderInfo.hasMultipleTrains,seats:r.trainCard.grabTrainOrderInfo.seats,hasStartedSelling:r.trainCard.grabTrainOrderInfo.hasStartedSelling,startDate:r.trainCard.grabTrainOrderInfo.startDate}),!i.isFixed&&i.grabTrainOrderInfo&&i.grabTrainOrderInfo.buyingStatus&&(i.orderStatusName=r.trainCard.orderStatusName+"/"+i.grabTrainOrderInfo.buyingStatus),i},function(a){return wx.j("d3J"),a&&"00010101000000"!==a?(0,r.ctsFormatFromStringDate)(a,r.CTS_DATE_FORMATE.FORMATE_01,r.CTS_DATE_FORMATE.FORMATE_06):"--"}),t=function(a){return wx.j("WPd"),a&&"00010101000000"!==a?(0,r.ctsFormatFromStringDate)(a,r.CTS_DATE_FORMATE.FORMATE_01,r.CTS_DATE_FORMATE.FORMATE_03):"--"};
},{isPage:false,isComponent:false,currentFile:'pages/schedule/pages/cardDetail/train/biz.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/schedule/pages/cardDetail/train/data.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.localTrainCardDetail=exports.localStopStationList=void 0;var e,t=require("../../../../../@babel/runtime/helpers/defineProperty");exports.localTrainCardDetail=(t(e={smartTripId:929475040,arrivalCityName:"南京",arrivalStationName:"南京南站",arrivalTime:"2018-08-12 16:58:00",arrivalTimeZone:"GMT+08:00",departureCityName:"济宁",departureDistrictId:658,departureLocationIsOverseasOfGS:!1,departureStationName:"曲阜东站",departureTime:"2018-08-12 14:47:00",departureTimeZone:"GMT+08:00",electronicOrderNo:"E487267859",isFixed:!0,orderDetailUrl:"ctrip://wireless/train_orderdetail?orderId=6888922893",orderId:6888922893,orderStatusName:"待付款",ticketGates:"A12",departureAddress:"曲阜东站地址",departureLocation:{latitude:31,longitude:121},passengerList:[{passengerName:"李伟",seatName:"二等座",seatNo:"02车厢12D号"},{passengerName:"王超新",seatName:"二等座",seatNo:"02车厢13D号"}],shuttleUrl:"https://m.ctrip.com/webapp/carch/chf/index?s=car_back&stntype=2&channelid=784&pttype=17&biztype=32&pttype=17&udt=&stncd=223&stnnm=åäº¬åç«è½¦ç«&cid=12&cnm=åäº¬&ctid=1&ctnm=ä¸­å½",trainName:"G1227"},"isFixed",!0),t(e,"grabTrainOrderInfo",{buyingStatus:"抢票中",departureDates:"8月29日",hasMultipleTrains:!0,hasStartedSelling:!0,isReserve:!1,seats:"一等座",startDate:"20180829160713",trainNames:"G104，G102"}),e),exports.localStopStationList=[{stationSequence:1,stationName:"沈阳北",departureTime:"07:52",arrivalTime:"--",stopTimes:0,stopType:0},{stationSequence:2,stationName:"沈阳",departureTime:"08:06",arrivalTime:"08:00",stopTimes:6,stopType:0},{stationSequence:3,stationName:"辽阳",departureTime:"08:32",arrivalTime:"08:30",stopTimes:2,stopType:0},{stationSequence:4,stationName:"鞍山西",departureTime:"08:45",arrivalTime:"08:43",stopTimes:2,stopType:0},{stationSequence:5,stationName:"海城西",departureTime:"08:59",arrivalTime:"08:57",stopTimes:2,stopType:0},{stationSequence:6,stationName:"盘锦",departureTime:"09:28",arrivalTime:"09:26",stopTimes:2,stopType:0},{stationSequence:7,stationName:"山海关",departureTime:"11:01",arrivalTime:"10:58",stopTimes:3,stopType:0},{stationSequence:8,stationName:"秦皇岛",departureTime:"11:18",arrivalTime:"11:15",stopTimes:3,stopType:0},{stationSequence:9,stationName:"滦河",departureTime:"11:45",arrivalTime:"11:43",stopTimes:2,stopType:0},{stationSequence:10,stationName:"唐山",departureTime:"12:05",arrivalTime:"12:03",stopTimes:2,stopType:0},{stationSequence:11,stationName:"天津",departureTime:"12:40",arrivalTime:"12:38",stopTimes:2,stopType:0},{stationSequence:12,stationName:"天津西",departureTime:"12:52",arrivalTime:"12:48",stopTimes:4,stopType:0},{stationSequence:13,stationName:"沧州西",departureTime:"13:25",arrivalTime:"13:23",stopTimes:2,stopType:0},{stationSequence:14,stationName:"济南西",departureTime:"14:13",arrivalTime:"14:10",stopTimes:3,stopType:0},{stationSequence:15,stationName:"曲阜东",departureTime:"14:47",arrivalTime:"14:45",stopTimes:2,stopType:1},{stationSequence:16,stationName:"滕州东",departureTime:"15:11",arrivalTime:"15:03",stopTimes:8,stopType:3},{stationSequence:17,stationName:"徐州东",departureTime:"15:39",arrivalTime:"15:37",stopTimes:2,stopType:3},{stationSequence:18,stationName:"定远",departureTime:"16:29",arrivalTime:"16:27",stopTimes:2,stopType:3},{stationSequence:19,stationName:"南京南",departureTime:"17:00",arrivalTime:"16:58",stopTimes:2,stopType:2},{stationSequence:20,stationName:"镇江南",departureTime:"17:22",arrivalTime:"17:20",stopTimes:2,stopType:0},{stationSequence:21,stationName:"丹阳北",departureTime:"17:38",arrivalTime:"17:33",stopTimes:5,stopType:0},{stationSequence:22,stationName:"常州北",departureTime:"17:55",arrivalTime:"17:49",stopTimes:6,stopType:0},{stationSequence:23,stationName:"苏州北",departureTime:"18:19",arrivalTime:"18:17",stopTimes:2,stopType:0},{stationSequence:24,stationName:"上海虹桥",departureTime:"18:56",arrivalTime:"18:44",stopTimes:12,stopType:0},{stationSequence:25,stationName:"嘉兴南",departureTime:"19:27",arrivalTime:"19:24",stopTimes:3,stopType:0},{stationSequence:26,stationName:"余杭",departureTime:"19:48",arrivalTime:"19:46",stopTimes:2,stopType:0},{stationSequence:27,stationName:"杭州东",departureTime:"20:10",arrivalTime:"19:58",stopTimes:12,stopType:0},{stationSequence:28,stationName:"诸暨",departureTime:"20:35",arrivalTime:"20:33",stopTimes:2,stopType:0},{stationSequence:29,stationName:"义乌",departureTime:"20:51",arrivalTime:"20:49",stopTimes:2,stopType:0},{stationSequence:30,stationName:"金华南",departureTime:"21:10",arrivalTime:"21:08",stopTimes:2,stopType:0},{stationSequence:31,stationName:"永康南",departureTime:"21:31",arrivalTime:"21:29",stopTimes:2,stopType:0},{stationSequence:32,stationName:"缙云西",departureTime:"21:43",arrivalTime:"21:41",stopTimes:2,stopType:0},{stationSequence:33,stationName:"丽水",departureTime:"21:58",arrivalTime:"21:56",stopTimes:2,stopType:0},{stationSequence:34,stationName:"青田",departureTime:"22:20",arrivalTime:"22:18",stopTimes:2,stopType:0},{stationSequence:35,stationName:"温州南",departureTime:"22:43",arrivalTime:"22:39",stopTimes:4,stopType:0},{stationSequence:36,stationName:"苍南",departureTime:"--",arrivalTime:"23:08",stopTimes:0,stopType:0}];
},{isPage:false,isComponent:false,currentFile:'pages/schedule/pages/cardDetail/train/data.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/schedule/pages/cardShare/trainShare/biz.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.loadNeededCardData=void 0;var r=require("../../ctsDateUtil.js"),a=require("../../../pages/components/detail-mapView-compt/detail-mapView-compt-biz.js"),t=(exports.loadNeededCardData=function(r){if(wx.j("B7Y"),!r||!r.trainCard)throw new Error("trainCardInfo error");var i={departureCityName:r.trainCard.departureCityName,departureStationName:r.trainCard.departureStationName,departureDateTime:r.trainCard.departureTime,departureTime:t(r.trainCard.departureTime),departureDate:e(r.trainCard.departureTime),arrivalCityName:r.trainCard.arrivalCityName,arrivalStationName:r.trainCard.arrivalStationName,arrivalTime:t(r.trainCard.arrivalTime),arrivalDate:e(r.trainCard.arrivalTime),trainName:r.trainCard.trainName,ticketGates:r.trainCard.ticketGates,smartTripId:r.smartTripId,isOrder:(1==r.cardSource||10==r.cardSource||11==r.cardSource||13==r.cardSource)&&r.trainCard.orderId&&r.trainCard.orderId>0,isShowHeader:!1};return r.trainCard.departureLocation&&(0,a.isValidCoordinate)(r.trainCard.departureLocation.latitude,r.trainCard.departureLocation.longitude)&&r.trainCard.departureStationName&&r.trainCard.departureAddress&&(i.location={latitude:r.trainCard.departureLocation.latitude,longitude:r.trainCard.departureLocation.longitude,name:r.trainCard.departureStationName,title:r.trainCard.departureStationName,description:r.trainCard.departureAddress,address:r.trainCard.departureAddress,actionCode:"c_train_share_map_navigate_click"}),i.isFixed=r.trainCard.isFixed,r.trainCard.grabTrainOrderInfo&&(i.grabTrainOrderInfo={isReserve:r.trainCard.grabTrainOrderInfo.isReserve,buyingStatus:r.trainCard.grabTrainOrderInfo.buyingStatus,departureDates:r.trainCard.grabTrainOrderInfo.departureDates,trainNames:r.trainCard.grabTrainOrderInfo.trainNames,hasMultipleTrains:r.trainCard.grabTrainOrderInfo.hasMultipleTrains,seats:r.trainCard.grabTrainOrderInfo.seats,hasStartedSelling:r.trainCard.grabTrainOrderInfo.hasStartedSelling,startDate:r.trainCard.grabTrainOrderInfo.startDate}),!i.isFixed&&i.grabTrainOrderInfo&&i.grabTrainOrderInfo.buyingStatus&&(i.orderStatusName=r.trainCard.orderStatusName+"/"+i.grabTrainOrderInfo.buyingStatus),i},function(a){return wx.j("Sov"),a&&"00010101000000"!==a?(0,r.ctsFormatFromStringDate)(a,r.CTS_DATE_FORMATE.FORMATE_01,r.CTS_DATE_FORMATE.FORMATE_06):"--"}),e=function(a){return wx.j("tIS"),a&&"00010101000000"!==a?(0,r.ctsFormatFromStringDate)(a,r.CTS_DATE_FORMATE.FORMATE_01,r.CTS_DATE_FORMATE.FORMATE_03):"--"};
},{isPage:false,isComponent:false,currentFile:'pages/schedule/pages/cardShare/trainShare/biz.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/schedule/pages/cardShare/trainShare/data.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.localTrainCardDetail=exports.localStopStationList=void 0;var e,t=require("../../../../../@babel/runtime/helpers/defineProperty");exports.localTrainCardDetail=(t(e={smartTripId:929475040,arrivalCityName:"南京",arrivalStationName:"南京南站",arrivalTime:"2018-08-12 16:58:00",arrivalTimeZone:"GMT+08:00",departureCityName:"济宁",departureDistrictId:658,departureLocationIsOverseasOfGS:!1,departureStationName:"曲阜东站",departureTime:"2018-08-12 14:47:00",departureTimeZone:"GMT+08:00",electronicOrderNo:"E487267859",isFixed:!0,orderDetailUrl:"ctrip://wireless/train_orderdetail?orderId=6888922893",orderId:6888922893,orderStatusName:"待付款",ticketGates:"A12",departureAddress:"曲阜东站地址",departureLocation:{latitude:31,longitude:121},passengerList:[{passengerName:"李伟",seatName:"二等座",seatNo:"02车厢12D号"},{passengerName:"王超新",seatName:"二等座",seatNo:"02车厢13D号"}],shuttleUrl:"https://m.ctrip.com/webapp/carch/chf/index?s=car_back&stntype=2&channelid=784&pttype=17&biztype=32&pttype=17&udt=&stncd=223&stnnm=åäº¬åç«è½¦ç«&cid=12&cnm=åäº¬&ctid=1&ctnm=ä¸­å½",trainName:"G1227"},"isFixed",!0),t(e,"grabTrainOrderInfo",{buyingStatus:"抢票中",departureDates:"8月29日",hasMultipleTrains:!0,hasStartedSelling:!0,isReserve:!1,seats:"一等座",startDate:"20180829160713",trainNames:"G104，G102"}),e),exports.localStopStationList=[{stationSequence:1,stationName:"沈阳北",departureTime:"07:52",arrivalTime:"--",stopTimes:0,stopType:0},{stationSequence:2,stationName:"沈阳",departureTime:"08:06",arrivalTime:"08:00",stopTimes:6,stopType:0},{stationSequence:3,stationName:"辽阳",departureTime:"08:32",arrivalTime:"08:30",stopTimes:2,stopType:0},{stationSequence:4,stationName:"鞍山西",departureTime:"08:45",arrivalTime:"08:43",stopTimes:2,stopType:0},{stationSequence:5,stationName:"海城西",departureTime:"08:59",arrivalTime:"08:57",stopTimes:2,stopType:0},{stationSequence:6,stationName:"盘锦",departureTime:"09:28",arrivalTime:"09:26",stopTimes:2,stopType:0},{stationSequence:7,stationName:"山海关",departureTime:"11:01",arrivalTime:"10:58",stopTimes:3,stopType:0},{stationSequence:8,stationName:"秦皇岛",departureTime:"11:18",arrivalTime:"11:15",stopTimes:3,stopType:0},{stationSequence:9,stationName:"滦河",departureTime:"11:45",arrivalTime:"11:43",stopTimes:2,stopType:0},{stationSequence:10,stationName:"唐山",departureTime:"12:05",arrivalTime:"12:03",stopTimes:2,stopType:0},{stationSequence:11,stationName:"天津",departureTime:"12:40",arrivalTime:"12:38",stopTimes:2,stopType:0},{stationSequence:12,stationName:"天津西",departureTime:"12:52",arrivalTime:"12:48",stopTimes:4,stopType:0},{stationSequence:13,stationName:"沧州西",departureTime:"13:25",arrivalTime:"13:23",stopTimes:2,stopType:0},{stationSequence:14,stationName:"济南西",departureTime:"14:13",arrivalTime:"14:10",stopTimes:3,stopType:0},{stationSequence:15,stationName:"曲阜东",departureTime:"14:47",arrivalTime:"14:45",stopTimes:2,stopType:1},{stationSequence:16,stationName:"滕州东",departureTime:"15:11",arrivalTime:"15:03",stopTimes:8,stopType:3},{stationSequence:17,stationName:"徐州东",departureTime:"15:39",arrivalTime:"15:37",stopTimes:2,stopType:3},{stationSequence:18,stationName:"定远",departureTime:"16:29",arrivalTime:"16:27",stopTimes:2,stopType:3},{stationSequence:19,stationName:"南京南",departureTime:"17:00",arrivalTime:"16:58",stopTimes:2,stopType:2},{stationSequence:20,stationName:"镇江南",departureTime:"17:22",arrivalTime:"17:20",stopTimes:2,stopType:0},{stationSequence:21,stationName:"丹阳北",departureTime:"17:38",arrivalTime:"17:33",stopTimes:5,stopType:0},{stationSequence:22,stationName:"常州北",departureTime:"17:55",arrivalTime:"17:49",stopTimes:6,stopType:0},{stationSequence:23,stationName:"苏州北",departureTime:"18:19",arrivalTime:"18:17",stopTimes:2,stopType:0},{stationSequence:24,stationName:"上海虹桥",departureTime:"18:56",arrivalTime:"18:44",stopTimes:12,stopType:0},{stationSequence:25,stationName:"嘉兴南",departureTime:"19:27",arrivalTime:"19:24",stopTimes:3,stopType:0},{stationSequence:26,stationName:"余杭",departureTime:"19:48",arrivalTime:"19:46",stopTimes:2,stopType:0},{stationSequence:27,stationName:"杭州东",departureTime:"20:10",arrivalTime:"19:58",stopTimes:12,stopType:0},{stationSequence:28,stationName:"诸暨",departureTime:"20:35",arrivalTime:"20:33",stopTimes:2,stopType:0},{stationSequence:29,stationName:"义乌",departureTime:"20:51",arrivalTime:"20:49",stopTimes:2,stopType:0},{stationSequence:30,stationName:"金华南",departureTime:"21:10",arrivalTime:"21:08",stopTimes:2,stopType:0},{stationSequence:31,stationName:"永康南",departureTime:"21:31",arrivalTime:"21:29",stopTimes:2,stopType:0},{stationSequence:32,stationName:"缙云西",departureTime:"21:43",arrivalTime:"21:41",stopTimes:2,stopType:0},{stationSequence:33,stationName:"丽水",departureTime:"21:58",arrivalTime:"21:56",stopTimes:2,stopType:0},{stationSequence:34,stationName:"青田",departureTime:"22:20",arrivalTime:"22:18",stopTimes:2,stopType:0},{stationSequence:35,stationName:"温州南",departureTime:"22:43",arrivalTime:"22:39",stopTimes:4,stopType:0},{stationSequence:36,stationName:"苍南",departureTime:"--",arrivalTime:"23:08",stopTimes:0,stopType:0}];
},{isPage:false,isComponent:false,currentFile:'pages/schedule/pages/cardShare/trainShare/data.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/schedule/pages/cardShare/travelplanShare/biz.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../@babel/runtime/helpers/Arrayincludes"),require("../../../../../@babel/runtime/helpers/Arrayincludes"),require("../../../../../@babel/runtime/helpers/Arrayincludes"),Object.defineProperty(exports,"__esModule",{value:!0}),exports.loadNeededCardData=exports.getPoiLocation=exports.getDistanceKey=exports.getAddedRequst=void 0,require("../../../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../../../@babel/runtime/helpers/objectSpread2"),e=require("../../ctsDateUtil.js"),r=(require("../../sendService"),require("../../dateUtils"));exports.getDistanceKey=function(t,e){wx.j("OJ0");var r=t.latitude,a=t.longitude,n=e.latitude,i=e.longitude;return"".concat(r,";").concat(a,";").concat(n,";").concat(i)},exports.getPoiLocation=function(t){if(wx.j("pi7"),!t||0!==t.result)throw new Error("trainCardInfo error");var e=(null==t?void 0:t.travelPlanList[0]).dailyPathInfoList;if(!e||0===e.length)return[];null==e||e.forEach((function(t){wx.j("lSv");for(var e=t.pathElementList,r=[],a=1;a<e.length;a+=1){var n=e[a],i=e[a-1].coordinate,c=n.coordinate;i&&c&&r.push({from:i,to:c})}return r}))},exports.getAddedRequst=function(t){wx.j("BwB");var e=t.title,r=t.startDate,a=t.destinationLit,n=t.dailyPathInfoList;return{requestType:1,title:e,startDate:r,cityDistrictList:null==a?void 0:a.map((function(t){return wx.j("h9S"),{cityId:t.cityId,districtId:t.districtId}})),dailyPathInfoList:null==n?void 0:n.map((function(t){wx.j("bbW");var e=t.pathId,r=t.dayNumber,a=t.memo,n=t.pathElementList;return{pathId:e,dayNumber:r,memo:a,pathElementList:null==n?void 0:n.map((function(t){return wx.j("SFL"),{type:t.type,itemId:t.itemId}}))}}))}};function a(t){return wx.j("gIj"),t&&!Number.isNaN(t)?Number(t)<1e4?"".concat(t,"条点评"):"".concat((Number(t)/1e4).toFixed(1),"w条点评"):null}function n(t){wx.j("xtp");var e=t.type,r=t.poiType,a=t.featureMap,n=t.poivalue,i="";if(2===e){var c=null==a?void 0:a.drilllevel;"1"===c?i="金钻":"2"===c&&(i="铂钻")}else 1===r&&n?i=n&&-1!==n.indexOf("A")?n:"".concat(n,"A"):5===r?i="机":6===r?i="火":6===r?i="港":7===r&&(i="汽");return i}exports.loadNeededCardData=function(e,u){wx.j("QM2");var l=e.smartRouteId,s=e.title,d=e.image,m=e.routeDays,p=e.poiNum,f=e.dailyPathInfoList,h=e.startDate,v=[];return null==f||f.forEach((function(e){wx.j("Sru");var c=e.dayNumber,u=e.memo,l=e.pathElementList,s=e.cityName,d=[],m=[],p=null==l?void 0:l.map((function(e,c){wx.j("KlH");var o=e.poiId,u=e.type,p=e.poiType,f=e.itemName,h=e.image,v=e.lightspots,g=e.introduce,y=e.recommendReason,x=e.score,w=e.commentsnum,b=e.highlightRank,N=e.tags,j=e.playSpendTime,D=e.address,I=e.zonename,L=e.distance,T=e.featureMap,S=e.ticketPrice,q=e.averageCost,C=e.destinationInfo,P=e.detailUrl,M={type:u,distance:i(e),showUpLine:l.length>1&&c>0||[4001,4002].includes(u),showDownLine:l.length>1&&c<l.length-1};if(3===u){var A=function(t){wx.j("NzO");var e,a=t.traffic,n=a.type,i=a.icon,c=a.airlineName,o=a.trafficNo,u=a.departureCityName,l=a.arrivalCityName,s=a.departureTerminal,d=a.arrivalTerminal,m=a.departureTime,p=a.arrivalTime,f=s||"";return e=1===n?"".concat(c," ").concat(o):2===n?"".concat(o," ").concat(u,"-").concat(l):"汽车票 ".concat(u,"-").concat(l),f.length>6&&(f="".concat(f.substr(0,6),"...")),{trafficType:n,icon:i,title:e,depart:f,arrival:d,timeStr:function(t){wx.j("KbK");var e=(0,r.hourMinuteForTimeStr)(m),a=(0,r.hourMinuteForTimeStr)(p),n="";m&&p&&(n=Number(p.slice(0,8))-Number(m.slice(0,8)));var i=n?"(+".concat(n,")"):"";return t?"".concat(e,"出发"):"".concat(e," - ").concat(a," ").concat(i)}(3===n)}}(e);return t(t({},M),A)}d.push(f),C&&-1===m.indexOf(C.districtName)&&m.push(C.districtName),[4001,4002].includes(u)&&!m.includes(s)&&m.push(s);var E=null;1===p?E=v:2===p?E=g||y:p>=5&&p<=8&&(E=D);var F=[];b&&b.length>0&&F.push({tag:b,color:"#ff7700",backgroundColor:"#fff8f2"}),null==N||N.forEach((function(t){wx.j("CZM"),F.push({tag:t,color:"#0086f6",backgroundColor:"#f2f8fe"})}));var k="";1===p&&j?k="游玩约".concat(j):2===p&&null!=T&&T.cuisinename&&(k=T.cuisinename);var O=Number(x);return t(t({},M),{},{poiId:o,poiType:p,titleTag:n(e),itemName:f,image:h,description:E,score:x?"".concat(O,"分"):null,commentNum:a(w),tagList:F,subInfo:k,leftBottomText:I?"".concat(I," · ").concat(L):L,price:1===p?S:q,detailUrl:P})})),f=m.join("-");v.push({dailyTitle:f?"".concat(o(h,c),"·").concat(f):"".concat(o(h,c)),memo:u,elementList:p,overList:d})})),{travelPlanId:l,title:s,image:d||"https://pages.c-ctrip.com/schedule/photo/sku_wxshare_photo.png",daysCount:m,poiNum:p,startEndDate:c(h,m),dailyList:v,jumpAppUrl:"ctrip://wireless/schedule?from=wechat&travelPlanId="+l}};var i=function(t){if(wx.j("i7N"),!t)return null;var e=t.trafficType,r=t.trafficDistance,a=t.trafficTime;if(!e)return null;var n="";if(r>0){if(0!==a){var i=Math.trunc(a/60);if(i<1)n+="".concat(a,"分钟");else{var c=a%60;n+=0!==c?"".concat(i,"时").concat(c,"分"):"".concat(i,"小时")}}var o;if(0!==r)o=r>1e3?"相距".concat(Math.round(r/100)/10,"km"):"相距".concat(Math.round(r),"m"),n+="·".concat(o);return{distanceText:n||"",type:e||0}}return{distanceText:"暂无距离，查看导航"}},c=function(t,r){if(wx.j("XCG"),!t)return"";var a=function(t){return"".concat(t.slice(0,4),".").concat(t.slice(4,6),".").concat(t.slice(6,8))},n=a(t);if(r<2)return n;var i=(0,e.ctsFormate01DateWithString)(t),c=new Date(i.setDate(i.getDate()+r-1)),o=(0,e._ctsFormat01StringWithDate)(c);return"".concat(n,"-").concat(a(o))},o=function(t,r){if(wx.j("h4O"),!t)return"第".concat(r,"天");var a=function(t){return"".concat(t.slice(4,6),"月").concat(t.slice(6,8),"日")},n=a(t);if(r<2)return n;var i=(0,e.ctsFormate01DateWithString)(t),c=new Date(i.setDate(i.getDate()+r-1));return a((0,e._ctsFormat01StringWithDate)(c))};
},{isPage:false,isComponent:false,currentFile:'pages/schedule/pages/cardShare/travelplanShare/biz.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/schedule/pages/components/detail-mapView-compt/detail-mapView-compt-biz.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.isValidLocation=exports.isValidCoordinate=exports.getBtnList=void 0;var t=require("../../../../../@babel/runtime/helpers/objectSpread2");exports.isValidLocation=function(t){return wx.j("Mvm"),t&&(t.title||t.description)},exports.isValidCoordinate=function(t,r){return wx.j("xFu"),e(t)&&e(r)&&0!=t&&0!=r&&-1!=t&&-1!=r},exports.getBtnList=function(e){if(wx.j("swv"),console.log(e),!function(t){if(wx.j("xIh"),!t)return!1;for(var e=0;e<t.length;e++){var r=t[e];if(!r||!r.icon||!r.title||!r.type||!r.content||"phone"!==r.type&&"url"!==r.type)return!1}return!0}(e))return null;var r=[];return e.map((function(e){wx.j("ljq"),r.push(t(t({},e),{},{tab:"phone"===e.type?"callPhone":"navToUrl"}))})),r};function e(t){return wx.j("tKp"),"number"==typeof t}
},{isPage:false,isComponent:false,currentFile:'pages/schedule/pages/components/detail-mapView-compt/detail-mapView-compt-biz.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/schedule/pages/constant.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.SHARE_CARD_LIST_BUTTON=void 0;exports.SHARE_CARD_LIST_BUTTON={ADD_MY_SCHEDULE:0,LOOK_MY_SCHEDULE:1,EXPIRED:2};
},{isPage:false,isComponent:false,currentFile:'pages/schedule/pages/constant.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/schedule/pages/ctsDateUtil.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.ctsFormate02DateWithString=exports.ctsFormate01DateWithString=exports.ctsFormatStringForDate=exports.ctsFormatFromStringDate=exports.ctsDateFromStr=exports._ctsFormat01StringWithDate=exports.CTS_DATE_FORMATE=void 0;var t=exports.CTS_DATE_FORMATE={FORMATE_01:"yyyyMMddHHmmss",FORMATE_02:"yyyy-MM-dd",FORMATE_03:"MM月dd日",FORMATE_04:"yyyy年MM月dd",FORMATE_06:"hh:mm"},r=(exports.ctsFormatFromStringDate=function(t,r,e){if(wx.j("iYD"),t&&r&&e){var u=n(t,r);return o(u,e)}return null},exports.ctsFormate01DateWithString=function(t){if(wx.j("xZm"),t){var r=t.replace(/(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})/,"$1/$2/$3 $4:$5:$6");return new Date(r)}return null}),e=exports.ctsFormate02DateWithString=function(t){if(wx.j("Hdi"),t){var r=t.replace(/(\d{4})(\d{2})(\d{2})/,"$1/$2/$3");return new Date(r)}return null},n=(exports.ctsDateFromStr=function(t,r){wx.j("tfL"),n(t,r)},function(n,o){if(wx.j("Zqo"),n&&n.length>0){if(o===t.FORMATE_01)return r(n);if(o===t.FORMATE_02||o===t.FORMATE_04)return e(n)}return null}),o=(exports.ctsFormatStringForDate=function(t,r){return wx.j("560"),o(t,r)},function(r,e){if(wx.j("kCQ"),r){if(e===t.FORMATE_01)return u(r);if(e===t.FORMATE_02)return i(r);if(e===t.FORMATE_03)return a(r);if(e===t.FORMATE_04)return F(r);if(e===t.FORMATE_06)return s(r)}return null}),u=exports._ctsFormat01StringWithDate=function(t){return wx.j("ejJ"),t?t.getFullYear()+""+M(t.getMonth()+1)+M(t.getDate())+"000000":null},i=function(t){return wx.j("nC7"),t?t.getFullYear()+"-"+M(t.getMonth()+1)+"-"+M(t.getDate()):null},a=function(t){return wx.j("X80"),t?t.getMonth()+1+"月"+M(t.getDate())+"日":null},F=function(t){return wx.j("ZH0"),t?t.getFullYear()+"年"+M(t.getMonth()+1)+"月"+M(t.getDate()+"日"):null},s=function(t){return wx.j("Q4t"),M(t.getHours())+":"+M(t.getMinutes())},M=function(t){return wx.j("GMF"),t<10?"0"+t:t};
},{isPage:false,isComponent:false,currentFile:'pages/schedule/pages/ctsDateUtil.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/schedule/pages/dateUtils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function r(r){return wx.j("gGq"),r&&14===r.length&&"00010101"!=r.substr(0,8)}function e(e){if(wx.j("Nz2"),r(e)){var t=parseInt(e.substr(4,2));return t<10?"0"+t:t}return null}function t(e){if(wx.j("JUM"),r(e)){var t=parseInt(e.substr(6,2));return t<10?"0"+t:t}return null}function n(r){if(wx.j("BvN"),r){var e=r.replace(/(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})/,"$1/$2/$3 $4:$5:$6");return new Date(e)}return null}function u(e){return wx.j("kj3"),r(e)?e.substr(0,4):null}module.exports={isTimeValid:r,monthForTimeStr:e,dayForTimeStr:t,hourForTimeStr:function(e){return wx.j("ZlN"),r(e)?e.substr(8,2):null},minuteForTimeStr:function(e){return wx.j("u8p"),r(e)?e.substr(10,2):null},timeStr2TimeStandard:n,fetchPhoneTimeZone:function(){wx.j("4kV");var r=(new Date).getTimezoneOffset(),e=parseInt(r/60),t="GMT-";return e<0&&(t="GMT+",e=-e),t+e+":"+Math.abs(r)%60},hourMinuteForTimeStr:function(e){return wx.j("qtm"),r(e)?e.substr(8,2)+":"+e.substr(10,2):null},daysBetweenDate:function(n,s){if(wx.j("MJK"),r(n)&&r(s)){var a=new Date(parseInt(u(n)),parseInt(e(n))-1,parseInt(t(n)));return(new Date(parseInt(u(s)),parseInt(e(s))-1,parseInt(t(s))).getTime()-a.getTime())/864e5}return""},monthForTimeStr2:function(e){return wx.j("ViN"),r(e)?parseInt(e.substr(4,2)):null},dayForTimeStr2:function(e){return wx.j("iJ3"),r(e)?parseInt(e.substr(6,2)):null},hourForTimeStr2:function(e){return wx.j("EMe"),r(e)?parseInt(e.substr(8,2)):null},isSameDate:function(r,e){return wx.j("a5L"),e=e||"",!((r=r||"").length<8||e.length<8)&&r.substr(0,8)===e.substr(0,8)},weekForTimeString:function(r){wx.j("qUe");var e=n(r),t="";if(e)switch(e.getDay()){case 0:t="星期天";break;case 1:t="星期一";break;case 2:t="星期二";break;case 3:t="星期三";break;case 4:t="星期四";break;case 5:t="星期五";break;case 6:t="星期六"}return t},formatDateForTimeStr:function(t){return wx.j("eQs"),r(t)?u(t)+"-"+e(t)+"-"+e(t):null}};
},{isPage:false,isComponent:false,currentFile:'pages/schedule/pages/dateUtils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/schedule/pages/sendService.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default;require("../../../@babel/runtime/helpers/Arrayincludes"),Object.defineProperty(exports,"__esModule",{value:!0}),exports.updateTravelPlanInfo=exports.updateTravelPlanDate=exports.trainSearch=exports.shareListSearch=exports.searchTrainStation=exports.searchFlightSegment=exports.searchAirport=exports.saveTravelPlan=exports.getTravelPlanInfo=exports.getTrainStopStationList=exports.getHotCityList=exports.getAuthInfo=exports.fetchShareCard=exports.fetchCard=exports.deleteTravelPlan=exports.calcDistance=exports.batchAddCards=exports.addTrainCard=exports.addFlightCard=exports.addCard=void 0,require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../cwx/cwx.js"),a=t(require("./dateUtils.js"));exports.shareListSearch=function(t){return wx.j("S6T"),new Promise((function(r,s){wx.j("SE0"),e.cwx.request({url:"/restapi/soa2/14912/json/SharedCardsSearch",data:{clientTimeZone:a.default.fetchPhoneTimeZone(),smartTripIds:t.smartTripIds,signatures:t.signatures,fromUid:t.fromUid},success:function(t){wx.j("Scu"),200===t.statusCode&&t.data&&t.data.ResponseStatus&&"Success"===t.data.ResponseStatus.Ack&&0===t.data.result?(r(t.data),console.log("shareList=====",t.data)):s("SharedCardsSearch接口报错")},fail:function(t){wx.j("LUa"),s(t)}})}))},exports.fetchCard=function(t){return wx.j("Pki"),new Promise((function(r,s){wx.j("b9C"),t&&t>0?e.cwx.request({url:"/restapi/soa2/14912/json/scheduleCardDetailGet",data:{head:{cver:"",extension:[{}]},smartTripId:t,requestSource:0,clientTimeZone:a.default.fetchPhoneTimeZone(),token:e.cwx.schedule.timelineToken},success:function(e){wx.j("NGF"),200===e.statusCode&&e.data&&0===e.data.result&&e.data.card?(e.data.card.smartTripId=t,r(e.data.card)):s("scheduleCardDetailGet接口报错")},fail:function(t){wx.j("Fup"),s(t)}}):s("scheduleCardDetailGet接口报错")}))},exports.fetchShareCard=function(t,r,s){return wx.j("jx0"),new Promise((function(n,i){wx.j("qkA"),t&&t>0?e.cwx.request({url:"/restapi/soa2/14912/json/sharedCardDetailGet",data:{head:{cver:""},smartTripId:t,fromUid:r,signature:s,clientTimeZone:a.default.fetchPhoneTimeZone()},success:function(e){wx.j("p0Z"),200===e.statusCode&&e.data&&0===e.data.result&&e.data.card?(e.data.card.smartTripId=t,n(e.data.card)):i("fetchShareCard接口报错")},fail:function(t){wx.j("S0s"),i(t)}}):i("fetchShareCard接口报错")}))},exports.getTravelPlanInfo=function(t,a){return wx.j("fcd"),new Promise((function(r,s){if(wx.j("L2h"),t){var n=["wxshare","wxxcx"].includes((a||"").toLocaleLowerCase())?"16419":"14912";e.cwx.request({url:"/restapi/soa2/".concat(n,"/json/AiSmartRouteDetail"),data:{source:a,smartRouteId:t},success:function(t){wx.j("u7M");var e=t.data,a=e.result,n=e.smartRouteList;0===a&&n?r(t.data):s("GetTravelPlanInfo接口报错")},fail:function(t){wx.j("mpB"),s(t)}})}else s("GetTravelPlanInfo接口报错")}))},exports.updateTravelPlanInfo=function(t){return wx.j("smC"),new Promise((function(a,r){wx.j("CZ7"),e.cwx.request({url:"/restapi/soa2/16419/json/UpdateTravelPlanInfo",data:{requestType:5,travelPlanId:t},success:function(t){wx.j("1fG");var e=t.data,s=e.result,n=e.travelPlanId;0===s?a(n):r("UpdateTravelPlanInfo接口报错")},fail:function(t){wx.j("JfL"),r(t)}})}))},exports.calcDistance=function(t){return wx.j("EM6"),new Promise((function(a,r){if(wx.j("Pn5"),t){var s=t.map((function(t,e){return{requestId:e,points:[{coordinate:t.from,pointId:0},{coordinate:t.to,pointId:0}]}}));e.cwx.request({url:"/restapi/soa2/16419/json/GetTrafficDistanceInfo",data:{requests:s},success:function(e){wx.j("8S0");var s=e.data,n=s.result,i=s.trafficInfosList;if(0===n&&i){var o=t.map((function(t,e){wx.j("3Td");var a=i.find((function(t){return t.requestId===e}));return a?a.trafficInfos[0]:0}));a(o)}else r("GetTrafficDistanceInfo接口报错")},fail:function(t){wx.j("tHU"),r(t)}})}else r("GetTrafficDistanceInfo接口报错")}))},exports.addCard=function(t){return wx.j("F08"),new Promise((function(r,s){wx.j("Bl6"),e.cwx.request({url:"/restapi/soa2/14912/json/AddSmartTrip",data:{isTokenRequired:!1,phoneTimeZone:a.default.fetchPhoneTimeZone(),source:1,importInfo:{smartTripId:t}},success:function(t){if(wx.j("fxN"),200===t.statusCode&&t.data&&0===t.data.result)r();else{var e=t.data.resultMessage;s({resultMessage:e})}},fail:function(t){wx.j("wUo"),s(t)}})}))},exports.searchFlightSegment=function(t,a,r,s){return wx.j("Bvc"),new Promise((function(n,i){wx.j("Ar6"),e.cwx.request({url:"/restapi/soa2/14912/json/FlightSegmentSearch",data:{flightNo:t,departAirportCode:a,arriveAirportCode:r,departDate:s},success:function(t){wx.j("Zyd"),200===t.statusCode&&t.data&&0===t.data.result?n(t.data.flightSegmentList):n()},fail:function(t){wx.j("0U9"),i(t)}})}))},exports.searchAirport=function(t){return wx.j("eCU"),new Promise((function(a,r){wx.j("ziV"),e.cwx.request({url:"/restapi/soa2/14912/json/SearchAirport",data:{keyWord:t},success:function(t){wx.j("Vsn"),200===t.statusCode&&t.data&&0===t.data.result?a(t.data.airportList):a()},fail:function(t){wx.j("WUW"),r(t)}})}))},exports.addFlightCard=function(t,r,s,n){return wx.j("JI8"),new Promise((function(i,o){wx.j("vpH"),e.cwx.request({url:"/restapi/soa2/14912/json/AddSmartTrip",data:{isTokenRequired:!1,phoneTimeZone:a.default.fetchPhoneTimeZone(),source:0,generalAddInfo:{addType:3,flight:{flightNo:t,departureDate:n,departureAirportCode:r,arrivalAirportCode:s}}},success:function(t){if(wx.j("DAQ"),200===t.statusCode&&t.data&&0===t.data.result)t.data.smartTripId&&t.data.smartTripId>0&&i(t.data.jsSmartTripId),0==t.data.smartTripId&&t.data.duplicateSmartTripId>0&&i(t.data.jsDuplicateSmartTripId);else{var e=t.data.resultMessage;o({resultMessage:e})}},fail:function(t){wx.j("UZV"),o(t)}})}))},exports.batchAddCards=function(t,a,r){wx.j("gLT");var s=t.split(",");return new Promise((function(t,n){wx.j("R64"),e.cwx.request({url:"/restapi/soa2/14912/json/BatchImportSmartTrip",data:{smartTripIdList:s,canShowPassengers:a,signatures:r},success:function(e){wx.j("957"),200===e.statusCode&&e.data&&0===e.data.result?t(e.data):n({resultMessage:"添加失败"})},fail:function(t){wx.j("MhR"),n(t)}})}))},exports.getTrainStopStationList=function(t,a,r,s){return wx.j("InO"),new Promise((function(n,i){wx.j("wCs"),e.cwx.request({url:"/restapi/soa2/14912/json/trainStopListSearch",data:{trainName:t||null,departureStation:a||null,arrivalStation:r||null,departureDate:s||null},success:function(t){wx.j("jqo"),200===t.statusCode&&t.data&&0===t.data.result&&t.data.trainStopList?n(t.data.trainStopList):n(null)},fail:function(t){wx.j("Qmd"),n(null)}})}))},exports.addTrainCard=function(t,r,s,n){return wx.j("GKt"),new Promise((function(i,o){wx.j("wfg"),e.cwx.request({url:"/restapi/soa2/14912/json/AddSmartTrip",data:{isTokenRequired:!1,phoneTimeZone:a.default.fetchPhoneTimeZone(),source:0,generalAddInfo:{addType:4,train:{trainNo:t,departureDate:n,departureStationName:r,arrivalStationName:s}}},success:function(t){if(wx.j("k0j"),200===t.statusCode&&t.data&&0===t.data.result)t.data.smartTripId&&t.data.smartTripId>0&&i(t.data.jsSmartTripId),0==t.data.smartTripId&&t.data.duplicateSmartTripId>0&&i(t.data.jsDuplicateSmartTripId);else{var e=t.data.resultMessage;o({resultMessage:e})}},fail:function(t){wx.j("T6p"),o(t)}})}))},exports.searchTrainStation=function(t){return wx.j("SLx"),new Promise((function(a,r){wx.j("xiK"),e.cwx.request({url:"/restapi/soa2/14912/json/SearchTrainStation",data:{keyword:t},success:function(t){wx.j("VKX"),200===t.statusCode&&t.data&&0===t.data.result?a(t.data.trainStationList):a()},fail:function(t){wx.j("5Y1"),r(t)}})}))},exports.trainSearch=function(t,a,r){return wx.j("3JG"),console.log("****Call Service: trainSearch"),new Promise((function(s,n){wx.j("vfG"),e.cwx.request({url:"/restapi/soa2/14912/json/TrainSearch",data:{departureStationName:t,arrivalStationName:a,departureDate:r},success:function(t){wx.j("mJT"),200===t.statusCode&&t.data&&0===t.data.result?s(t.data.trainList):s()},fail:function(t){wx.j("CLw"),n(t)}})}))},exports.getHotCityList=function(t){return wx.j("7Lw"),new Promise((function(a,r){wx.j("7Dh"),e.cwx.request({url:"/restapi/soa2/14912/json/GetHotCityList",data:{count:t},success:function(t){wx.j("i0x"),200===t.statusCode&&t.data&&0===t.data.result?a(t.data.cityList):a()},fail:function(t){wx.j("ZcV"),r(t)}})}))},exports.updateTravelPlanDate=function(t){wx.j("1T6"),e.cwx.request({url:"/restapi/soa2/16419/json/UpdateTravelPlanInfo",data:{requestType:3,travelPlanId:t.travelPlanId,title:t.title,startDate:t.startDate},success:function(e){wx.j("t4o"),200===e.statusCode&&e.data&&0===e.data.result?t.callback(!0,e.data):t.callback(!1)},fail:function(e){wx.j("AsU"),t.callback(!1)}})},exports.deleteTravelPlan=function(t){wx.j("Ixx"),e.cwx.request({url:"/restapi/soa2/16419/json/UpdateTravelPlanInfo",data:{requestType:4,travelPlanId:t.travelPlanId},success:function(e){wx.j("sLT"),200===e.statusCode&&e.data&&0===e.data.result?t.callback(!0,e.data):t.callback(!1)},fail:function(e){wx.j("8vI"),t.callback(!1)}})},exports.saveTravelPlan=function(t){return wx.j("Ciq"),new Promise((function(a,r){wx.j("JUS"),e.cwx.request({url:"/restapi/soa2/16419/json/UpdateTravelPlanInfo",data:t,success:function(t){wx.j("x0e"),200===t.statusCode&&t.data&&0===t.data.result?a(t.data):r()},fail:function(t){wx.j("6n3"),r()}})}))},exports.getAuthInfo=function(t){return wx.j("e0U"),new Promise((function(t,a){wx.j("VlM"),e.cwx.request({url:"/restapi/soa2/14912/SchUserAuthGet",data:{serviceVersion:0},success:function(e){wx.j("vZO"),200===e.statusCode&&e.data&&0===e.data.result?t(e.data):a("")},fail:function(t){wx.j("tJ7"),a("")}})}))};
},{isPage:false,isComponent:false,currentFile:'pages/schedule/pages/sendService.js'});$gwx39_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx39_XC_0 || [];
function gz$gwx39_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx39_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx39_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'tips']])
Z([[7],[3,'monthDates']])
Z([3,'monthID'])
Z([3,'dateItem'])
Z([[6],[[7],[3,'item']],[3,'dates']])
Z([3,'index'])
Z([3,'calendar-day'])
Z([3,'calendar-info_box'])
Z([[6],[[7],[3,'dateItem']],[3,'today']])
Z([[6],[[6],[[7],[3,'dateItem']],[3,'info']],[3,'title']])
Z([[6],[[6],[[7],[3,'dateItem']],[3,'info']],[3,'subTitle']])
Z([[6],[[7],[3,'dateItem']],[3,'workday']])
Z([[6],[[7],[3,'dateItem']],[3,'restday']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'dateItem']],[[2,'!'],[[6],[[7],[3,'dateItem']],[3,'outOfRange']]]],[[6],[[7],[3,'dateItem']],[3,'value']]])
})(__WXML_GLOBAL__.ops_cached.$gwx39_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx39_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx39_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx39_XC_0=true;
var x=['./pages/schedule/pages/calendar/calendar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx39_XC_0_1()
var oB=_n('view')
var xC=_v()
_(oB,xC)
if(_oz(z,0,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=function(tM,aL,eN,gg){
var oP=_n('view')
_rz(z,oP,'class',6,tM,aL,gg)
var cT=_n('view')
_rz(z,cT,'class',7,tM,aL,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,8,tM,aL,gg)){hU.wxVkey=1
}
var oV=_v()
_(cT,oV)
if(_oz(z,9,tM,aL,gg)){oV.wxVkey=1
}
var cW=_v()
_(cT,cW)
if(_oz(z,10,tM,aL,gg)){cW.wxVkey=1
}
hU.wxXCkey=1
oV.wxXCkey=1
cW.wxXCkey=1
_(oP,cT)
var xQ=_v()
_(oP,xQ)
if(_oz(z,11,tM,aL,gg)){xQ.wxVkey=1
}
var oR=_v()
_(oP,oR)
if(_oz(z,12,tM,aL,gg)){oR.wxVkey=1
}
var fS=_v()
_(oP,fS)
if(_oz(z,13,tM,aL,gg)){fS.wxVkey=1
}
xQ.wxXCkey=1
oR.wxXCkey=1
fS.wxXCkey=1
_(eN,oP)
return eN
}
oJ.wxXCkey=2
_2z(z,4,lK,hG,cF,gg,oJ,'dateItem','index','index')
return oH
}
oD.wxXCkey=2
_2z(z,1,fE,e,s,gg,oD,'item','index','monthID')
xC.wxXCkey=1
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx39_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx39_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/schedule/pages/calendar/calendar.wxml'] = [$gwx39_XC_0, './pages/schedule/pages/calendar/calendar.wxml'];else __wxAppCode__['pages/schedule/pages/calendar/calendar.wxml'] = $gwx39_XC_0( './pages/schedule/pages/calendar/calendar.wxml' );
	;__wxRoute = "pages/schedule/pages/calendar/calendar";__wxRouteBegin = true;__wxAppCurrentFile__="pages/schedule/pages/calendar/calendar.js";define("pages/schedule/pages/calendar/calendar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../cwx/cwx.js"),a=require("./utils/date.js"),e=require("./utils/util.js"),i={TITLE:"选择日期",YEAR_POSTFIX:"年",MONTH_NAMES:["1月","2月","3月","4月","5月","6月","7月","8月","9月","10月","11月","12月"],YEAR_MONTH_SEPERATOR:"",DAY_NAMES:["日","一","二","三","四","五","六"]},n=[["2017-12-25","圣诞节"],["2018-1-1","元旦"],["2018-2-14","情人节"],["2018-2-15","除夕"],["2018-2-16","春节"],["2018-3-2","元宵节"],["2018-4-5","清明"],["2018-5-1","劳动节"],["2018-6-1","儿童节"],["2018-6-18","端午节"],["2018-9-10","教师节"],["2018-9-24","中秋节"],["2018-10-1","国庆节"],["2018-12-25","圣诞节"]],o=["2017-12-30","2017-12-31","2018-1-1","2018-2-15","2018-2-16","2018-2-17","2018-2-18","2018-2-19","2018-2-20","2018-2-21","2018-4-5","2018-4-6","2018-4-7","2018-4-29","2018-4-30","2018-5-1","2018-6-16","2018-6-17","2018-6-18","2018-9-22","2018-9-23","2018-9-24","2018-10-1","2018-10-2","2018-10-3","2018-10-4","2018-10-5","2018-10-6","2018-10-7"],s=["2018-2-11","2018-2-24","2018-4-8","2018-4-28","2018-9-29","2018-9-30"],r=/-/g;function d(t){return wx.j("gV1"),t?new Date(t.replace(r,"/")):null}function l(t,a,e){return wx.j("SSu"),[t,a+1,e].join("-")}function u(t,a,e,i,r,d,u,h){wx.j("zc7");for(var y=new Date(t,a,1),c=function(y){wx.j("x7V");var c=!1,m=l(t,a,y);if(v&&(t<v.year&&(c=!0),t===v.year&&a<v.month&&(c=!0),t===v.year&&a===v.month&&y<v.date&&(c=!0)),r){var w=r.split("-"),g=parseInt(w[0]),S=parseInt(w[1])-1,M=parseInt(w[2]);t<g&&(c=!0),t===g&&a<S&&(c=!0),t===g&&a===S&&y<M&&(c=!0)}if(d){w=d.split("-");var A=parseInt(w[0]),x=parseInt(w[1])-1,j=parseInt(w[2]);t>A&&(c=!0),t===A&&a>x&&(c=!0),t===A&&a===x&&y>j&&(c=!0)}var E=!1;n.forEach((function(t){wx.j("U1j"),t[0]===m&&(E=t[1])}));var O=!(c||!u||!u[m])&&u[m];!c&&O.disable&&(c=O.disable),O=m===e?{title:h?"":"入住"}:m===i?{title:h?"":"离店"}:{},f.push({choose:m===e||m===i,inDay:e&&m===e,outDay:i&&m===i,stay:D(e,i,m),value:m,date:y,outOfRange:c,today:m===p,tomorrow:m===T,holiday:E,workday:s.indexOf(m)>=0,restday:o.indexOf(m)>=0,info:O})},f=[],m=y.getDay(),w=0;w<m;w++)f.push({date:null});for(var g=1;g<28;g++)c(g);for(;y.getMonth()==a;)c(g),y.setDate(++g);return f}function D(t,a,e){if(wx.j("3Pt"),!t||!a)return!1;var i=null!=t?new Date(t.replace(r,"/")):null,n=null!=a?new Date(a.replace(r,"/")):null,o=new Date(e.replace(r,"/"));return o>i&&o<n}var h=new Date,y=1900+h.getYear(),c=h.getMonth(),f=h.getDate(),p=l(y,c,f),T=a.simpleTomorrow(),v={year:y,month:c,date:f};(0,t.CPage)({checkPerformance:!0,data:{DAY_NAMES:i.DAY_NAMES,monthDates:[],year_month_seperator:i.YEAR_MONTH_SEPERATOR,HOLIDAYS:n,inDay:null,outDay:null,scrollToID:null,tips:null,timeZoneDate:null,biz:1,isSingleSelect:!0,inDayToast:null,outDayToast:null},onLoad:function(t){this.options=this.processOptions(t),this.data.timeZoneDate=t.data.timeZoneDate||a.TimeZoneDate.create(),this.data.biz=0===this.data.timeZoneDate.tzone?1:2,this.data.isSingleSelect=void 0===t.data.isSingleSelect||t.data.isSingleSelect,this.data.inDayToast=t.data.inDayToast,this.data.outDayToast=t.data.outDayToast,this.data.confirmActionCode=t.data.confirmActionCode,this.data.chooseDateActionCode=t.data.chooseDateActionCode,this.updateMonthDates(t.data,2),this.title=t.data.title},onReady:function(){this.title&&t.cwx.setNavigationBarTitle({title:this.title});var a=this;setTimeout((function(){wx.j("EUj"),a.updateMonthDates(a.options.data,5)}),1e3)},onDateTap:function(t){wx.j("iKe"),this.ubtTrace(102324,{actionCode:this.data.chooseDateActionCode,actionType:"click"});var a=t.currentTarget.dataset;this.data.isSingleSelect?this.data.inDay=a.date:this.updateInOutDay(a.date);var e=this.updateChooseDate(a.date);this.setData({inDay:this.data.inDay,outDay:this.data.outDay,monthDates:e})},confirmSelect:function(){if(wx.j("lzB"),this.data.isSingleSelect){if(!this.data.inDay)return void t.cwx.showToast({title:this.data.inDayToast||"请选择出发日期",icon:"none"});this.ubtTrace(102324,{actionCode:this.data.confirmActionCode,actionType:"click"});var e=a.parse(this.data.inDay);return this.invokeCallback({inDay:a.formatTime("yyyy-MM-dd",e)}),void this.navigateBack()}if(this.data.inDay)if(this.data.outDay){if(this.data.inDay&&this.data.outDay){this.ubtTrace(102324,{actionCode:this.data.confirmActionCode,actionType:"click"});var i=a.parse(this.data.inDay),n=a.parse(this.data.outDay);this.invokeCallback({inDay:a.formatTime("yyyy-MM-dd",i),outDay:a.formatTime("yyyy-MM-dd",n),days:a.calDays(i,n)}),this.navigateBack()}}else t.cwx.showToast({title:this.data.outDayToast||"请选择离店日期",icon:"none"});else t.cwx.showToast({title:this.data.inDayToast||"请选择入住日期",icon:"none"})},updateChooseDate:function(t){wx.j("sk5");var e,i=this.data.inDay,n=this.data.outDay,o=this.data.monthDates,s=new Date(h.getFullYear(),h.getMonth(),h.getDate());this.data.isSingleSelect||!i||n||(e=a.parse(a.addDay(i,28)));var r=this;return o.forEach((function(t){wx.j("rFA"),t.dates&&t.dates instanceof Array&&t.dates.forEach((function(t){if(wx.j("0kJ"),t&&t.value){var o=a.parse(t.value);t.inDay=i&&t.value===i,t.outDay=n&&t.value===n,t.choose=t.inDay||t.outDay,t.stay=D(i,n,t.value),t.outOfRange=e&&e<o||o<s,t.value===i?t.info={title:r.data.isSingleSelect?"":"入住"}:t.value===n?t.info={title:r.data.isSingleSelect?"":"离店"}:t.info={}}}))})),o},updateInOutDay:function(t){wx.j("od4");var a=this.data.inDay,e=this.data.outDay,i=null!=a?new Date(a.replace(r,"/")):null,n=(null!=e&&new Date(e.replace(r,"/")),new Date(t.replace(r,"/")));if(a||e)return a&&e?(this.data.inDay=t,void(this.data.outDay=null)):void(a&&n<i?this.data.inDay=t:a&&n>i&&(this.data.outDay=t));this.data.inDay=t},updateToday:function(){wx.j("2lC");var t=this.data.timeZoneDate.getNow();y=1900+t.getYear(),c=t.getMonth(),f=t.getDate(),p=l(y,c,f),t.setDate(t.getDate()+1),T=a.formatTime("yyyy-M-d",t)},updateMonthDates:function(t,a){wx.j("lbe");var e=t.inDay,n=t.outDay,o=t.beginDate,s=t.endDate,r=t.info;this.updateToday(),h=d(o)||this.data.timeZoneDate.getNow(),y=1900+h.getYear(),c=h.getMonth(),f=h.getDate(),v={year:y,month:c,date:f};for(var l=d(s)||new Date(y,c+a,f),D=l.getFullYear(),p=l.getMonth(),T=[],m=12*(D-y)+(p-(c=c))+1;m--;)T.push({monthID:"mid"+y+"-"+(c+1),monthName:y+i.YEAR_POSTFIX+i.YEAR_MONTH_SEPERATOR+i.MONTH_NAMES[c],dates:u(y,c,e,n,o,s,r,this.data.isSingleSelect)}),11===c?(y++,c=0):c++;var w=null;if(e){var g=e.split("-");w="mid"+g[0]+"-"+g[1]}var S=t.tips||"";this.setData({tips:S,biz:this.data.biz,monthDates:T,scrollToID:w})},processOptions:function(t){if(wx.j("GQv"),e.isEmpty(t.data))return t;var i=t.data,n=i.inDay,o=i.outDay;return n=a.formatTime("yyyy-M-d",a.parse(n)),o=a.formatTime("yyyy-M-d",a.parse(o)),t.data.inDay=n,t.data.outDay=o,t}});
},{isPage:true,isComponent:true,currentFile:'pages/schedule/pages/calendar/calendar.js'});require("pages/schedule/pages/calendar/calendar.js");$gwx39_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx39_XC_1 || [];
function gz$gwx39_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx39_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx39_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!='],[[7],[3,'flightNo']],[1,undefined]],[[2,'!='],[[7],[3,'flightNo']],[1,null]]],[[2,'>'],[[6],[[7],[3,'flightNo']],[3,'length']],[1,0]]],[[2,'!='],[[7],[3,'departAirportCode']],[1,undefined]]],[[2,'!='],[[7],[3,'departAirportCode']],[1,null]]],[[2,'>'],[[6],[[7],[3,'departAirportCode']],[3,'length']],[1,0]]],[[2,'!='],[[7],[3,'arriveAirportCode']],[1,undefined]]],[[2,'!='],[[7],[3,'arriveAirportCode']],[1,null]]],[[2,'>'],[[6],[[7],[3,'arriveAirportCode']],[3,'length']],[1,0]]],[[2,'!='],[[7],[3,'departDate']],[1,undefined]]],[[2,'!='],[[7],[3,'departDate']],[1,null]]],[[2,'>'],[[6],[[7],[3,'departDate']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[7],[3,'allowAdd']],[[2,'!'],[[7],[3,'isSubmitting']]]])
Z([3,'addTravel'])
Z([[7],[3,'isSubmitting']])
})(__WXML_GLOBAL__.ops_cached.$gwx39_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx39_XC_1_1
}
function gz$gwx39_XC_1_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_XC_1_2)return __WXML_GLOBAL__.ops_cached.$gwx39_XC_1_2
__WXML_GLOBAL__.ops_cached.$gwx39_XC_1_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShowLoading']])
})(__WXML_GLOBAL__.ops_cached.$gwx39_XC_1_2);return __WXML_GLOBAL__.ops_cached.$gwx39_XC_1_2
}
function gz$gwx39_XC_1_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_XC_1_3)return __WXML_GLOBAL__.ops_cached.$gwx39_XC_1_3
__WXML_GLOBAL__.ops_cached.$gwx39_XC_1_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx39_XC_1_3);return __WXML_GLOBAL__.ops_cached.$gwx39_XC_1_3
}
function gz$gwx39_XC_1_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_XC_1_4)return __WXML_GLOBAL__.ops_cached.$gwx39_XC_1_4
__WXML_GLOBAL__.ops_cached.$gwx39_XC_1_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'historyAirportList']],[[2,'!='],[[7],[3,'historyAirportList']],[1,null]]],[[2,'>'],[[6],[[7],[3,'historyAirportList']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx39_XC_1_4);return __WXML_GLOBAL__.ops_cached.$gwx39_XC_1_4
}
function gz$gwx39_XC_1_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_XC_1_5)return __WXML_GLOBAL__.ops_cached.$gwx39_XC_1_5
__WXML_GLOBAL__.ops_cached.$gwx39_XC_1_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([[2,'?:'],[[7],[3,'isSearchedByFlightNo']],[1,'search-by-flight-no'],[1,'search-by-flight-no hidden-search']])
Z([[7],[3,'isShowDeleteFlihtNoButton']])
Z([[7],[3,'isShowLoading']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'flightSegmentList']],[[2,'!='],[[7],[3,'flightSegmentList']],[1,null]]],[[2,'>='],[[6],[[7],[3,'flightSegmentList']],[3,'length']],[1,1]]])
Z([3,'segment-search-result'])
Z([[2,'>'],[[6],[[7],[3,'flightSegmentList']],[3,'length']],[1,1]])
Z([[2,'>'],[[6],[[7],[3,'flightSegmentList']],[3,'length']],[1,0]])
Z([[7],[3,'flightSegmentList']])
Z([3,''])
Z([3,'selectCityInfo'])
Z([[2,'?:'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'departCityName']],[[7],[3,'departCityName']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'arriveCityName']],[[7],[3,'arriveCityName']]]],[1,'segment segment-selected'],[1,'segment']])
Z([[6],[[7],[3,'item']],[3,'arriveAirportCode']])
Z([[6],[[7],[3,'item']],[3,'arriveCityName']])
Z([[6],[[7],[3,'item']],[3,'departAirportCode']])
Z([[6],[[7],[3,'item']],[3,'departCityName']])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'departCityName']],[[7],[3,'departCityName']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'arriveCityName']],[[7],[3,'arriveCityName']]]])
Z([[7],[3,'isShowSearchNoResult']])
Z(z[4])
Z([[7],[3,'arriveAirportCode']])
Z([[7],[3,'departAirportCode']])
Z([[7],[3,'departDate']])
Z([[7],[3,'flightNo']])
Z([[7],[3,'isSearchedByFlightNo']])
Z([[2,'?:'],[[2,'!'],[[7],[3,'isSearchedByFlightNo']]],[1,'search-by-airport-name'],[1,'search-by-airport-name hidden-search']])
Z([3,'select-airport-name'])
Z([[7],[3,'isShowDeleteDepartAirportNameButton']])
Z([[7],[3,'isShowDeleteArriveAirportNameButton']])
Z([[7],[3,'isShowHistory']])
Z([3,'selectHistoryAirport'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'isDepartAirportNameInputFocus']],[[7],[3,'departAirportList']]],[[2,'!='],[[7],[3,'departAirportList']],[1,null]]],[[2,'>'],[[6],[[7],[3,'departAirportList']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'isArriveAirportNameInputFocus']],[[7],[3,'arriveAirportList']]],[[2,'!='],[[7],[3,'arriveAirportList']],[1,null]]],[[2,'>'],[[6],[[7],[3,'arriveAirportList']],[3,'length']],[1,0]]])
Z(z[3])
Z([[2,'?:'],[[7],[3,'isFixTop']],[1,'flight-search-result shift-for-fix-top'],[1,'flight-search-result']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'flightList']],[[2,'!='],[[7],[3,'flightList']],[1,null]]],[[2,'>'],[[6],[[7],[3,'flightList']],[3,'length']],[1,0]]])
Z([[7],[3,'flightList']])
Z(z[9])
Z([3,'selectFlightNo'])
Z([[2,'?:'],[[2,'=='],[[7],[3,'flightNo']],[[6],[[7],[3,'item']],[3,'flightNo']]],[1,'flight flight-selected'],[1,'flight']])
Z([[6],[[7],[3,'item']],[3,'flightNo']])
Z([[2,'=='],[[7],[3,'flightNo']],[[6],[[7],[3,'item']],[3,'flightNo']]])
Z(z[17])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'flightList']],[[2,'!='],[[7],[3,'flightList']],[1,null]]],[[2,'>='],[[6],[[7],[3,'flightList']],[3,'length']],[1,1]]])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
})(__WXML_GLOBAL__.ops_cached.$gwx39_XC_1_5);return __WXML_GLOBAL__.ops_cached.$gwx39_XC_1_5
}
__WXML_GLOBAL__.ops_set.$gwx39_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx39_XC_1=true;
var x=['./pages/schedule/pages/cardAdd/flight/components/addFlightTravel/addFlightTravel.wxml','./pages/schedule/pages/cardAdd/flight/components/searchLoading/searchLoading.wxml','./pages/schedule/pages/cardAdd/flight/components/searchNoResult/searchNoResult.wxml','./pages/schedule/pages/cardAdd/flight/components/selectAirportNameHistory/selectAirportNameHistory.wxml','./pages/schedule/pages/cardAdd/flight/flight.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx39_XC_1_1()
var lY=_v()
_(r,lY)
if(_oz(z,0,e,s,gg)){lY.wxVkey=1
var aZ=_v()
_(lY,aZ)
if(_oz(z,1,e,s,gg)){aZ.wxVkey=1
var e2=_n('formid-button')
_rz(z,e2,'catchtap',2,e,s,gg)
_(aZ,e2)
}
var t1=_v()
_(lY,t1)
if(_oz(z,3,e,s,gg)){t1.wxVkey=1
}
aZ.wxXCkey=1
aZ.wxXCkey=3
t1.wxXCkey=1
}
lY.wxXCkey=1
lY.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx39_XC_1_2()
var o4=_v()
_(r,o4)
if(_oz(z,0,e,s,gg)){o4.wxVkey=1
}
o4.wxXCkey=1
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx39_XC_1_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx39_XC_1_4()
var f7=_v()
_(r,f7)
if(_oz(z,0,e,s,gg)){f7.wxVkey=1
}
f7.wxXCkey=1
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx39_XC_1_5()
var h9=_n('view')
_rz(z,h9,'class',0,e,s,gg)
var o0=_n('view')
_rz(z,o0,'class',1,e,s,gg)
var cAB=_v()
_(o0,cAB)
if(_oz(z,2,e,s,gg)){cAB.wxVkey=1
}
var aDB=_n('searchLoading')
_rz(z,aDB,'isShowLoading',3,e,s,gg)
_(o0,aDB)
var oBB=_v()
_(o0,oBB)
if(_oz(z,4,e,s,gg)){oBB.wxVkey=1
var tEB=_n('view')
_rz(z,tEB,'class',5,e,s,gg)
var eFB=_v()
_(tEB,eFB)
if(_oz(z,6,e,s,gg)){eFB.wxVkey=1
}
var bGB=_v()
_(tEB,bGB)
if(_oz(z,7,e,s,gg)){bGB.wxVkey=1
var oHB=_v()
_(bGB,oHB)
var xIB=function(fKB,oJB,cLB,gg){
var oNB=_mz(z,'view',['catchtap',10,'class',1,'data-arriveAirportCode',2,'data-arriveCityName',3,'data-departAirportCode',4,'data-departCityName',5],[],fKB,oJB,gg)
var cOB=_v()
_(oNB,cOB)
if(_oz(z,16,fKB,oJB,gg)){cOB.wxVkey=1
}
cOB.wxXCkey=1
_(cLB,oNB)
return cLB
}
oHB.wxXCkey=2
_2z(z,8,xIB,e,s,gg,oHB,'item','index','')
}
eFB.wxXCkey=1
bGB.wxXCkey=1
_(oBB,tEB)
}
else{oBB.wxVkey=2
var oPB=_v()
_(oBB,oPB)
if(_oz(z,17,e,s,gg)){oPB.wxVkey=1
var lQB=_n('searchNoResult')
_(oPB,lQB)
}
oPB.wxXCkey=1
oPB.wxXCkey=3
}
var lCB=_v()
_(o0,lCB)
if(_oz(z,18,e,s,gg)){lCB.wxVkey=1
var aRB=_mz(z,'addFlightTravel',['arriveAirportCode',19,'departAirportCode',1,'departDate',2,'flightNo',3,'isSearchedByFlightNo',4],[],e,s,gg)
_(lCB,aRB)
}
cAB.wxXCkey=1
oBB.wxXCkey=1
oBB.wxXCkey=3
lCB.wxXCkey=1
lCB.wxXCkey=3
_(h9,o0)
var tSB=_n('view')
_rz(z,tSB,'class',24,e,s,gg)
var oXB=_n('view')
_rz(z,oXB,'class',25,e,s,gg)
var fYB=_v()
_(oXB,fYB)
if(_oz(z,26,e,s,gg)){fYB.wxVkey=1
}
var cZB=_v()
_(oXB,cZB)
if(_oz(z,27,e,s,gg)){cZB.wxVkey=1
}
fYB.wxXCkey=1
cZB.wxXCkey=1
_(tSB,oXB)
var eTB=_v()
_(tSB,eTB)
if(_oz(z,28,e,s,gg)){eTB.wxVkey=1
var h1B=_n('selectAirportNameHistory')
_rz(z,h1B,'bind:selectHistoryAirport',29,e,s,gg)
_(eTB,h1B)
}
var bUB=_v()
_(tSB,bUB)
if(_oz(z,30,e,s,gg)){bUB.wxVkey=1
}
var oVB=_v()
_(tSB,oVB)
if(_oz(z,31,e,s,gg)){oVB.wxVkey=1
}
var o2B=_n('searchLoading')
_rz(z,o2B,'isShowLoading',32,e,s,gg)
_(tSB,o2B)
var c3B=_n('view')
_rz(z,c3B,'class',33,e,s,gg)
var o4B=_v()
_(c3B,o4B)
if(_oz(z,34,e,s,gg)){o4B.wxVkey=1
var l5B=_v()
_(o4B,l5B)
var a6B=function(e8B,t7B,b9B,gg){
var xAC=_mz(z,'view',['catchtap',37,'class',1,'data-flightNo',2],[],e8B,t7B,gg)
var oBC=_v()
_(xAC,oBC)
if(_oz(z,40,e8B,t7B,gg)){oBC.wxVkey=1
}
oBC.wxXCkey=1
_(b9B,xAC)
return b9B
}
l5B.wxXCkey=2
_2z(z,35,a6B,e,s,gg,l5B,'item','index','')
}
else{o4B.wxVkey=2
var fCC=_v()
_(o4B,fCC)
if(_oz(z,41,e,s,gg)){fCC.wxVkey=1
var cDC=_n('searchNoResult')
_(fCC,cDC)
}
fCC.wxXCkey=1
fCC.wxXCkey=3
}
o4B.wxXCkey=1
o4B.wxXCkey=3
_(tSB,c3B)
var xWB=_v()
_(tSB,xWB)
if(_oz(z,42,e,s,gg)){xWB.wxVkey=1
var hEC=_mz(z,'addFlightTravel',['arriveAirportCode',43,'departAirportCode',1,'departDate',2,'flightNo',3,'isSearchedByFlightNo',4],[],e,s,gg)
_(xWB,hEC)
}
eTB.wxXCkey=1
eTB.wxXCkey=3
bUB.wxXCkey=1
oVB.wxXCkey=1
xWB.wxXCkey=1
xWB.wxXCkey=3
_(h9,tSB)
_(r,h9)
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx39_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx39_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/schedule/pages/cardAdd/flight/components/addFlightTravel/addFlightTravel.wxml'] = [$gwx39_XC_1, './pages/schedule/pages/cardAdd/flight/components/addFlightTravel/addFlightTravel.wxml'];else __wxAppCode__['pages/schedule/pages/cardAdd/flight/components/addFlightTravel/addFlightTravel.wxml'] = $gwx39_XC_1( './pages/schedule/pages/cardAdd/flight/components/addFlightTravel/addFlightTravel.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/schedule/pages/cardAdd/flight/components/searchLoading/searchLoading.wxml'] = [$gwx39_XC_1, './pages/schedule/pages/cardAdd/flight/components/searchLoading/searchLoading.wxml'];else __wxAppCode__['pages/schedule/pages/cardAdd/flight/components/searchLoading/searchLoading.wxml'] = $gwx39_XC_1( './pages/schedule/pages/cardAdd/flight/components/searchLoading/searchLoading.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/schedule/pages/cardAdd/flight/components/searchNoResult/searchNoResult.wxml'] = [$gwx39_XC_1, './pages/schedule/pages/cardAdd/flight/components/searchNoResult/searchNoResult.wxml'];else __wxAppCode__['pages/schedule/pages/cardAdd/flight/components/searchNoResult/searchNoResult.wxml'] = $gwx39_XC_1( './pages/schedule/pages/cardAdd/flight/components/searchNoResult/searchNoResult.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/schedule/pages/cardAdd/flight/components/selectAirportNameHistory/selectAirportNameHistory.wxml'] = [$gwx39_XC_1, './pages/schedule/pages/cardAdd/flight/components/selectAirportNameHistory/selectAirportNameHistory.wxml'];else __wxAppCode__['pages/schedule/pages/cardAdd/flight/components/selectAirportNameHistory/selectAirportNameHistory.wxml'] = $gwx39_XC_1( './pages/schedule/pages/cardAdd/flight/components/selectAirportNameHistory/selectAirportNameHistory.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/schedule/pages/cardAdd/flight/flight.wxml'] = [$gwx39_XC_1, './pages/schedule/pages/cardAdd/flight/flight.wxml'];else __wxAppCode__['pages/schedule/pages/cardAdd/flight/flight.wxml'] = $gwx39_XC_1( './pages/schedule/pages/cardAdd/flight/flight.wxml' );
	;__wxRoute = "pages/schedule/pages/cardAdd/flight/components/addFlightTravel/addFlightTravel";__wxRouteBegin = true;__wxAppCurrentFile__="pages/schedule/pages/cardAdd/flight/components/addFlightTravel/addFlightTravel.js";define("pages/schedule/pages/cardAdd/flight/components/addFlightTravel/addFlightTravel.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../sendService.js"),e=require("../../biz.js"),a=require("../../../../../../../cwx/cwx.js"),i=a.cwx.sendUbtByPage;Component({properties:{flightNo:{type:String,value:""},departAirportCode:{type:String,value:""},arriveAirportCode:{type:String,value:""},departDate:{type:String,value:""},isSearchedByFlightNo:{type:Boolean,value:!1}},data:{allowAdd:!0,isSubmitting:!1},methods:{addTravel:function(){wx.j("226"),this.setData({isSubmitting:!0});var r=(0,e.getFormatTimeForCalendar)(this.data.departDate),d=(0,t.addFlightCard)(this.data.flightNo,this.data.departAirportCode,this.data.arriveAirportCode,r),o=this;d.then((function(t){wx.j("7Oq"),o.setData({isSubmitting:!1}),o.data.isSearchedByFlightNo?i.ubtTrace(102324,{actionCode:"c_addtrip_flightnumber_add",actionType:"click"}):i.ubtTrace(102324,{actionCode:"c_addtrip_flightupdown_add",actionType:"click"}),a.cwx.reLaunch({url:"/pages/schedule/index/index?smartTripId="+t})})).catch((function(t){wx.j("VdC"),o.setData({isSubmitting:!1,allowAdd:!1}),t&&t.resultMessage?wx.showToast({icon:"none",title:t.resultMessage}):wx.showToast({icon:"none",title:"添加失败"})}))}}});
},{isPage:false,isComponent:true,currentFile:'pages/schedule/pages/cardAdd/flight/components/addFlightTravel/addFlightTravel.js'});require("pages/schedule/pages/cardAdd/flight/components/addFlightTravel/addFlightTravel.js");;__wxRoute = "pages/schedule/pages/cardAdd/flight/components/searchLoading/searchLoading";__wxRouteBegin = true;__wxAppCurrentFile__="pages/schedule/pages/cardAdd/flight/components/searchLoading/searchLoading.js";define("pages/schedule/pages/cardAdd/flight/components/searchLoading/searchLoading.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{isShowLoading:{type:Boolean,value:!1}},data:{},methods:{}});
},{isPage:false,isComponent:true,currentFile:'pages/schedule/pages/cardAdd/flight/components/searchLoading/searchLoading.js'});require("pages/schedule/pages/cardAdd/flight/components/searchLoading/searchLoading.js");;__wxRoute = "pages/schedule/pages/cardAdd/flight/components/searchNoResult/searchNoResult";__wxRouteBegin = true;__wxAppCurrentFile__="pages/schedule/pages/cardAdd/flight/components/searchNoResult/searchNoResult.js";define("pages/schedule/pages/cardAdd/flight/components/searchNoResult/searchNoResult.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{},data:{},methods:{}});
},{isPage:false,isComponent:true,currentFile:'pages/schedule/pages/cardAdd/flight/components/searchNoResult/searchNoResult.js'});require("pages/schedule/pages/cardAdd/flight/components/searchNoResult/searchNoResult.js");;__wxRoute = "pages/schedule/pages/cardAdd/flight/components/selectAirportNameHistory/selectAirportNameHistory";__wxRouteBegin = true;__wxAppCurrentFile__="pages/schedule/pages/cardAdd/flight/components/selectAirportNameHistory/selectAirportNameHistory.js";define("pages/schedule/pages/cardAdd/flight/components/selectAirportNameHistory/selectAirportNameHistory.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../biz.js");Component({properties:{},data:{historyAirportList:[]},ready:function(){var r=this;wx.getStorage({key:t.HISTORY_SELECTED_AIRPORT_KEY,success:function(t){wx.j("Ca4"),r.setData({historyAirportList:t.data})}})},methods:{selectAirport:function(t){wx.j("Sc4"),this.triggerEvent("selectHistoryAirport",{airportName:t.target.dataset.airportname,airportCode:t.target.dataset.airportcode,index:t.target.dataset.index})}}});
},{isPage:false,isComponent:true,currentFile:'pages/schedule/pages/cardAdd/flight/components/selectAirportNameHistory/selectAirportNameHistory.js'});require("pages/schedule/pages/cardAdd/flight/components/selectAirportNameHistory/selectAirportNameHistory.js");;__wxRoute = "pages/schedule/pages/cardAdd/flight/flight";__wxRouteBegin = true;__wxAppCurrentFile__="pages/schedule/pages/cardAdd/flight/flight.js";define("pages/schedule/pages/cardAdd/flight/flight.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../sendService.js"),r=require("../../../../../cwx/cwx.js"),i=require("./biz.js"),e=r.cwx.sendUbtByPage;(0,r.CPage)({pageId:"10650013767",checkPerformance:!0,data:{isSearchedByFlightNo:!0,lastIsScrollDown:!0,lastScrollTop:0,scrollLength:0,isFixTop:!1,isShowTopShadow:!1,topHeight:164,isShowDeleteFlihtNoButton:!1,isShowDeleteDepartAirportNameButton:!1,isShowDeleteArriveAirportNameButton:!1,isFlightNoInputFocus:!1,isDepartAirportNameInputFocus:!1,isArriveAirportNameInputFocus:!1,isDepartDateFoucs:!1,flightNo:"",departDate:"",departCityName:"",arriveCityName:"",departAirportCode:"",arriveAirportCode:"",isShowSearchNoResult:!1,isShowLoading:!1,isShowHistory:!1,departAirportKeyWord:"",departAirportName:"",arriveAirportKeyWord:"",arriveAirportName:"",flightSegmentList:null,departAirportList:null,arriveAirportList:null,flightList:null},onLoad:function(t){wx.hideShareMenu();var r=this;wx.getSystemInfo({success:function(t){wx.j("ofs"),r.setData({topHeight:t.screenWidth/750*328})}}),this.searchByFlightNo()},onPageScroll:function(t){var r=t.scrollTop-this.data.lastScrollTop;r>=0?(this.data.lastIsScrollDown?this.data.scrollLength+=r:(this.data.scrollLength=0,this.data.scrollLength=r),this.data.lastIsScrollDown=!0):(this.data.lastIsScrollDown?(this.data.scrollLength=0,this.data.scrollLength=Math.abs(r)):this.data.scrollLength+=Math.abs(r),this.data.lastIsScrollDown=!1),this.data.lastScrollTop=t.scrollTop,this.setData({isFixTop:!this.data.lastIsScrollDown&&this.data.scrollLength>=this.data.topHeight,isShowTopShadow:t.scrollTop>this.data.topHeight})},searchByFlightNo:function(){wx.j("zGz");var t=this.getInitData();t.isSearchedByFlightNo=!0,t.isFlightNoInputFocus=!0,this.setData(t),e.ubtTrace(102324,{actionCode:"c_addtrip_search_flightnumber_click",actionType:"click"})},searchByAirportName:function(){wx.j("Nbe");var t=this.getInitData();t.isSearchedByFlightNo=!1,t.isDepartAirportNameInputFocus=!0,this.setData(t),e.ubtTrace(102324,{actionCode:"c_addtrip_search_airport_click",actionType:"click"})},getInitData:function(){return wx.j("SX7"),{isFixTop:!1,lastIsScrollDown:!0,lastScrollTop:0,scrollLength:0,isShowTopShadow:!1,isShowDeleteFlihtNoButton:!1,isShowDeleteDepartAirportNameButton:!1,isShowDeleteArriveAirportNameButton:!1,isFlightNoInputFocus:!1,isDepartAirportNameInputFocus:!1,isArriveAirportNameInputFocus:!1,isDepartDateFoucs:!1,flightNo:"",departDate:"",departCityName:"",arriveCityName:"",departAirportCode:"",arriveAirportCode:"",isShowSearchNoResult:!1,isShowLoading:!1,isShowHistory:!1,departAirportKeyWord:"",departAirportName:"",arriveAirportKeyWord:"",arriveAirportName:"",flightSegmentList:null,departAirportList:null,arriveAirportList:null,flightList:null}},clearFixTop:function(){wx.j("9CZ"),this.setData({lastIsScrollDown:!0,lastScrollTop:0,scrollLength:0,isFixTop:!1})},inputFlihtNo:function(t){wx.j("XKd"),t.detail.value!=this.data.flightNo&&(this.setData({flightNo:t.detail.value&&null!=t.detail.value?t.detail.value.toUpperCase():"",isShowDeleteFlihtNoButton:this.data.isFlightNoInputFocus&&t.detail.value.length>0}),this.trySetFlightSegmentList())},deleteFlightNo:function(){wx.j("9lO"),this.setData({flightNo:"",isShowDeleteFlihtNoButton:!1,isFlightNoInputFocus:!0,flightSegmentList:null,departCityName:"",arriveCityName:"",departAirportCode:"",arriveAirportCode:"",isShowSearchNoResult:!1})},focusFlightNo:function(){wx.j("kHZ"),this.setData({isFlightNoInputFocus:!0,isShowDeleteFlihtNoButton:(0,i.isSearchConditionValid)(this.data.flightNo)}),e.ubtTrace(102324,{actionCode:"c_addtrip_search_flightnumber_input_click",actionType:"click"})},selectCityInfo:function(t){wx.j("X3n");var r=t.target.dataset;if(null!=r&&null!=r&&(0,i.isSearchConditionValid)(r.departcityname)||(r=t.currentTarget.dataset),this.data.departCityName==r.departcityname&&this.data.arriveCityName==r.arrivecityname&&this.data.departAirportCode==r.departairportcode&&this.data.arriveAirportCode==r.arriveairportcode)return this.setData({departCityName:"",arriveCityName:"",departAirportCode:"",arriveAirportCode:""}),void e.ubtTrace(102324,{actionCode:"c_addtrip_search_flightnumber_result_cancel_click",actionType:"click"});this.setData({departCityName:r.departcityname,arriveCityName:r.arrivecityname,departAirportCode:r.departairportcode,arriveAirportCode:r.arriveairportcode}),e.ubtTrace(102324,{actionCode:"c_addtrip_search_flightnumber_result_click",actionType:"click"})},trySetFlightSegmentList:function(){var r=this;if(wx.j("SC6"),(0,i.isSearchConditionValid)(this.data.flightNo)&&(0,i.isSearchConditionValid)(this.data.departDate)){if(!(0,i.isFlightNoValid)(this.data.flightNo))return void this.setData({isFlightNoInputFocus:!0});this.setData({flightSegmentList:null,isShowingLoading:!0}),(0,t.searchFlightSegment)(this.data.flightNo,"","",(0,i.getFormatTimeForCalendar)(this.data.departDate)).then((function(t){wx.j("hSI");var i={flightSegmentList:t||null,isShowSearchNoResult:!t||null==t||0==t.length};if(t&&null!=t&&t.length>0){var e=t[0];i.departCityName=e.departCityName,i.arriveCityName=e.arriveCityName,i.departAirportCode=e.departAirportCode,i.arriveAirportCode=e.arriveAirportCode}i.isShowingLoading=!1,r.setData(i)}))}else this.setData({isShowSearchNoResult:!1})},showCalendar:function(){wx.j("WXV"),e.ubtTrace(102324,{actionCode:"c_addtrip_search_departuredate_click",actionType:"click"}),this.setData({isFlightNoInputFocus:!1,isShowDeleteFlihtNoButton:!1});var t=r.cwx.getCurrentPage(),a=this;t.navigateTo({url:"../../calendar/calendar",data:{isSingleSelect:!0,title:"选择日期",inDayToast:"请选择出发日期",chooseDateActionCode:"c_addtrip_flight_calendar_date_choose_click",confirmActionCode:"c_addtrip_flight_calendar_date_choose_ok_click"},callback:function(t){wx.j("Xdw"),a.setData({departDate:t.inDay}),setTimeout((function(){wx.j("F4M"),(0,i.isSearchConditionValid)(a.data.flightNo)||a.focusFlightNoInput()}),500),a.trySetFlightSegmentList()}})},inputDepartAirportKeyWord:function(r){var e=this;wx.j("RQy"),r.detail.value!=this.data.departAirportKeyWord&&r.detail.value&&1!=r.detail.value.length&&(this.clearFixTop(),this.setData({departAirportKeyWord:r.detail.value,isShowDeleteDepartAirportNameButton:this.data.isDepartAirportNameInputFocus&&r.detail.value.length>0,departAirportName:"",departAirportCode:"",departAirportList:null,flightList:null,isShowSearchNoResult:!1}),r.detail.value.length>0?(0,i.isSearchConditionValid)(this.data.departAirportKeyWord)?(0,t.searchAirport)(this.data.departAirportKeyWord).then((function(t){wx.j("LVt"),e.setData({departAirportList:t||null,isShowHistory:!1})})):this.setData({departAirportList:null,isShowHistory:!1}):this.setData({isShowHistory:!0}),this.trySetFlightList())},inputArriveAirportKeyWord:function(r){var e=this;wx.j("Ihm"),r.detail.value&&1!=r.detail.value.length&&r.detail.value!=this.data.arriveAirportKeyWord&&(this.clearFixTop(),this.setData({arriveAirportKeyWord:r.detail.value,isShowDeleteArriveAirportNameButton:this.data.isArriveAirportNameInputFocus&&r.detail.value.length>0,arriveAirportName:"",arriveAirportCode:"",arriveAirportList:null,flightList:null,isShowSearchNoResult:!1}),r.detail.value.length>0?(0,i.isSearchConditionValid)(this.data.arriveAirportKeyWord)?(0,t.searchAirport)(this.data.arriveAirportKeyWord).then((function(t){wx.j("hSw"),e.setData({arriveAirportList:t||null,isShowHistory:!1})})):this.setData({arriveAirportList:null,isShowHistory:!1}):this.setData({isShowHistory:!0}),this.trySetFlightList())},deleteDepartAirportName:function(){wx.j("x9J"),this.setData({departAirportKeyWord:"",departAirportName:"",isShowDeleteDepartAirportNameButton:!1,departAirportCode:"",departAirportList:null,flightList:null,isShowHistory:!0,isDepartAirportNameInputFocus:!0,isArriveAirportNameInputFocus:!1,isFixTop:!1,isShowSearchNoResult:!1}),this.clearFixTop()},deleteArriveAirportName:function(){wx.j("vAo"),this.setData({arriveAirportName:"",isShowDeleteArriveAirportNameButton:!1,arriveAirportKeyWord:"",arriveAirportCode:"",arriveAirportList:null,flightList:null,isShowHistory:!0,isArriveAirportNameInputFocus:!0,isDepartAirportNameInputFocus:!1,isFixTop:!1,isShowSearchNoResult:!1}),this.clearFixTop()},focusDepartAirportName:function(){wx.j("RoO"),this.setData({isDepartAirportNameInputFocus:!0,isArriveAirportNameInputFocus:!1,isDepartDateFoucs:!1,isShowHistory:!this.data.departAirportKeyWord||null==this.data.departAirportKeyWord||""==this.data.departAirportKeyWord,isShowDeleteArriveAirportNameButton:!1,isShowDeleteDepartAirportNameButton:(0,i.isSearchConditionValid)(this.data.departAirportKeyWord)}),e.ubtTrace(102324,{actionCode:"c_addtrip_search_airportfordeparture_click",actionType:"click"})},focusArriveAirportName:function(){wx.j("JH0"),this.setData({isArriveAirportNameInputFocus:!0,isDepartAirportNameInputFocus:!1,isDepartDateFoucs:!1,isShowHistory:!this.data.arriveAirportKeyWord||null==this.data.arriveAirportKeyWord||""==this.data.arriveAirportKeyWord,isShowDeleteDepartAirportNameButton:!1,isShowDeleteArriveAirportNameButton:(0,i.isSearchConditionValid)(this.data.arriveAirportKeyWord)}),e.ubtTrace(102324,{actionCode:"c_addtrip_search_airportforarrival_click",actionType:"click"})},selectDepartAirportInfo:function(t){wx.j("xZb"),(0,i.valicateAirportIsSame)(t.target.dataset.departairportcode,this.data.arriveAirportCode)?this.showAirportSameToast():(this.setData({departAirportKeyWord:t.target.dataset.departairportname,departAirportName:t.target.dataset.departairportname,departAirportCode:t.target.dataset.departairportcode,departAirportList:null,isShowHistory:!1,isShowDeleteDepartAirportNameButton:!0,isShowDeleteArriveAirportNameButton:!1}),this.setLocalStorage(t.target.dataset.departairportname,t.target.dataset.departairportcode),this.resetFocus(),this.trySetFlightList(),e.ubtTrace(102324,{actionCode:"c_addtrip_search_airportfordeparture_result_click",actionType:"click"}))},selectArriveAirportInfo:function(t){wx.j("ntS"),(0,i.valicateAirportIsSame)(this.data.departAirportCode,t.target.dataset.arriveairportcode)?this.showAirportSameToast():(this.setData({arriveAirportKeyWord:t.target.dataset.arriveairportname,arriveAirportName:t.target.dataset.arriveairportname,arriveAirportCode:t.target.dataset.arriveairportcode,arriveAirportList:null,isShowHistory:!1,isShowDeleteArriveAirportNameButton:!0,isShowDeleteDepartAirportNameButton:!1}),this.setLocalStorage(t.target.dataset.arriveairportname,t.target.dataset.arriveairportcode),this.resetFocus(),this.trySetFlightList(),e.ubtTrace(102324,{actionCode:"c_addtrip_search_airportforarrival_result_click",actionType:"click"}))},showCalendarSearchedByAirportName:function(){wx.j("1Z9"),e.ubtTrace(102324,{actionCode:"c_addtrip_search_departuredate_click",actionType:"click"}),this.setData({isArriveAirportNameInputFocus:!1,isDepartAirportNameInputFocus:!1,isShowDeleteArriveAirportNameButton:!1,isShowDeleteDepartAirportNameButton:!1});var t=r.cwx.getCurrentPage(),i=this;t.navigateTo({url:"../../calendar/calendar",data:{isSingleSelect:!0,title:"选择日期",inDayToast:"请选择出发日期",chooseDateActionCode:"c_addtrip_flight_calendar_date_choose_click",confirmActionCode:"c_addtrip_flight_calendar_date_choose_ok_click"},callback:function(t){wx.j("AC9"),i.setData({departDate:t.inDay}),setTimeout((function(){wx.j("JEe"),i.resetFocus()}),500),i.trySetFlightList()}})},selectFlightNo:function(t){if(wx.j("Zhj"),this.data.flightNo==t.currentTarget.dataset.flightno)return this.setData({flightNo:""}),void e.ubtTrace(102324,{actionCode:"c_addtrip_search_flightupdown_result_cancel_click",actionType:"click"});this.setData({flightNo:t.currentTarget.dataset.flightno}),e.ubtTrace(102324,{actionCode:"c_addtrip_search_flightupdown_result_click",actionType:"click"})},isShowHistory:function(){wx.j("RrX");var t=this;wx.getStorage({key:i.HISTORY_SELECTED_AIRPORT_KEY,success:function(r){wx.j("SO0"),!r||!r.data||r.data.length<=0?t.setData({isShowHistory:!1}):t.setData({isShowHistory:!0})},fail:function(r){wx.j("mzt"),t.setData({isShowHistory:!1})}})},selectHistoryAirport:function(t){if(wx.j("trG"),this.data.isDepartAirportNameInputFocus){if((0,i.valicateAirportIsSame)(t.detail.airportCode,this.data.arriveAirportCode))return void this.showAirportSameToast();this.setData({departAirportKeyWord:t.detail.airportName,departAirportName:t.detail.airportName,departAirportCode:t.detail.airportCode,departAirportList:null,isShowHistory:!1,isShowDeleteDepartAirportNameButton:!0}),this.tryUpdateLocalStorage(t.detail.index),this.resetFocus(),this.trySetFlightList()}else if(this.data.isArriveAirportNameInputFocus){if((0,i.valicateAirportIsSame)(this.data.departAirportCode,t.detail.airportCode))return void this.showAirportSameToast();this.setData({arriveAirportKeyWord:t.detail.airportName,arriveAirportName:t.detail.airportName,arriveAirportCode:t.detail.airportCode,arriveAirportList:null,isShowHistory:!1,isShowDeleteArriveAirportNameButton:!0}),this.tryUpdateLocalStorage(t.detail.index),this.resetFocus(),this.trySetFlightList()}e.ubtTrace(102324,{actionCode:"c_addtrip_search_flight_history_click",actionType:"click"})},switchSelectedAirport:function(){wx.j("1LM");var t=this.data.departAirportKeyWord,r=this.data.departAirportName,i=this.data.departAirportCode,e=this.data.departAirportList;this.setData({departAirportKeyWord:this.data.arriveAirportKeyWord,departAirportName:this.data.arriveAirportName,departAirportCode:this.data.arriveAirportCode,departAirportList:this.data.arriveAirportList,arriveAirportKeyWord:t,arriveAirportName:r,arriveAirportCode:i,arriveAirportList:e,flightList:null,isShowLoading:!1,isShowSearchNoResult:!1}),this.trySetFlightList()},setLocalStorage:function(t,r){wx.j("lDJ"),wx.getStorage({key:i.HISTORY_SELECTED_AIRPORT_KEY,success:function(e){if(wx.j("kHs"),e&&e.data&&!(e.data.length<=0)){for(var a,o=!1,s=0;s<e.data.length;s++)if(e.data[s].code==r){o=!0,a=s;break}var p=e.data;o&&p.splice(a,1),p.unshift({name:t,code:r}),p.length>6&&(p=p.slice(0,6)),wx.setStorage({key:i.HISTORY_SELECTED_AIRPORT_KEY,data:p})}},fail:function(e){wx.j("dH0"),wx.setStorage({key:i.HISTORY_SELECTED_AIRPORT_KEY,data:[{name:t,code:r}]})}})},showAirportSameToast:function(){wx.j("Wfm"),wx.showToast({icon:"none",title:"出发机场和到达机场不能相同，请重新选择"})},trySetFlightList:function(){var r=this;wx.j("3vi"),(0,i.isSearchConditionValid)(this.data.departAirportCode)&&(0,i.isSearchConditionValid)(this.data.arriveAirportCode)&&(0,i.isSearchConditionValid)(this.data.departDate)&&(this.setData({flightList:null,isShowLoading:!0}),(0,t.searchFlightSegment)("",this.data.departAirportCode,this.data.arriveAirportCode,(0,i.getFormatTimeForCalendar)(this.data.departDate)).then((function(t){if(wx.j("9u4"),t&&null!=t&&t.length>0)for(var e=0;e<t.length;e++){t[e].formattedDepartDate=(0,i.getFormatTimeForShow)(t[e].departDate),t[e].formattedArriveDate=(0,i.getFormatTimeForShow)(t[e].arriveDate),null!=t[e].airlineName&&null!=t[e].airlineName||(t[e].airlineName=""),(t[e].airlineName.length>5||t[e].departAirportShortName.length>5||t[e].arriveAirportShortName.length>5)&&(t[e].airlineName=(0,i.processLongText)(t[e].airlineName),t[e].departAirportShortName=(0,i.processLongText)(t[e].departAirportShortName),t[e].arriveAirportShortName=(0,i.processLongText)(t[e].arriveAirportShortName))}r.data.isFixTop&&wx.pageScrollTo({scrollTop:0,duration:0}),r.clearFixTop(),r.setData({flightList:t||null,isShowHistory:!1,isShowSearchNoResult:!t||null==t||0==t.length,isShowLoading:!1,isFixTop:!1,isDepartDateFoucs:!1,isDepartAirportNameInputFocus:!1,isArriveAirportNameInputFocus:!1})})))},tryUpdateLocalStorage:function(t){wx.j("KUp"),t<=0||t>5||wx.getStorage({key:i.HISTORY_SELECTED_AIRPORT_KEY,success:function(r){if(wx.j("dzF"),!(!r||!r.data||r.data.length<=0||t>r.data.length-1)){var e=r.data,a=e.splice(t,1);e.unshift({name:a[0].name,code:a[0].code}),wx.setStorage({key:i.HISTORY_SELECTED_AIRPORT_KEY,data:e})}}})},resetFocus:function(){wx.j("y6Z"),(0,i.isSearchConditionValid)(this.data.departAirportCode)?(0,i.isSearchConditionValid)(this.data.arriveAirportCode)?(0,i.isSearchConditionValid)(this.data.departDate)||this.setData({isDepartDateFoucs:!0,isDepartAirportNameInputFocus:!1,isArriveAirportNameInputFocus:!1}):this.focusArriveAirportNameInput():this.focusDepartAirportNameInput()},focusFlightNoInput:function(){wx.j("mUn"),this.setData({isFlightNoInputFocus:!0,isShowDeleteFlihtNoButton:(0,i.isSearchConditionValid)(this.data.flightNo)})},focusDepartAirportNameInput:function(){wx.j("xAG"),this.setData({isDepartAirportNameInputFocus:!0,isArriveAirportNameInputFocus:!1,isDepartDateFoucs:!1,isShowHistory:!this.data.departAirportKeyWord||null==this.data.departAirportKeyWord||""==this.data.departAirportKeyWord,isShowDeleteArriveAirportNameButton:!1,isShowDeleteDepartAirportNameButton:(0,i.isSearchConditionValid)(this.data.departAirportKeyWord)})},focusArriveAirportNameInput:function(){wx.j("xeo"),this.setData({isArriveAirportNameInputFocus:!0,isDepartAirportNameInputFocus:!1,isDepartDateFoucs:!1,isShowHistory:!this.data.arriveAirportKeyWord||null==this.data.arriveAirportKeyWord||""==this.data.arriveAirportKeyWord,isShowDeleteDepartAirportNameButton:!1,isShowDeleteArriveAirportNameButton:(0,i.isSearchConditionValid)(this.data.arriveAirportKeyWord)})}});
},{isPage:true,isComponent:true,currentFile:'pages/schedule/pages/cardAdd/flight/flight.js'});require("pages/schedule/pages/cardAdd/flight/flight.js");$gwx39_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx39_XC_2 || [];
function gz$gwx39_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx39_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx39_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'trainSearched']]],[[2,'!'],[[7],[3,'stationSearched']]]],[[2,'!'],[[7],[3,'trainLoading']]]],[[2,'!'],[[7],[3,'reloadTrain']]]],[[2,'||'],[[2,'&&'],[[7],[3,'departBoxSelected']],[[2,'!'],[[7],[3,'departStation']]]],[[2,'&&'],[[7],[3,'arrivalBoxSelected']],[[2,'!'],[[7],[3,'arrivalStation']]]]]])
Z([3,'city-view'])
Z([[7],[3,'locateCity']])
Z([3,'bindCityTap'])
Z([3,'locate-city-button'])
Z(z[2])
Z([3,'locate'])
Z([3,'locate-formid-button'])
Z([[2,'&&'],[[7],[3,'historyCities']],[[2,'>'],[[6],[[7],[3,'historyCities']],[3,'length']],[1,0]]])
Z([3,'history-city-view'])
Z(z[3])
Z([3,'city-button'])
Z([[6],[[7],[3,'historyCities']],[1,0]])
Z([3,'history'])
Z(z[12])
Z(z[3])
Z(z[11])
Z([[6],[[7],[3,'historyCities']],[1,1]])
Z(z[13])
Z(z[17])
Z(z[3])
Z(z[11])
Z([[6],[[7],[3,'historyCities']],[1,2]])
Z(z[13])
Z(z[22])
Z([[2,'&&'],[[7],[3,'hotCities']],[[2,'>'],[[6],[[7],[3,'hotCities']],[3,'length']],[1,0]]])
Z([3,'cityGroup'])
Z([[7],[3,'hotCities']])
Z([3,'index'])
Z([[2,'&&'],[[7],[3,'cityGroup']],[[2,'>'],[[6],[[7],[3,'cityGroup']],[3,'length']],[1,0]]])
Z(z[9])
Z(z[3])
Z(z[11])
Z([[6],[[7],[3,'cityGroup']],[1,0]])
Z([3,'hot'])
Z(z[33])
Z(z[3])
Z(z[11])
Z([[6],[[7],[3,'cityGroup']],[1,1]])
Z(z[34])
Z(z[38])
Z(z[3])
Z(z[11])
Z([[6],[[7],[3,'cityGroup']],[1,2]])
Z(z[34])
Z(z[43])
Z([3,'station-list-view'])
Z([[2,'&&'],[[7],[3,'stationSearched']],[[2,'||'],[[7],[3,'departBoxSelected']],[[7],[3,'arrivalBoxSelected']]]])
Z([[7],[3,'trainLoading']])
Z([3,'train-list-view'])
Z([[7],[3,'trainSearched']])
Z([[2,'&&'],[[7],[3,'trains']],[[2,'>'],[[6],[[7],[3,'trains']],[3,'length']],[1,0]]])
Z([[7],[3,'isFixTop']])
Z([[2,'||'],[[2,'!'],[[7],[3,'trains']]],[[2,'=='],[[6],[[7],[3,'trains']],[3,'length']],[1,0]]])
Z(z[52])
Z([[7],[3,'reloadTrain']])
Z(z[52])
Z([[2,'&&'],[[7],[3,'selectedTrain']],[[7],[3,'trainSearched']]])
Z([3,'add-button-view'])
Z([[2,'!'],[[7],[3,'trainAdding']]])
Z([3,'bindAddTap'])
Z([3,'add-button'])
Z([3,'add-formid-button-class'])
Z([3,'add-formid-button-view-class'])
Z([[7],[3,'trainAdding']])
Z(z[61])
Z(z[62])
Z(z[63])
})(__WXML_GLOBAL__.ops_cached.$gwx39_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx39_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx39_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx39_XC_2=true;
var x=['./pages/schedule/pages/cardAdd/trainAdd/trainAdd.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx39_XC_2_1()
var cGC=_n('view')
var oHC=_v()
_(cGC,oHC)
if(_oz(z,0,e,s,gg)){oHC.wxVkey=1
var oNC=_n('view')
_rz(z,oNC,'class',1,e,s,gg)
var xOC=_v()
_(oNC,xOC)
if(_oz(z,2,e,s,gg)){xOC.wxVkey=1
var cRC=_mz(z,'formid-button',['bindtap',3,'class',1,'data-city',2,'data-type',3,'formidButtonClass',4],[],e,s,gg)
_(xOC,cRC)
}
var oPC=_v()
_(oNC,oPC)
if(_oz(z,8,e,s,gg)){oPC.wxVkey=1
var hSC=_n('view')
_rz(z,hSC,'class',9,e,s,gg)
var oTC=_mz(z,'formid-button',['bindtap',10,'class',1,'data-city',2,'data-type',3],[],e,s,gg)
var cUC=_v()
_(oTC,cUC)
if(_oz(z,14,e,s,gg)){cUC.wxVkey=1
}
cUC.wxXCkey=1
_(hSC,oTC)
var oVC=_mz(z,'formid-button',['bindtap',15,'class',1,'data-city',2,'data-type',3],[],e,s,gg)
var lWC=_v()
_(oVC,lWC)
if(_oz(z,19,e,s,gg)){lWC.wxVkey=1
}
lWC.wxXCkey=1
_(hSC,oVC)
var aXC=_mz(z,'formid-button',['bindtap',20,'class',1,'data-city',2,'data-type',3],[],e,s,gg)
var tYC=_v()
_(aXC,tYC)
if(_oz(z,24,e,s,gg)){tYC.wxVkey=1
}
tYC.wxXCkey=1
_(hSC,aXC)
_(oPC,hSC)
}
var fQC=_v()
_(oNC,fQC)
if(_oz(z,25,e,s,gg)){fQC.wxVkey=1
var eZC=_v()
_(fQC,eZC)
var b1C=function(x3C,o2C,o4C,gg){
var c6C=_v()
_(o4C,c6C)
if(_oz(z,29,x3C,o2C,gg)){c6C.wxVkey=1
var h7C=_n('view')
_rz(z,h7C,'class',30,x3C,o2C,gg)
var o8C=_mz(z,'formid-button',['bindtap',31,'class',1,'data-city',2,'data-type',3],[],x3C,o2C,gg)
var c9C=_v()
_(o8C,c9C)
if(_oz(z,35,x3C,o2C,gg)){c9C.wxVkey=1
}
c9C.wxXCkey=1
_(h7C,o8C)
var o0C=_mz(z,'formid-button',['bindtap',36,'class',1,'data-city',2,'data-type',3],[],x3C,o2C,gg)
var lAD=_v()
_(o0C,lAD)
if(_oz(z,40,x3C,o2C,gg)){lAD.wxVkey=1
}
lAD.wxXCkey=1
_(h7C,o0C)
var aBD=_mz(z,'formid-button',['bindtap',41,'class',1,'data-city',2,'data-type',3],[],x3C,o2C,gg)
var tCD=_v()
_(aBD,tCD)
if(_oz(z,45,x3C,o2C,gg)){tCD.wxVkey=1
}
tCD.wxXCkey=1
_(h7C,aBD)
_(c6C,h7C)
}
c6C.wxXCkey=1
c6C.wxXCkey=3
return o4C
}
eZC.wxXCkey=4
_2z(z,27,b1C,e,s,gg,eZC,'cityGroup','index','index')
}
xOC.wxXCkey=1
xOC.wxXCkey=3
oPC.wxXCkey=1
oPC.wxXCkey=3
fQC.wxXCkey=1
fQC.wxXCkey=3
_(oHC,oNC)
}
var lIC=_v()
_(cGC,lIC)
if(_oz(z,47,e,s,gg)){lIC.wxVkey=1
}
var aJC=_v()
_(cGC,aJC)
if(_oz(z,48,e,s,gg)){aJC.wxVkey=1
}
var tKC=_v()
_(cGC,tKC)
if(_oz(z,50,e,s,gg)){tKC.wxVkey=1
var eDD=_v()
_(tKC,eDD)
if(_oz(z,51,e,s,gg)){eDD.wxVkey=1
var oFD=_v()
_(eDD,oFD)
if(_oz(z,52,e,s,gg)){oFD.wxVkey=1
}
oFD.wxXCkey=1
}
var bED=_v()
_(tKC,bED)
if(_oz(z,53,e,s,gg)){bED.wxVkey=1
var xGD=_v()
_(bED,xGD)
if(_oz(z,54,e,s,gg)){xGD.wxVkey=1
}
xGD.wxXCkey=1
}
eDD.wxXCkey=1
bED.wxXCkey=1
}
var eLC=_v()
_(cGC,eLC)
if(_oz(z,55,e,s,gg)){eLC.wxVkey=1
var oHD=_v()
_(eLC,oHD)
if(_oz(z,56,e,s,gg)){oHD.wxVkey=1
}
oHD.wxXCkey=1
}
var bMC=_v()
_(cGC,bMC)
if(_oz(z,57,e,s,gg)){bMC.wxVkey=1
var fID=_n('view')
_rz(z,fID,'class',58,e,s,gg)
var cJD=_v()
_(fID,cJD)
if(_oz(z,59,e,s,gg)){cJD.wxVkey=1
var oLD=_mz(z,'formid-button',['bindtap',60,'class',1,'formidButtonClass',2,'formidButtonViewClass',3],[],e,s,gg)
_(cJD,oLD)
}
var hKD=_v()
_(fID,hKD)
if(_oz(z,64,e,s,gg)){hKD.wxVkey=1
var cMD=_mz(z,'formid-button',['class',65,'formidButtonClass',1,'formidButtonViewClass',2],[],e,s,gg)
_(hKD,cMD)
}
cJD.wxXCkey=1
cJD.wxXCkey=3
hKD.wxXCkey=1
hKD.wxXCkey=3
_(bMC,fID)
}
oHC.wxXCkey=1
oHC.wxXCkey=3
lIC.wxXCkey=1
aJC.wxXCkey=1
tKC.wxXCkey=1
eLC.wxXCkey=1
bMC.wxXCkey=1
bMC.wxXCkey=3
_(r,cGC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx39_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx39_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/schedule/pages/cardAdd/trainAdd/trainAdd.wxml'] = [$gwx39_XC_2, './pages/schedule/pages/cardAdd/trainAdd/trainAdd.wxml'];else __wxAppCode__['pages/schedule/pages/cardAdd/trainAdd/trainAdd.wxml'] = $gwx39_XC_2( './pages/schedule/pages/cardAdd/trainAdd/trainAdd.wxml' );
	;__wxRoute = "pages/schedule/pages/cardAdd/trainAdd/trainAdd";__wxRouteBegin = true;__wxAppCurrentFile__="pages/schedule/pages/cardAdd/trainAdd/trainAdd.js";define("pages/schedule/pages/cardAdd/trainAdd/trainAdd.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../cwx/cwx.js"),a=require("../../sendService.js"),e=require("./biz.js");t.cwx.config.init(),(0,t.CPage)({pageId:"10650013768",checkPerformance:!0,locationInfo:{cityID:0},data:{departBoxSelected:!0,arrivalBoxSelected:!1,dateBoxSelected:!1,departStation:null,arrivalStation:null,trainLoading:!1,reloadTrain:!1,trainSearched:!1,stationSearched:!1,departDateDisplay:null,departDate:null,gtChecked:!1,trains:null,stations:null,selectedTrain:null,trainAdding:!1,today:(0,e.getToday)(),endDate:(0,e.getEndDate)(),locateCity:null,historyCities:[],hotCities:[["北京","上海","杭州"],["广州","南京","成都"],["西安","郑州","重庆"]],cardData:null,stationScrollViewHeight:400,lastIsScrollDown:!0,lastScrollTop:0,scrollLength:0,isFixTop:!1,isShowTopShadow:!1},_trains:null,_searchHistoryKey:t.cwx.cwx_mkt.openid+"_station_history",_rpxRatio:.5,_inputBoxHeight:162,onLoad:function(a){var e=this;t.cwx.locate.startGetCtripCity((function(t){if(wx.j("qnl"),!t.error){var a=t.data.CityEntities[0];a&&e.setData({locateCity:a.cityName})}}),"schedule-wxlbs"),wx.getStorage({key:this._searchHistoryKey,success:function(t){wx.j("eGN"),e.setData({historyCities:t.data})}}),wx.getSystemInfo({success:function(t){wx.j("k51");var a=t.screenWidth/750,i=t.windowHeight-274*a;e._inputBoxHeight=224*a,e._rpxRatio=a,e.setData({stationScrollViewHeight:i})}})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onPageScroll:function(t){var a=t.scrollTop-this.data.lastScrollTop;a>=0?(this.data.lastIsScrollDown?this.data.scrollLength+=a:(this.data.scrollLength=0,this.data.scrollLength=a),this.data.lastIsScrollDown=!0):(this.data.lastIsScrollDown?(this.data.scrollLength=0,this.data.scrollLength=Math.abs(a)):this.data.scrollLength+=Math.abs(a),this.data.lastIsScrollDown=!1),this.data.lastScrollTop=t.scrollTop,this.setData({isFixTop:!this.data.lastIsScrollDown&&this.data.scrollLength>=80,isShowTopShadow:t.scrollTop>this._inputBoxHeight})},bindInputLeftTap:function(t){var i=this;wx.j("Tg3"),console.log(">>depart input tap"),this.ubtTrace(102325,{actionCode:"c_addtrip_search_stationfordeparture_click",actionType:"click"}),this.data.departBoxSelected||(this.setData({departBoxSelected:!0,arrivalBoxSelected:!1,dateBoxSelected:!1,stationSearched:!1,trainSearched:!1,isFixTop:!1,reloadTrain:!1,selectedTrain:null,stations:null}),this.data.departStation&&!this.data.trainLoading&&(0,a.searchTrainStation)(this.data.departStation).then((function(t){wx.j("t9f"),i.setData({isFixTop:!1,stationSearched:!0,stations:(0,e.getStationNameList)(t)})})))},bindInputRightTap:function(t){var i=this;wx.j("HMG"),console.log(">>arrival input tap"),this.ubtTrace(102325,{actionCode:"c_addtrip_search_stationforarrival_result_click",actionType:"click"}),this.data.arrivalBoxSelected||(this.setData({departBoxSelected:!1,arrivalBoxSelected:!0,dateBoxSelected:!1,stationSearched:!1,trainSearched:!1,isFixTop:!1,reloadTrain:!1,selectedTrain:null,stations:null}),this.data.arrivalStation&&!this.data.trainLoading&&(0,a.searchTrainStation)(this.data.arrivalStation).then((function(t){wx.j("zPi"),i.setData({isFixTop:!1,stationSearched:!0,stations:(0,e.getStationNameList)(t)})})))},bindInputFocus:function(t){wx.j("7AJ"),console.log(">>foucus",t.currentTarget.dataset.name)},bindKeyInput:function(t){var i=this;wx.j("6Te"),console.log(">>input:",t.detail.value);var r=t.detail.value;if(r&&1!=r.length){if(r&&" "===r.charAt(r.length-1))return r.substring(0,r.length-1);if(this.data.departBoxSelected){if(r==this.data.departStation)return;this.setData({departStation:r,selectedTrain:null,trainSearched:!1,stationSearched:!1,stations:null})}else if(this.data.arrivalBoxSelected){if(r==this.data.arrivalStation)return;this.setData({arrivalStation:r,selectedTrain:null,trainSearched:!1,stationSearched:!1,stations:null})}r&&(0,a.searchTrainStation)(r).then((function(t){wx.j("VeC"),i.setData({stationSearched:!0,stations:(0,e.getStationNameList)(t)})}))}},cleanIconTap:function(t){wx.j("cjw"),"depart"===t.currentTarget.dataset.name?this.setData({trainLoading:!1,reloadTrain:!1,trainSearched:!1,stationSearched:!1,isFixTop:!1,departStation:null}):this.setData({trainLoading:!1,reloadTrain:!1,trainSearched:!1,stationSearched:!1,isFixTop:!1,arrivalStation:null})},bindReversalTap:function(t){var i=this;wx.j("vlh");var r=this.data.arrivalStation,n=this.data.departStation;r!=n?(this.setData({departBoxSelected:!1,arrivalBoxSelected:!1,dateBoxSelected:!1,departStation:r,arrivalStation:n,stationSearched:!1,trainSearched:!1,trainLoading:!1,isFixTop:!1,selectedTrain:null,reloadTrain:!1,trains:null}),this._canSearchTrain()&&(this.setData({trainLoading:!0}),(0,a.trainSearch)(r,n,this.data.departDate).then((function(t){wx.j("9gv"),i._trains=(0,e.getTrainList)(t);var a=i._trains;i.data.gtChecked&&(a=(0,e.getGtTrainList)(a)),i.setData({trainSearched:!0,trainLoading:!1,trains:a})}),(function(t){wx.j("RP1"),i.setData({trainLoading:!1,reloadTrain:!0})})))):this.data.dateBoxSelected&&this.setData({dateBoxSelected:!1})},showCalendar:function(){wx.j("Nm0"),this.ubtTrace(102325,{actionCode:"c_addtrip_search_departuredate_click",actionType:"click"}),this.setData({departBoxSelected:!1,arrivalBoxSelected:!1,dateBoxSelected:!0,stationSearched:!1,isFixTop:!1});var i=t.cwx.getCurrentPage(),r=this;i.navigateTo({url:"../../calendar/calendar",data:{isSingleSelect:!0,title:"选择日期",inDayToast:"请选择出发日期",confirmActionCode:"c_addtrip_train_calendar_date_choose_ok_click",chooseDateActionCode:"c_addtrip_train_calendar_date_choose_click"},callback:function(t){wx.j("m9X");var i=t.inDay;r.setData({departDateDisplay:(0,e.getFormatTimeForDateBox)(i),departDate:(0,e.getFormatTimeForAddService)(i),dateBoxSelected:!1,trains:null,selectedTrain:null,trainSearched:!1,trainLoading:!1,stationSearched:!1,reloadTrain:!1}),r._canSearchTrain()?(r.setData({trainLoading:!0}),(0,a.trainSearch)(r.data.departStation,r.data.arrivalStation,r.data.departDate).then((function(t){wx.j("y6d"),r._trains=(0,e.getTrainList)(t);var a=r._trains;r.data.gtChecked&&(a=(0,e.getGtTrainList)(a)),r.setData({trains:a,trainSearched:!0,trainLoading:!1})}),(function(t){wx.j("uLw"),r.setData({trainLoading:!1,reloadTrain:!0})}))):setTimeout((function(){wx.j("BXf");var t=!1,a=!1;r.data.departStation?r.data.arrivalStation||(t=!0):a=!0,(t||a)&&r.setData({departBoxSelected:a,arrivalBoxSelected:t})}),200)}})},gtCheckBoxChange:function(t){wx.j("Mcg"),this.ubtTrace(102325,{actionCode:"c_addtrip_train_highspeed_choose_click",actionType:"click"});var a=!this.data.gtChecked,i=this._trains;a&&(i=(0,e.getGtTrainList)(i)),this.setData({gtChecked:a,trains:i,selectedTrain:null,departBoxSelected:!1,arrivalBoxSelected:!1,dateBoxSelected:!1,stationSearched:!1})},bindCityTap:function(t){var i=this;wx.j("BYa");var r=t.currentTarget.dataset.type;"locate"==r?this.ubtTrace(102325,{actionCode:"c_addtrip_search_train_locationcity_click",actionType:"click"}):"history"==r?this.ubtTrace(102325,{actionCode:"c_addtrip_search_train_history_click",actionType:"click"}):"hot"==r?this.ubtTrace(102325,{actionCode:"c_addtrip_search_train_recommend_click",actionType:"click"}):"search"==r&&(this.data.departBoxSelected?this.ubtTrace(102325,{actionCode:"c_addtrip_search_stationfordeparture_result_click",actionType:"click"}):this.ubtTrace(102325,{actionCode:"c_addtrip_search_stationforarrival_result_click",actionType:"click"}));var n=t.currentTarget.dataset.city,o=this._updateHistoryCache(n);if(this.data.departBoxSelected){if(n==this.data.arrivalStation)return void this._showStationSameToast();var s=!1,d=!1;this.data.arrivalStation?this.data.departDate||(d=!0):s=!0,this.setData({departStation:n,stationSearched:!1,trainSearched:!1,departBoxSelected:!1,arrivalBoxSelected:s,dateBoxSelected:d,historyCities:o})}else if(this.data.arrivalBoxSelected){if(n==this.data.departStation)return void this._showStationSameToast();var c=!1,l=!1;this.data.departStation?this.data.departDate||(l=!0):c=!0,this.setData({arrivalStation:n,stationSearched:!1,trainSearched:!1,departBoxSelected:c,arrivalBoxSelected:!1,dateBoxSelected:l,historyCities:o})}this._canSearchTrain()&&(this.setData({departBoxSelected:!1,arrivalBoxSelected:!1,trainLoading:!0,trainSearched:!1,reloadTrain:!1,stationSearched:!1,selectedTrain:null}),(0,a.trainSearch)(this.data.departStation,this.data.arrivalStation,this.data.departDate).then((function(t){wx.j("en7"),i._trains=(0,e.getTrainList)(t);var a=i._trains;i.data.gtChecked&&(a=(0,e.getGtTrainList)(a)),i.setData({trainSearched:!0,trainLoading:!1,trains:a})}),(function(t){wx.j("zFK"),i.setData({trainLoading:!1,reloadTrain:!0})})))},trainClicked:function(t){wx.j("qZD"),t.currentTarget.dataset.trainname===this.data.selectedTrain?(this.ubtTrace(102325,{actionCode:"c_addtrip_search_train_result_cancel_click",actionType:"click"}),this.setData({selectedTrain:null})):(this.ubtTrace(102325,{actionCode:"c_addtrip_search_train_result_click",actionType:"click"}),this.setData({selectedTrain:t.currentTarget.dataset.trainname}))},bindReloadTap:function(t){var i=this;wx.j("yQ2"),this._canSearchTrain()&&(this.setData({departBoxSelected:!1,arrivalBoxSelected:!1,trainLoading:!0,trainSearched:!1,reloadTrain:!1,stationSearched:!1,selectedTrain:null}),(0,a.trainSearch)(this.data.departStation,this.data.arrivalStation,this.data.departDate).then((function(t){wx.j("0FF"),i._trains=(0,e.getTrainList)(t);var a=i._trains;i.data.gtChecked&&(a=(0,e.getGtTrainList)(a)),i.setData({trainSearched:!0,trainLoading:!1,trains:a})}),(function(t){wx.j("97D"),i.setData({trainLoading:!1,reloadTrain:!0})})))},bindAddTap:function(i){var r=this;if(wx.j("Wmo"),this.data.selectedTrain&&this.data.departDate&&this._trains){var n=this._trains.find((function(t){return t.trainName==r.data.selectedTrain}));if(n)this.setData({trainAdding:!0}),(0,a.addTrainCard)(n.trainName,n.departureStationName,n.arrivalStationName,this.data.departDate).then((function(a){wx.j("xkC"),r.ubtTrace(102325,{actionCode:"c_addtrip_train_add",actionType:"click"}),r.setData({cardData:{dateText:(0,e.getFormatTimeForAddSuccss)(r.data.departDate),smartTripId:a},selectedTrain:null,trainAdding:!1}),t.cwx.reLaunch({url:"/pages/schedule/index/index?smartTripId="+r.data.cardData.smartTripId})})).catch((function(t){wx.j("f8x"),r.setData({trainAdding:!1}),t&&t.resultMessage?wx.showToast({icon:"none",title:t.resultMessage}):wx.showToast({icon:"none",title:"添加失败"})}))}},_canSearchTrain:function(){return wx.j("aMf"),this.data.departStation&&this.data.arrivalStation&&this.data.departDate&&this.data.departStation!=this.data.arrivalStation},_updateHistoryCache:function(t){wx.j("p5f");var a=this.data.historyCities;a||(a=[]);var e=a.findIndex((function(a){return a===t}));if(-1==e)if(a.length>=3){for(var i=a.length-1;i>0;i--)a[i]=a[i-1];a[0]=t}else{a.push(a[a.length-1]);for(var r=a.length-2;r>0;r--)a[r]=a[r-1];a[0]=t}else{for(var n=e;n>0;n--)a[n]=a[n-1];a[0]=t}return wx.setStorage({key:this._searchHistoryKey,data:a}),a},_showStationSameToast:function(){wx.j("UVa"),wx.showToast({icon:"none",title:"出发车站和到达车站不能相同，请重新选择"})},logStatus:function(t){wx.j("FJQ"),console.log("<<---"+t+"---\x3e>"),console.log("  isFixTop",this.data.isFixTop),console.log("  departBoxSelected",this.data.departBoxSelected),console.log("  arrivalBoxSelected",this.data.arrivalBoxSelected),console.log("  trainLoading",this.data.trainLoading),console.log("  trainSearched",this.data.trainSearched),console.log("  stationSearched",this.data.stationSearched),console.log("  reloadTrain",this.data.reloadTrain),console.log("  canSearchTrain",this._canSearchTrain()),console.log("------------")}});
},{isPage:true,isComponent:true,currentFile:'pages/schedule/pages/cardAdd/trainAdd/trainAdd.js'});require("pages/schedule/pages/cardAdd/trainAdd/trainAdd.js");$gwx39_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx39_XC_3 || [];
function gz$gwx39_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx39_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx39_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'loadSuccess']])
Z([[2,'&&'],[[7],[3,'trainCardInfo']],[[6],[[7],[3,'trainCardInfo']],[3,'isShowHeader']]])
Z([3,'c_train_detail_order_detail_click'])
Z([[6],[[7],[3,'trainCardInfo']],[3,'orderStatusName']])
Z([[6],[[7],[3,'trainCardInfo']],[3,'orderDetailUrl']])
Z([3,'showStopStationLayerEventListener'])
Z([[7],[3,'isShowDialog']])
Z([[7],[3,'trainCardInfo']])
Z([[2,'&&'],[[7],[3,'trainCardInfo']],[[6],[[7],[3,'trainCardInfo']],[3,'isFixed']]])
Z([[6],[[7],[3,'trainCardInfo']],[3,'smartTripId']])
Z([3,'1'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'loadSuccess']]],[[7],[3,'isLoadCompleted']]])
})(__WXML_GLOBAL__.ops_cached.$gwx39_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx39_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx39_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx39_XC_3=true;
var x=['./pages/schedule/pages/cardDetail/train/train.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx39_XC_3_1()
var lOD=_v()
_(r,lOD)
if(_oz(z,0,e,s,gg)){lOD.wxVkey=1
var tQD=_n('view')
var eRD=_v()
_(tQD,eRD)
if(_oz(z,1,e,s,gg)){eRD.wxVkey=1
var oTD=_mz(z,'detail-header-compt',['actionCode',2,'cardStatus',1,'detailUrl',2],[],e,s,gg)
_(eRD,oTD)
}
var xUD=_mz(z,'train-compt',['bindshowStopStationLayer',5,'isShowDialog',1,'trainCardInfo',2],[],e,s,gg)
_(tQD,xUD)
var bSD=_v()
_(tQD,bSD)
if(_oz(z,8,e,s,gg)){bSD.wxVkey=1
var oVD=_mz(z,'bottom-options',['smartTripId',9,'theme',1],[],e,s,gg)
_(bSD,oVD)
}
eRD.wxXCkey=1
eRD.wxXCkey=3
bSD.wxXCkey=1
bSD.wxXCkey=3
_(lOD,tQD)
}
var aPD=_v()
_(r,aPD)
if(_oz(z,11,e,s,gg)){aPD.wxVkey=1
var fWD=_n('loading-fail')
_(aPD,fWD)
}
lOD.wxXCkey=1
lOD.wxXCkey=3
aPD.wxXCkey=1
aPD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx39_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx39_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/schedule/pages/cardDetail/train/train.wxml'] = [$gwx39_XC_3, './pages/schedule/pages/cardDetail/train/train.wxml'];else __wxAppCode__['pages/schedule/pages/cardDetail/train/train.wxml'] = $gwx39_XC_3( './pages/schedule/pages/cardDetail/train/train.wxml' );
	;__wxRoute = "pages/schedule/pages/cardDetail/train/train";__wxRouteBegin = true;__wxAppCurrentFile__="pages/schedule/pages/cardDetail/train/train.js";define("pages/schedule/pages/cardDetail/train/train.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../../../cwx/cwx.js"),t=require("./biz.js"),e=require("../../../utils/util.js"),r=require("../../sendService.js"),i=require("./data.js");(0,a.CPage)({pageId:"10650009144",checkPerformance:!0,_queryParam:void 0,_isFloat:!1,data:{isLoadCompleted:!1,loadSuccess:!1,trainCardInfo:null,isShowDialog:!1},onLoad:function(a){console.log("trancarddetail"),this._queryParam=a||{},a&&a.smartTripId?(this.loadData(),a.isShowDialog&&this.setData({isShowDialog:!0})):this.loadFail(),wx.showShareMenu({withShareTicket:!0})},onPullDownRefresh:function(){this._isFloat?wx.stopPullDownRefresh():this.loadData()},showStopStationLayerEventListener:function(a){wx.j("VCR"),this._isFloat=a.detail.result},onShareAppMessage:function(a){var t=this;return"button"===a.from&&this.ubtTrace(102324,{actionCode:"c_train_detail_share_click",actionType:"click"}),{title:"车次·".concat(this.data.trainCardInfo.trainName,"·").concat(this.data.trainCardInfo.departureCityName,"-").concat(this.data.trainCardInfo.arrivalCityName,"·").concat(this.data.trainCardInfo.departureDate),path:"/pages/schedule/pages/cardShare/trainShare/trainShare?smartTripId=".concat(this._queryParam.smartTripId,"&signature=").concat(this._queryParam.signature||""),imageUrl:"https://pages.ctrip.com/schedule/photo/sku_wxshare_train.png",success:function(a){wx.j("CXi"),(0,e.shareSuccess)(a,t)}}},loadLocalData:function(){wx.j("YdR"),this.setData({loadSuccess:!0,isLoadCompleted:!0,trainCardInfo:(0,t.loadNeededCardData)(i.localTrainCardDetail)})},loadData:function(){var a=this;wx.j("Iyn"),(0,r.fetchCard)(this._queryParam.smartTripId).then((function(e){if(wx.j("cEZ"),!e||!e.trainCard)throw new Error("trainCardInfo error");a.setData({loadSuccess:!0,isLoadCompleted:!0,trainCardInfo:(0,t.loadNeededCardData)(e)}),a.data.trainCardInfo&&!a.data.trainCardInfo.isFixed&&wx.hideShareMenu(),wx.stopPullDownRefresh()})).catch((function(t){wx.j("Tjw"),wx.stopPullDownRefresh(),a.loadFail()}))},loadFail:function(){wx.j("7sy"),this.setData({loadSuccess:!1,isLoadCompleted:!0})}});
},{isPage:true,isComponent:true,currentFile:'pages/schedule/pages/cardDetail/train/train.js'});require("pages/schedule/pages/cardDetail/train/train.js");$gwx39_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx39_XC_4 || [];
function gz$gwx39_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx39_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx39_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'c_mp_train_detail_addtrip_click'])
Z([3,'c_train_share_checktrip_click'])
Z([[7],[3,'fromUid']])
Z([[7],[3,'loadSuccess']])
Z([[2,'&&'],[[7],[3,'isLoadCompleted']],[[2,'!'],[[7],[3,'loadSuccess']]]])
Z([[7],[3,'smartTripId']])
Z([3,'0'])
Z(z[3])
Z([3,'showStopStationLayerEventListener'])
Z([[7],[3,'trainCardInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx39_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx39_XC_4_1
}
function gz$gwx39_XC_4_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_XC_4_2)return __WXML_GLOBAL__.ops_cached.$gwx39_XC_4_2
__WXML_GLOBAL__.ops_cached.$gwx39_XC_4_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'loadSuccess']])
Z([3,'container'])
Z([[2,'=='],[[7],[3,'theme']],[1,1]])
Z([[7],[3,'actionCode']])
Z([[7],[3,'cardStatus']])
Z([[7],[3,'detailUrl']])
Z([[7],[3,'addActionCode']])
Z([[7],[3,'checktripActionCode']])
Z([[7],[3,'fromUid']])
Z([[7],[3,'smartTripId']])
Z([[7],[3,'theme']])
Z([[7],[3,'showFailView']])
})(__WXML_GLOBAL__.ops_cached.$gwx39_XC_4_2);return __WXML_GLOBAL__.ops_cached.$gwx39_XC_4_2
}
__WXML_GLOBAL__.ops_set.$gwx39_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx39_XC_4=true;
var x=['./pages/schedule/pages/cardShare/trainShare/trainShare.wxml','./pages/schedule/pages/components/detailCardContainer/detailCardContainer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx39_XC_4_1()
var hYD=_mz(z,'detail-card-container',['addActionCode',0,'checktripActionCode',1,'fromUid',1,'loadSuccess',2,'showFailView',3,'smartTripId',4,'theme',5],[],e,s,gg)
var oZD=_v()
_(hYD,oZD)
if(_oz(z,7,e,s,gg)){oZD.wxVkey=1
var c1D=_mz(z,'train-compt',['bindshowStopStationLayer',8,'trainCardInfo',1],[],e,s,gg)
_(oZD,c1D)
}
oZD.wxXCkey=1
oZD.wxXCkey=3
_(r,hYD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx39_XC_4_2()
var l3D=_v()
_(r,l3D)
if(_oz(z,0,e,s,gg)){l3D.wxVkey=1
var t5D=_n('view')
_rz(z,t5D,'class',1,e,s,gg)
var e6D=_v()
_(t5D,e6D)
if(_oz(z,2,e,s,gg)){e6D.wxVkey=1
var b7D=_mz(z,'detail-header-compt',['actionCode',3,'cardStatus',1,'detailUrl',2],[],e,s,gg)
_(e6D,b7D)
}
var o8D=_n('slot')
_(t5D,o8D)
var x9D=_mz(z,'bottom-options',['addActionCode',6,'checktripActionCode',1,'fromUid',2,'smartTripId',3,'theme',4],[],e,s,gg)
_(t5D,x9D)
e6D.wxXCkey=1
e6D.wxXCkey=3
_(l3D,t5D)
}
var a4D=_v()
_(r,a4D)
if(_oz(z,11,e,s,gg)){a4D.wxVkey=1
var o0D=_n('loading-fail')
_(a4D,o0D)
}
l3D.wxXCkey=1
l3D.wxXCkey=3
a4D.wxXCkey=1
a4D.wxXCkey=3
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx39_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx39_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/schedule/pages/cardShare/trainShare/trainShare.wxml'] = [$gwx39_XC_4, './pages/schedule/pages/cardShare/trainShare/trainShare.wxml'];else __wxAppCode__['pages/schedule/pages/cardShare/trainShare/trainShare.wxml'] = $gwx39_XC_4( './pages/schedule/pages/cardShare/trainShare/trainShare.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/schedule/pages/components/detailCardContainer/detailCardContainer.wxml'] = [$gwx39_XC_4, './pages/schedule/pages/components/detailCardContainer/detailCardContainer.wxml'];else __wxAppCode__['pages/schedule/pages/components/detailCardContainer/detailCardContainer.wxml'] = $gwx39_XC_4( './pages/schedule/pages/components/detailCardContainer/detailCardContainer.wxml' );
	;__wxRoute = "pages/schedule/pages/components/detailCardContainer/detailCardContainer";__wxRouteBegin = true;__wxAppCurrentFile__="pages/schedule/pages/components/detailCardContainer/detailCardContainer.js";define("pages/schedule/pages/components/detailCardContainer/detailCardContainer.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{smartTripId:{type:String,value:""},fromUid:{type:Number,value:0},theme:{type:Number,value:0},addActionCode:{type:String,value:""},checktripActionCode:{type:String,value:""},cardStatus:String,detailUrl:String,actionCode:String,loadSuccess:{type:Boolean,value:!1},showFailView:{type:Boolean,value:!1}},data:{},methods:{}});
},{isPage:false,isComponent:true,currentFile:'pages/schedule/pages/components/detailCardContainer/detailCardContainer.js'});require("pages/schedule/pages/components/detailCardContainer/detailCardContainer.js");;__wxRoute = "pages/schedule/pages/cardShare/trainShare/trainShare";__wxRouteBegin = true;__wxAppCurrentFile__="pages/schedule/pages/cardShare/trainShare/trainShare.js";define("pages/schedule/pages/cardShare/trainShare/trainShare.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../../../cwx/cwx.js"),t=require("./biz.js"),r=require("../../../utils/util.js"),e=require("../../sendService.js"),i=require("./data.js");(0,a.CPage)({pageId:"10650007450",checkPerformance:!0,_queryParam:void 0,_isFloat:!1,data:{isLoadCompleted:!1,loadSuccess:!1,trainCardInfo:null,smartTripId:""},onLoad:function(a){this._queryParam=a||{},a&&a.smartTripId?this.loadData():this.loadFail(),wx.showShareMenu({withShareTicket:!0})},onPullDownRefresh:function(){this._isFloat?wx.stopPullDownRefresh():this.loadData()},showStopStationLayerEventListener:function(a){wx.j("ZdD"),this._isFloat=a.detail.result},onShareAppMessage:function(a){var t=this;return"button"===a.from&&this.ubtTrace(102324,{actionCode:"c_mp_train_detail_share_click",actionType:"click"}),{title:"车次·".concat(this.data.trainCardInfo.trainName,"·").concat(this.data.trainCardInfo.departureCityName,"-").concat(this.data.trainCardInfo.arrivalCityName,"·").concat(this.data.trainCardInfo.departureDate),path:"/pages/schedule/pages/cardShare/trainShare/trainShare?smartTripId=".concat(this._queryParam.smartTripId,"&signature=").concat(this._queryParam.signature||""),imageUrl:"https://pages.ctrip.com/schedule/photo/sku_wxshare_train.png",success:function(a){wx.j("7Dz"),(0,r.shareSuccess)(a,t)}}},loadLocalData:function(){wx.j("siD"),this.setData({loadSuccess:!0,isLoadCompleted:!0,trainCardInfo:(0,t.loadNeededCardData)(i.localTrainCardDetail)})},loadData:function(){var a=this;wx.j("ya0");var r={smartTripId:this._queryParam.smartTripId||"",signature:this._queryParam.signature?decodeURIComponent(this._queryParam.signature):""};(0,e.fetchShareCard)(this._queryParam.smartTripId,this._queryParam.uid,r).then((function(r){if(wx.j("T0k"),!r||!r.trainCard)throw new Error("trainCardInfo error");a.setData({loadSuccess:!0,isLoadCompleted:!0,trainCardInfo:(0,t.loadNeededCardData)(r),fromUid:a._queryParam.uid,smartTripId:a._queryParam.smartTripId}),a.data.trainCardInfo&&!a.data.trainCardInfo.isFixed&&wx.hideShareMenu(),wx.stopPullDownRefresh()})).catch((function(t){wx.j("pTA"),wx.stopPullDownRefresh(),a.loadFail()}))},loadFail:function(){wx.j("dLf"),this.setData({loadSuccess:!1,isLoadCompleted:!0})}});
},{isPage:true,isComponent:true,currentFile:'pages/schedule/pages/cardShare/trainShare/trainShare.js'});require("pages/schedule/pages/cardShare/trainShare/trainShare.js");$gwx39_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx39_XC_5 || [];
function gz$gwx39_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx39_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx39_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onGoToDetails'])
Z([3,'row-view'])
Z([[6],[[7],[3,'itemData']],[3,'detailUrl']])
Z([3,'poi-view-2'])
Z([3,'poi-right-up'])
Z([[6],[[7],[3,'itemData']],[3,'titleTag']])
Z([[6],[[7],[3,'itemData']],[3,'description']])
Z([[2,'&&'],[[2,'<='],[[6],[[7],[3,'itemData']],[3,'poiType']],[1,4]],[[2,'||'],[[6],[[7],[3,'itemData']],[3,'score']],[[6],[[7],[3,'itemData']],[3,'commentNum']]]])
Z([[6],[[7],[3,'itemData']],[3,'score']])
Z([[6],[[7],[3,'itemData']],[3,'commentNum']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'tagList']],[[2,'>'],[[6],[[7],[3,'item']],[3,'tagList']],[1,0]]])
Z([[6],[[7],[3,'itemData']],[3,'subInfo']])
Z([[6],[[7],[3,'itemData']],[3,'leftBottomText']])
Z([[8],'price',[[6],[[7],[3,'itemData']],[3,'price']]])
Z([[12],[[6],[[7],[3,'priceTool']],[3,'priceTemplate']],[[5],[[7],[3,'itemData']]]])
Z([3,'priceFree'])
Z([3,'priceFood'])
Z([3,'pricePoi'])
})(__WXML_GLOBAL__.ops_cached.$gwx39_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx39_XC_5_1
}
function gz$gwx39_XC_5_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_XC_5_2)return __WXML_GLOBAL__.ops_cached.$gwx39_XC_5_2
__WXML_GLOBAL__.ops_cached.$gwx39_XC_5_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx39_XC_5_2);return __WXML_GLOBAL__.ops_cached.$gwx39_XC_5_2
}
function gz$gwx39_XC_5_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_XC_5_3)return __WXML_GLOBAL__.ops_cached.$gwx39_XC_5_3
__WXML_GLOBAL__.ops_cached.$gwx39_XC_5_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx39_XC_5_3);return __WXML_GLOBAL__.ops_cached.$gwx39_XC_5_3
}
function gz$gwx39_XC_5_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_XC_5_4)return __WXML_GLOBAL__.ops_cached.$gwx39_XC_5_4
__WXML_GLOBAL__.ops_cached.$gwx39_XC_5_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isLoadCompleted']])
Z([[7],[3,'loadSuccess']])
Z([3,'content'])
Z([3,'city-map-back'])
Z([[7],[3,'showCanvas']])
Z(z[4])
Z([3,'true'])
Z([3,'height: 100%'])
Z([3,'overview-back'])
Z([[6],[[7],[3,'travelPlanInfo']],[3,'dailyList']])
Z([3,'overview-day-back'])
Z([3,'poiName'])
Z([[6],[[7],[3,'item']],[3,'overList']])
Z([[2,'<'],[[7],[3,'index']],[[2,'-'],[[6],[[6],[[7],[3,'item']],[3,'overList']],[3,'length']],[1,1]]])
Z([[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'overList']],[3,'length']],[1,0]])
Z([[2,'!'],[[7],[3,'showAllOverview']]])
Z(z[9])
Z([[6],[[7],[3,'item']],[3,'memo']])
Z(z[17])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'item']],[3,'elementList']]],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'elementList']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'item']],[3,'elementList']])
Z([3,'card-row-view-poi'])
Z([3,'column-view'])
Z([3,'margin-left: 24rpx; align-items: center;'])
Z([[6],[[7],[3,'item']],[3,'showUpLine']])
Z([[6],[[7],[3,'item']],[3,'showDownLine']])
Z([3,'align-items: flex-start; flex-grow: 1; margin-left: 16rpx;'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,4001]],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,4002]]])
Z([3,'card-content-view'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,3]])
Z([[7],[3,'item']])
Z(z[30])
Z([[6],[[7],[3,'item']],[3,'distance']])
Z([[2,'!=='],[[6],[[6],[[7],[3,'item']],[3,'distance']],[3,'type']],[1,0]])
Z([[2,'!=='],[[7],[3,'travelStatus']],[1,1]])
Z([3,'save-route'])
Z([[2,'==='],[[7],[3,'travelStatus']],[1,2]])
Z([[2,'==='],[[7],[3,'travelStatus']],[1,3]])
Z([[2,'==='],[[7],[3,'travelStatus']],[1,4]])
})(__WXML_GLOBAL__.ops_cached.$gwx39_XC_5_4);return __WXML_GLOBAL__.ops_cached.$gwx39_XC_5_4
}
__WXML_GLOBAL__.ops_set.$gwx39_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx39_XC_5=true;
var x=['./pages/schedule/pages/cardShare/travelplanShare/cardItem/cardItem.wxml','./pages/schedule/pages/cardShare/travelplanShare/dailyMemo/dailyMemo.wxml','./pages/schedule/pages/cardShare/travelplanShare/trafficItem/trafficItem.wxml','./pages/schedule/pages/cardShare/travelplanShare/travelplanShare.wxml'];d_[x[0]]={}
d_[x[0]]["priceFree"]=function(e,s,r,gg){
var z=gz$gwx39_XC_5_1()
var b=x[0]+':priceFree'
r.wxVkey=b
gg.f=$gdc(f_["./pages/schedule/pages/cardShare/travelplanShare/cardItem/cardItem.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["priceFood"]=function(e,s,r,gg){
var z=gz$gwx39_XC_5_1()
var b=x[0]+':priceFood'
r.wxVkey=b
gg.f=$gdc(f_["./pages/schedule/pages/cardShare/travelplanShare/cardItem/cardItem.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["pricePoi"]=function(e,s,r,gg){
var z=gz$gwx39_XC_5_1()
var b=x[0]+':pricePoi'
r.wxVkey=b
gg.f=$gdc(f_["./pages/schedule/pages/cardShare/travelplanShare/cardItem/cardItem.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx39_XC_5_1()
var cBE=_mz(z,'view',['bindtap',0,'class',1,'data-detail-url',1],[],e,s,gg)
var hCE=_n('view')
_rz(z,hCE,'class',3,e,s,gg)
var cEE=_n('view')
_rz(z,cEE,'class',4,e,s,gg)
var oFE=_v()
_(cEE,oFE)
if(_oz(z,5,e,s,gg)){oFE.wxVkey=1
}
var lGE=_v()
_(cEE,lGE)
if(_oz(z,6,e,s,gg)){lGE.wxVkey=1
}
var aHE=_v()
_(cEE,aHE)
if(_oz(z,7,e,s,gg)){aHE.wxVkey=1
var bKE=_n('view')
var oLE=_v()
_(bKE,oLE)
if(_oz(z,8,e,s,gg)){oLE.wxVkey=1
}
var xME=_v()
_(bKE,xME)
if(_oz(z,9,e,s,gg)){xME.wxVkey=1
}
oLE.wxXCkey=1
xME.wxXCkey=1
_(aHE,bKE)
}
var tIE=_v()
_(cEE,tIE)
if(_oz(z,10,e,s,gg)){tIE.wxVkey=1
}
var eJE=_v()
_(cEE,eJE)
if(_oz(z,11,e,s,gg)){eJE.wxVkey=1
}
oFE.wxXCkey=1
lGE.wxXCkey=1
aHE.wxXCkey=1
tIE.wxXCkey=1
eJE.wxXCkey=1
_(hCE,cEE)
var oDE=_v()
_(hCE,oDE)
if(_oz(z,12,e,s,gg)){oDE.wxVkey=1
var oNE=_v()
_(oDE,oNE)
var fOE=_oz(z,14,e,s,gg)
var cPE=_gd(x[0],fOE,e_,d_)
if(cPE){
var hQE=_1z(z,13,e,s,gg) || {}
var cur_globalf=gg.f
oNE.wxXCkey=3
cPE(hQE,hQE,oNE,gg)
gg.f=cur_globalf
}
else _w(fOE,x[0],28,26)
}
oDE.wxXCkey=1
_(cBE,hCE)
_(r,cBE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx39_XC_5_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx39_XC_5_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx39_XC_5_4()
var lUE=_v()
_(r,lUE)
if(_oz(z,0,e,s,gg)){lUE.wxVkey=1
var aVE=_v()
_(lUE,aVE)
if(_oz(z,1,e,s,gg)){aVE.wxVkey=1
var tWE=_n('view')
_rz(z,tWE,'class',2,e,s,gg)
var bYE=_n('view')
_rz(z,bYE,'class',3,e,s,gg)
var oZE=_v()
_(bYE,oZE)
if(_oz(z,4,e,s,gg)){oZE.wxVkey=1
}
var x1E=_v()
_(bYE,x1E)
if(_oz(z,5,e,s,gg)){x1E.wxVkey=1
}
oZE.wxXCkey=1
x1E.wxXCkey=1
_(tWE,bYE)
var o2E=_mz(z,'scroll-view',['scrollY',6,'style',1],[],e,s,gg)
var f3E=_n('view')
_rz(z,f3E,'class',8,e,s,gg)
var h5E=_v()
_(f3E,h5E)
var o6E=function(o8E,c7E,l9E,gg){
var tAF=_n('view')
_rz(z,tAF,'class',10,o8E,c7E,gg)
var bCF=_v()
_(tAF,bCF)
var oDF=function(oFF,xEF,fGF,gg){
var hIF=_v()
_(fGF,hIF)
if(_oz(z,13,oFF,xEF,gg)){hIF.wxVkey=1
}
hIF.wxXCkey=1
return fGF
}
bCF.wxXCkey=2
_2z(z,12,oDF,o8E,c7E,gg,bCF,'poiName','index','')
var eBF=_v()
_(tAF,eBF)
if(_oz(z,14,o8E,c7E,gg)){eBF.wxVkey=1
}
eBF.wxXCkey=1
_(l9E,tAF)
return l9E
}
h5E.wxXCkey=2
_2z(z,9,o6E,e,s,gg,h5E,'item','index','')
var c4E=_v()
_(f3E,c4E)
if(_oz(z,15,e,s,gg)){c4E.wxVkey=1
}
c4E.wxXCkey=1
_(o2E,f3E)
var oJF=_v()
_(o2E,oJF)
var cKF=function(lMF,oLF,aNF,gg){
var ePF=_n('view')
var bQF=_v()
_(ePF,bQF)
if(_oz(z,17,lMF,oLF,gg)){bQF.wxVkey=1
var xSF=_n('daily-memo')
_rz(z,xSF,'memoText',18,lMF,oLF,gg)
_(bQF,xSF)
}
var oRF=_v()
_(ePF,oRF)
if(_oz(z,19,lMF,oLF,gg)){oRF.wxVkey=1
}
var oTF=_v()
_(ePF,oTF)
var fUF=function(hWF,cVF,oXF,gg){
var oZF=_n('view')
_rz(z,oZF,'class',21,hWF,cVF,gg)
var l1F=_mz(z,'view',['class',22,'style',1],[],hWF,cVF,gg)
var a2F=_v()
_(l1F,a2F)
if(_oz(z,24,hWF,cVF,gg)){a2F.wxVkey=1
}
var t3F=_v()
_(l1F,t3F)
if(_oz(z,25,hWF,cVF,gg)){t3F.wxVkey=1
}
a2F.wxXCkey=1
t3F.wxXCkey=1
_(oZF,l1F)
var e4F=_n('view')
_rz(z,e4F,'style',26,hWF,cVF,gg)
var b5F=_v()
_(e4F,b5F)
if(_oz(z,27,hWF,cVF,gg)){b5F.wxVkey=1
}
else{b5F.wxVkey=2
var x7F=_n('view')
_rz(z,x7F,'class',28,hWF,cVF,gg)
var o8F=_v()
_(x7F,o8F)
if(_oz(z,29,hWF,cVF,gg)){o8F.wxVkey=1
var f9F=_n('traffic-item')
_rz(z,f9F,'itemData',30,hWF,cVF,gg)
_(o8F,f9F)
}
else{o8F.wxVkey=2
var c0F=_n('card-item')
_rz(z,c0F,'itemData',31,hWF,cVF,gg)
_(o8F,c0F)
}
o8F.wxXCkey=1
o8F.wxXCkey=3
o8F.wxXCkey=3
_(b5F,x7F)
}
var o6F=_v()
_(e4F,o6F)
if(_oz(z,32,hWF,cVF,gg)){o6F.wxVkey=1
var hAG=_v()
_(o6F,hAG)
if(_oz(z,33,hWF,cVF,gg)){hAG.wxVkey=1
}
hAG.wxXCkey=1
}
b5F.wxXCkey=1
b5F.wxXCkey=3
o6F.wxXCkey=1
_(oZF,e4F)
_(oXF,oZF)
return oXF
}
oTF.wxXCkey=4
_2z(z,20,fUF,lMF,oLF,gg,oTF,'item','index','')
bQF.wxXCkey=1
bQF.wxXCkey=3
oRF.wxXCkey=1
_(aNF,ePF)
return aNF
}
oJF.wxXCkey=4
_2z(z,16,cKF,e,s,gg,oJF,'item','index','')
_(tWE,o2E)
var eXE=_v()
_(tWE,eXE)
if(_oz(z,34,e,s,gg)){eXE.wxVkey=1
var oBG=_n('view')
_rz(z,oBG,'class',35,e,s,gg)
var cCG=_v()
_(oBG,cCG)
if(_oz(z,36,e,s,gg)){cCG.wxVkey=1
}
var oDG=_v()
_(oBG,oDG)
if(_oz(z,37,e,s,gg)){oDG.wxVkey=1
}
var lEG=_v()
_(oBG,lEG)
if(_oz(z,38,e,s,gg)){lEG.wxVkey=1
}
cCG.wxXCkey=1
oDG.wxXCkey=1
lEG.wxXCkey=1
_(eXE,oBG)
}
eXE.wxXCkey=1
_(aVE,tWE)
}
else{aVE.wxVkey=2
}
aVE.wxXCkey=1
aVE.wxXCkey=3
}
else{lUE.wxVkey=2
}
lUE.wxXCkey=1
lUE.wxXCkey=3
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx39_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx39_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/schedule/pages/cardShare/travelplanShare/cardItem/cardItem.wxml'] = [$gwx39_XC_5, './pages/schedule/pages/cardShare/travelplanShare/cardItem/cardItem.wxml'];else __wxAppCode__['pages/schedule/pages/cardShare/travelplanShare/cardItem/cardItem.wxml'] = $gwx39_XC_5( './pages/schedule/pages/cardShare/travelplanShare/cardItem/cardItem.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/schedule/pages/cardShare/travelplanShare/dailyMemo/dailyMemo.wxml'] = [$gwx39_XC_5, './pages/schedule/pages/cardShare/travelplanShare/dailyMemo/dailyMemo.wxml'];else __wxAppCode__['pages/schedule/pages/cardShare/travelplanShare/dailyMemo/dailyMemo.wxml'] = $gwx39_XC_5( './pages/schedule/pages/cardShare/travelplanShare/dailyMemo/dailyMemo.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/schedule/pages/cardShare/travelplanShare/trafficItem/trafficItem.wxml'] = [$gwx39_XC_5, './pages/schedule/pages/cardShare/travelplanShare/trafficItem/trafficItem.wxml'];else __wxAppCode__['pages/schedule/pages/cardShare/travelplanShare/trafficItem/trafficItem.wxml'] = $gwx39_XC_5( './pages/schedule/pages/cardShare/travelplanShare/trafficItem/trafficItem.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/schedule/pages/cardShare/travelplanShare/travelplanShare.wxml'] = [$gwx39_XC_5, './pages/schedule/pages/cardShare/travelplanShare/travelplanShare.wxml'];else __wxAppCode__['pages/schedule/pages/cardShare/travelplanShare/travelplanShare.wxml'] = $gwx39_XC_5( './pages/schedule/pages/cardShare/travelplanShare/travelplanShare.wxml' );
	;__wxRoute = "pages/schedule/pages/cardShare/travelplanShare/cardItem/cardItem";__wxRouteBegin = true;__wxAppCurrentFile__="pages/schedule/pages/cardShare/travelplanShare/cardItem/cardItem.js";define("pages/schedule/pages/cardShare/travelplanShare/cardItem/cardItem.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../cwx/cwx");Component({properties:{itemData:{type:Object,value:null}},data:{},methods:{onGoToDetails:function(e){wx.j("F5v");var o=e.currentTarget.dataset.detailUrl;o&&(console.log(o),o.indexOf("https://")>=0||o.indexOf("http://")>=0?t.cwx.component.cwebview({data:{url:encodeURIComponent(o)}}):(o.trim(),"/"!=o[0]&&(o="/"+o.trim()),t.cwx.navigateTo({url:o})))}}});
},{isPage:false,isComponent:true,currentFile:'pages/schedule/pages/cardShare/travelplanShare/cardItem/cardItem.js'});require("pages/schedule/pages/cardShare/travelplanShare/cardItem/cardItem.js");;__wxRoute = "pages/schedule/pages/cardShare/travelplanShare/dailyMemo/dailyMemo";__wxRouteBegin = true;__wxAppCurrentFile__="pages/schedule/pages/cardShare/travelplanShare/dailyMemo/dailyMemo.js";define("pages/schedule/pages/cardShare/travelplanShare/dailyMemo/dailyMemo.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{memoText:{type:String,value:""}},data:{maxShowTwoLine:!0},methods:{showAllContent:function(t){wx.j("7KQ"),this.setData({maxShowTwoLine:!1})}}});
},{isPage:false,isComponent:true,currentFile:'pages/schedule/pages/cardShare/travelplanShare/dailyMemo/dailyMemo.js'});require("pages/schedule/pages/cardShare/travelplanShare/dailyMemo/dailyMemo.js");;__wxRoute = "pages/schedule/pages/cardShare/travelplanShare/trafficItem/trafficItem";__wxRouteBegin = true;__wxAppCurrentFile__="pages/schedule/pages/cardShare/travelplanShare/trafficItem/trafficItem.js";define("pages/schedule/pages/cardShare/travelplanShare/trafficItem/trafficItem.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{itemData:{type:Object,value:null}},methods:{}});
},{isPage:false,isComponent:true,currentFile:'pages/schedule/pages/cardShare/travelplanShare/trafficItem/trafficItem.js'});require("pages/schedule/pages/cardShare/travelplanShare/trafficItem/trafficItem.js");;__wxRoute = "pages/schedule/pages/cardShare/travelplanShare/travelplanShare";__wxRouteBegin = true;__wxAppCurrentFile__="pages/schedule/pages/cardShare/travelplanShare/travelplanShare.js";define("pages/schedule/pages/cardShare/travelplanShare/travelplanShare.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../../../cwx/cwx.js"),e=require("./biz.js"),t=require("../../../utils/util.js"),s=require("../../sendService");require("./biz");(0,a.CPage)({pageId:"10650007450",checkPerformance:!0,_queryParam:void 0,data:{isLoadCompleted:!1,loadSuccess:!1,failText:"分享路线已被删除",travelPlanInfo:null,screenHeight:wx.getSystemInfoSync().screenHeight,screenWidth:wx.getSystemInfoSync().screenWidth,showAllOverview:!1,canvasTempImg:null,showCanvas:!1,travelStatus:2},onLoad:function(a){this._queryParam=a||{},this._queryParam.travelStatus&&this.setData({travelStatus:Number(this._queryParam.travelStatus)});var e=wx.getSystemInfoSync().screenWidth,t=wx.createCanvasContext("image-canvas"),s=t.createLinearGradient(e/2,0,e/2,292);s.addColorStop(0,"rgba(4, 38, 50, 0.0)"),s.addColorStop(.3,"rgba(4, 38, 50, 1.0)"),t.setFillStyle(s),t.fillRect(0,0,e,292),t.draw(!0,this.canvasToTempImage),a&&a.travelPlanId?this.loadData():wx.showToast({title:"没有请求参数",icon:"none"})},canvasToTempImage:function(){var a=this;wx.j("izY"),wx.canvasToTempFilePath({canvasId:"image-canvas",success:function(e){wx.j("ZJt"),a.setData({canvasTempImg:e.tempFilePath})},fail:function(){wx.j("XTd"),a.setData({canvasTempImg:"none"})}},this)},showAllOverview:function(a){wx.j("4IV"),this.setData({showAllOverview:!0})},onShareAppMessage:function(a){return{title:"你的好友分享了一条路线“"+this.data.travelPlanInfo.title+"”～",path:"pages/schedule/pages/cardShare/travelplanShare/travelplanShare?travelPlanId="+this.data.travelPlanInfo.travelPlanId,imageUrl:"https://pages.c-ctrip.com/schedule/photo/sku_wxshare_photo.png",success:function(a){wx.j("iXR"),(0,t.shareSuccess)(a,that)}}},loadData:function(){var t=this;wx.j("ula");var i=this._queryParam,n=i.travelPlanId,o=i.source;a.cwx.showLoading({title:"加载中",mask:!0}),(0,s.getTravelPlanInfo)(n,o||"WxShare").then((function(s){if(wx.j("bVM"),a.cwx.hideLoading(),void 0!==(null==s?void 0:s.smartRouteList)&&null!==(null==s?void 0:s.smartRouteList)){var i=null==s?void 0:s.smartRouteList[0];i.dailyPathInfoList;t.setData({loadSuccess:!0,isLoadCompleted:!0,isLogin:a.cwx.user.isLogin(),travelPlanInfo:(0,e.loadNeededCardData)(i),showAllOverview:i.routeDays<=2,showCanvas:i.routeDays>=2})}else t.loadFail("分享路线已被删除")})).catch((function(e){wx.j("mxc"),a.cwx.hideLoading(),t.loadFail("未加载成功")}))},loadFail:function(e){wx.j("QCB"),this.setData({loadSuccess:!1,isLoadCompleted:!0,isLogin:a.cwx.user.isLogin(),failText:e})},tryLoadAgin:function(){wx.j("dfW"),this.setData({isLoadCompleted:!1}),this.loadData()},saveRoute:function(){wx.j("ITn");var e=this;a.cwx.showLoading({title:"提交中",mask:!0}),a.cwx.user.checkLoginStatusFromServer((function(t){wx.j("jWF"),t?e._saveTravelPlanInfo():(a.cwx.hideLoading(),a.cwx.user.login({callback:function(a){wx.j("ufw"),"0"===a.ReturnCode&&e._saveTravelPlanInfo()}}))}))},_saveTravelPlanInfo:function(){var e=this;wx.j("rhP");var t=this._queryParam,i=t.source,n=t.travelPlanId,o="aiRouteWxShare"===i?{requestType:8,source:7,aiRouteId:n}:{requestType:5,source:5,travelPlanId:n};(0,s.saveTravelPlan)(o).then((function(a){wx.j("oHU"),wx.showToast({icon:"none",title:"已保存至行程-我的路线！"}),e.setData({travelStatus:3})})).catch((function(){wx.j("cNN"),wx.showToast({icon:"none",title:"保存未成功，请稍后再试"})})).finally((function(){wx.j("gDf"),a.cwx.hideLoading()}))},goToDetails:function(){wx.j("UVX"),a.cwx.navigateTo({url:"/pages/schedule/pages/travelLineList/travelLineList"})},orderSimilarRoute:function(){wx.j("sBg");var e=this._queryParam.orderSimilarRouteUrl,t=void 0===e?"":e;a.cwx.component.cwebview({data:{url:t}})}});
},{isPage:true,isComponent:true,currentFile:'pages/schedule/pages/cardShare/travelplanShare/travelplanShare.js'});require("pages/schedule/pages/cardShare/travelplanShare/travelplanShare.js");$gwx39_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx39_XC_6 || [];
function gz$gwx39_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx39_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx39_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'cardStatus']],[[7],[3,'detailUrl']]])
Z([[7],[3,'detailUrl']])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx39_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx39_XC_6_1
}
function gz$gwx39_XC_6_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_XC_6_2)return __WXML_GLOBAL__.ops_cached.$gwx39_XC_6_2
__WXML_GLOBAL__.ops_cached.$gwx39_XC_6_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isValidLocation']])
Z([3,'map-view-content'])
Z([[7],[3,'isValidCoordinate']])
Z([[2,'&&'],[[7],[3,'btns']],[[2,'>'],[[6],[[7],[3,'btns']],[3,'length']],[1,0]]])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx39_XC_6_2);return __WXML_GLOBAL__.ops_cached.$gwx39_XC_6_2
}
function gz$gwx39_XC_6_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_XC_6_3)return __WXML_GLOBAL__.ops_cached.$gwx39_XC_6_3
__WXML_GLOBAL__.ops_cached.$gwx39_XC_6_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx39_XC_6_3);return __WXML_GLOBAL__.ops_cached.$gwx39_XC_6_3
}
function gz$gwx39_XC_6_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_XC_6_4)return __WXML_GLOBAL__.ops_cached.$gwx39_XC_6_4
__WXML_GLOBAL__.ops_cached.$gwx39_XC_6_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'train-detail-container'])
Z([[2,'?:'],[[6],[[7],[3,'trainInfo']],[3,'isShowHeader']],[1,'station-info'],[1,'station-info-for-nonorder']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isGrabTicket']]],[[7],[3,'trainInfo']]])
Z([3,'common-line-view'])
Z([[6],[[7],[3,'trainInfo']],[3,'departureStationName']])
Z([[6],[[7],[3,'trainInfo']],[3,'arrivalStationName']])
Z([3,'time-quantum'])
Z([[6],[[7],[3,'trainInfo']],[3,'departureTime']])
Z([[6],[[7],[3,'trainInfo']],[3,'arrivalTime']])
Z([3,'date-quantum'])
Z([[6],[[7],[3,'trainInfo']],[3,'departureDate']])
Z([[6],[[7],[3,'trainInfo']],[3,'trainName']])
Z([[6],[[7],[3,'trainInfo']],[3,'arrivalDate']])
Z([[2,'&&'],[[7],[3,'isGrabTicket']],[[7],[3,'trainInfo']]])
Z([[7],[3,'isSingleTrain']])
Z(z[3])
Z(z[4])
Z([[2,'&&'],[[6],[[7],[3,'trainInfo']],[3,'grabTrainOrderInfo']],[[6],[[6],[[7],[3,'trainInfo']],[3,'grabTrainOrderInfo']],[3,'buyingStatus']]])
Z(z[5])
Z(z[17])
Z(z[14])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[6])
Z([[6],[[7],[3,'trainInfo']],[3,'departureCityName']])
Z([[6],[[7],[3,'trainInfo']],[3,'arrivalCityName']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isGrabTicket']]],[[6],[[7],[3,'trainInfo']],[3,'passengerList']]])
Z([[6],[[7],[3,'trainInfo']],[3,'passengerList']])
Z([3,''])
Z([3,'passenger-info'])
Z([[6],[[7],[3,'item']],[3,'passengerName']])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'seatName']],[[6],[[7],[3,'item']],[3,'seatNo']]])
Z([[2,'&&'],[[7],[3,'isGrabTicket']],[[6],[[7],[3,'trainInfo']],[3,'passengerList']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isGrabTicket']]],[[6],[[7],[3,'trainInfo']],[3,'isOrder']]])
Z([[2,'&&'],[[7],[3,'isGrabTicket']],[[6],[[7],[3,'trainInfo']],[3,'grabTrainOrderInfo']]])
Z([[7],[3,'isShowGrabTime']])
Z([[2,'!'],[[7],[3,'isShowTrainNames']]])
Z([[7],[3,'isShowTrainNames']])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isGrabTicket']]],[[7],[3,'stopStationList']]],[[2,'>'],[[6],[[7],[3,'stopStationList']],[3,'length']],[1,0]]])
Z([3,'onShowStopStation'])
Z([3,'stop-station'])
Z([[2,'==='],[[6],[[7],[3,'stopStationList']],[3,'length']],[1,2]])
Z([[2,'==='],[[6],[[7],[3,'stopStationList']],[3,'length']],[1,3]])
Z([[2,'==='],[[6],[[7],[3,'stopStationList']],[3,'length']],[1,4]])
Z([[2,'>'],[[6],[[7],[3,'stopStationList']],[3,'length']],[1,4]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isGrabTicket']]],[[7],[3,'isShowTrainMap']]])
Z([[6],[[7],[3,'trainInfo']],[3,'location']])
Z([[7],[3,'showStopStation']])
})(__WXML_GLOBAL__.ops_cached.$gwx39_XC_6_4);return __WXML_GLOBAL__.ops_cached.$gwx39_XC_6_4
}
__WXML_GLOBAL__.ops_set.$gwx39_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx39_XC_6=true;
var x=['./pages/schedule/pages/components/detail-header-compt/detail-header-compt.wxml','./pages/schedule/pages/components/detail-mapView-compt/detail-mapView-compt.wxml','./pages/schedule/pages/components/loadingFail/loadingFail.wxml','./pages/schedule/pages/components/train-compt/train-compt.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx39_XC_6_1()
var tGG=_v()
_(r,tGG)
if(_oz(z,0,e,s,gg)){tGG.wxVkey=1
var bIG=_v()
_(tGG,bIG)
if(_oz(z,1,e,s,gg)){bIG.wxVkey=1
}
bIG.wxXCkey=1
}
var eHG=_v()
_(r,eHG)
if(_oz(z,2,e,s,gg)){eHG.wxVkey=1
}
tGG.wxXCkey=1
eHG.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx39_XC_6_2()
var xKG=_v()
_(r,xKG)
if(_oz(z,0,e,s,gg)){xKG.wxVkey=1
var oLG=_n('view')
_rz(z,oLG,'class',1,e,s,gg)
var fMG=_v()
_(oLG,fMG)
if(_oz(z,2,e,s,gg)){fMG.wxVkey=1
}
var cNG=_v()
_(oLG,cNG)
if(_oz(z,3,e,s,gg)){cNG.wxVkey=1
}
var hOG=_v()
_(oLG,hOG)
if(_oz(z,4,e,s,gg)){hOG.wxVkey=1
}
fMG.wxXCkey=1
cNG.wxXCkey=1
hOG.wxXCkey=1
_(xKG,oLG)
}
xKG.wxXCkey=1
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx39_XC_6_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx39_XC_6_4()
var lSG=_n('view')
_rz(z,lSG,'class',0,e,s,gg)
var oZG=_n('view')
_rz(z,oZG,'class',1,e,s,gg)
var f1G=_v()
_(oZG,f1G)
if(_oz(z,2,e,s,gg)){f1G.wxVkey=1
var h3G=_n('view')
_rz(z,h3G,'class',3,e,s,gg)
var o4G=_v()
_(h3G,o4G)
if(_oz(z,4,e,s,gg)){o4G.wxVkey=1
}
var c5G=_v()
_(h3G,c5G)
if(_oz(z,5,e,s,gg)){c5G.wxVkey=1
}
o4G.wxXCkey=1
c5G.wxXCkey=1
_(f1G,h3G)
var o6G=_n('view')
_rz(z,o6G,'class',6,e,s,gg)
var l7G=_v()
_(o6G,l7G)
if(_oz(z,7,e,s,gg)){l7G.wxVkey=1
}
var a8G=_v()
_(o6G,a8G)
if(_oz(z,8,e,s,gg)){a8G.wxVkey=1
}
l7G.wxXCkey=1
a8G.wxXCkey=1
_(f1G,o6G)
var t9G=_n('view')
_rz(z,t9G,'class',9,e,s,gg)
var e0G=_v()
_(t9G,e0G)
if(_oz(z,10,e,s,gg)){e0G.wxVkey=1
}
var bAH=_v()
_(t9G,bAH)
if(_oz(z,11,e,s,gg)){bAH.wxVkey=1
}
var oBH=_v()
_(t9G,oBH)
if(_oz(z,12,e,s,gg)){oBH.wxVkey=1
}
e0G.wxXCkey=1
bAH.wxXCkey=1
oBH.wxXCkey=1
_(f1G,t9G)
}
var c2G=_v()
_(oZG,c2G)
if(_oz(z,13,e,s,gg)){c2G.wxVkey=1
var xCH=_v()
_(c2G,xCH)
if(_oz(z,14,e,s,gg)){xCH.wxVkey=1
var fEH=_n('view')
_rz(z,fEH,'class',15,e,s,gg)
var cFH=_v()
_(fEH,cFH)
if(_oz(z,16,e,s,gg)){cFH.wxVkey=1
}
var hGH=_v()
_(fEH,hGH)
if(_oz(z,17,e,s,gg)){hGH.wxVkey=1
}
var oHH=_v()
_(fEH,oHH)
if(_oz(z,18,e,s,gg)){oHH.wxVkey=1
}
cFH.wxXCkey=1
hGH.wxXCkey=1
oHH.wxXCkey=1
_(xCH,fEH)
}
else{xCH.wxVkey=2
var cIH=_v()
_(xCH,cIH)
if(_oz(z,19,e,s,gg)){cIH.wxVkey=1
}
cIH.wxXCkey=1
}
var oDH=_v()
_(c2G,oDH)
if(_oz(z,20,e,s,gg)){oDH.wxVkey=1
var oJH=_n('view')
_rz(z,oJH,'class',21,e,s,gg)
var lKH=_v()
_(oJH,lKH)
if(_oz(z,22,e,s,gg)){lKH.wxVkey=1
}
var aLH=_v()
_(oJH,aLH)
if(_oz(z,23,e,s,gg)){aLH.wxVkey=1
}
lKH.wxXCkey=1
aLH.wxXCkey=1
_(oDH,oJH)
}
else{oDH.wxVkey=2
var tMH=_n('view')
_rz(z,tMH,'class',24,e,s,gg)
var eNH=_v()
_(tMH,eNH)
if(_oz(z,25,e,s,gg)){eNH.wxVkey=1
}
var bOH=_v()
_(tMH,bOH)
if(_oz(z,26,e,s,gg)){bOH.wxVkey=1
}
eNH.wxXCkey=1
bOH.wxXCkey=1
_(oDH,tMH)
}
xCH.wxXCkey=1
oDH.wxXCkey=1
}
f1G.wxXCkey=1
c2G.wxXCkey=1
_(lSG,oZG)
var aTG=_v()
_(lSG,aTG)
if(_oz(z,27,e,s,gg)){aTG.wxVkey=1
var oPH=_v()
_(aTG,oPH)
var xQH=function(fSH,oRH,cTH,gg){
var oVH=_n('view')
_rz(z,oVH,'class',30,fSH,oRH,gg)
var cWH=_v()
_(oVH,cWH)
if(_oz(z,31,fSH,oRH,gg)){cWH.wxVkey=1
}
var oXH=_v()
_(oVH,oXH)
if(_oz(z,32,fSH,oRH,gg)){oXH.wxVkey=1
}
cWH.wxXCkey=1
oXH.wxXCkey=1
_(cTH,oVH)
return cTH
}
oPH.wxXCkey=2
_2z(z,28,xQH,e,s,gg,oPH,'item','index','')
}
var tUG=_v()
_(lSG,tUG)
if(_oz(z,33,e,s,gg)){tUG.wxVkey=1
}
var eVG=_v()
_(lSG,eVG)
if(_oz(z,34,e,s,gg)){eVG.wxVkey=1
}
var bWG=_v()
_(lSG,bWG)
if(_oz(z,35,e,s,gg)){bWG.wxVkey=1
var lYH=_v()
_(bWG,lYH)
if(_oz(z,36,e,s,gg)){lYH.wxVkey=1
}
var aZH=_v()
_(bWG,aZH)
if(_oz(z,37,e,s,gg)){aZH.wxVkey=1
}
var t1H=_v()
_(bWG,t1H)
if(_oz(z,38,e,s,gg)){t1H.wxVkey=1
}
lYH.wxXCkey=1
aZH.wxXCkey=1
t1H.wxXCkey=1
}
var oXG=_v()
_(lSG,oXG)
if(_oz(z,39,e,s,gg)){oXG.wxVkey=1
var e2H=_mz(z,'view',['catchtap',40,'class',1],[],e,s,gg)
var b3H=_v()
_(e2H,b3H)
if(_oz(z,42,e,s,gg)){b3H.wxVkey=1
}
var o4H=_v()
_(e2H,o4H)
if(_oz(z,43,e,s,gg)){o4H.wxVkey=1
}
var x5H=_v()
_(e2H,x5H)
if(_oz(z,44,e,s,gg)){x5H.wxVkey=1
}
var o6H=_v()
_(e2H,o6H)
if(_oz(z,45,e,s,gg)){o6H.wxVkey=1
}
b3H.wxXCkey=1
o4H.wxXCkey=1
x5H.wxXCkey=1
o6H.wxXCkey=1
_(oXG,e2H)
}
var xYG=_v()
_(lSG,xYG)
if(_oz(z,46,e,s,gg)){xYG.wxVkey=1
var f7H=_n('detail-mapView-compt')
_rz(z,f7H,'location',47,e,s,gg)
_(xYG,f7H)
}
aTG.wxXCkey=1
tUG.wxXCkey=1
eVG.wxXCkey=1
bWG.wxXCkey=1
oXG.wxXCkey=1
xYG.wxXCkey=1
xYG.wxXCkey=3
_(r,lSG)
var oRG=_v()
_(r,oRG)
if(_oz(z,48,e,s,gg)){oRG.wxVkey=1
}
oRG.wxXCkey=1
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx39_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx39_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/schedule/pages/components/detail-header-compt/detail-header-compt.wxml'] = [$gwx39_XC_6, './pages/schedule/pages/components/detail-header-compt/detail-header-compt.wxml'];else __wxAppCode__['pages/schedule/pages/components/detail-header-compt/detail-header-compt.wxml'] = $gwx39_XC_6( './pages/schedule/pages/components/detail-header-compt/detail-header-compt.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/schedule/pages/components/detail-mapView-compt/detail-mapView-compt.wxml'] = [$gwx39_XC_6, './pages/schedule/pages/components/detail-mapView-compt/detail-mapView-compt.wxml'];else __wxAppCode__['pages/schedule/pages/components/detail-mapView-compt/detail-mapView-compt.wxml'] = $gwx39_XC_6( './pages/schedule/pages/components/detail-mapView-compt/detail-mapView-compt.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/schedule/pages/components/loadingFail/loadingFail.wxml'] = [$gwx39_XC_6, './pages/schedule/pages/components/loadingFail/loadingFail.wxml'];else __wxAppCode__['pages/schedule/pages/components/loadingFail/loadingFail.wxml'] = $gwx39_XC_6( './pages/schedule/pages/components/loadingFail/loadingFail.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/schedule/pages/components/train-compt/train-compt.wxml'] = [$gwx39_XC_6, './pages/schedule/pages/components/train-compt/train-compt.wxml'];else __wxAppCode__['pages/schedule/pages/components/train-compt/train-compt.wxml'] = $gwx39_XC_6( './pages/schedule/pages/components/train-compt/train-compt.wxml' );
	;__wxRoute = "pages/schedule/pages/components/detail-header-compt/detail-header-compt";__wxRouteBegin = true;__wxAppCurrentFile__="pages/schedule/pages/components/detail-header-compt/detail-header-compt.js";define("pages/schedule/pages/components/detail-header-compt/detail-header-compt.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../cwx/cwx.js"),e=require("../../../utils/util.js"),i=t.cwx.sendUbtByPage;Component({properties:{cardStatus:String,detailUrl:String,actionCode:String},data:{},methods:{detailClickTap:function(){wx.j("HTx"),this.properties.actionCode&&i.ubtTrace(102325,{actionCode:this.properties.actionCode,actionType:"click"}),(0,e.jumpUrl)(this.properties.detailUrl)}}});
},{isPage:false,isComponent:true,currentFile:'pages/schedule/pages/components/detail-header-compt/detail-header-compt.js'});require("pages/schedule/pages/components/detail-header-compt/detail-header-compt.js");;__wxRoute = "pages/schedule/pages/components/detail-mapView-compt/detail-mapView-compt";__wxRouteBegin = true;__wxAppCurrentFile__="pages/schedule/pages/components/detail-mapView-compt/detail-mapView-compt.js";define("pages/schedule/pages/components/detail-mapView-compt/detail-mapView-compt.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("detail-mapView-compt-biz.js"),a=require("../../../../../cwx/cwx.js"),o=require("../../../utils/util.js"),e=a.cwx.sendUbtByPage;Component({properties:{location:{type:Object,value:{latitude:0,longitude:0,name:"",address:"",title:"",description:"",actionCode:"",btnList:[{icon:"",title:0,type:"",content:"",actionCode:""}]},observer:function(a,o,e){wx.j("Lz0"),a&&(0,t.isValidLocation)(a)&&(console.log(a),this.setData({backgroundImage:"https://pages.c-ctrip.com/schedule/pic/wxxcx/cts_map_default.jpg",isValidLocation:!0,isValidCoordinate:(0,t.isValidCoordinate)(a.latitude,a.longitude),btns:(0,t.getBtnList)(a.btnList)}))}}},data:{backgroundImage:"https://pages.c-ctrip.com/schedule/pic/wxxcx/cts_map_default2.png",isValidLocation:!1,isValidCoordinate:!1},methods:{onNavigationTap:function(t){wx.j("K0x"),this.data.location&&this.data.location.actionCode&&e.ubtTrace(102325,{actionCode:this.data.location.actionCode,actionType:"click"}),console.log(this.data.location),wx.openLocation({latitude:this.data.location.latitude,longitude:this.data.location.longitude,name:this.data.location.name,address:this.data.location.address,fail:function(t){wx.j("JeK"),wx.showToast({title:"导航失败",icon:"none"})}})},navToUrl:function(t){wx.j("Dmb"),console.log("navToUrl",t);var a=t.currentTarget.dataset.content,i=t.currentTarget.dataset.actionCode;i&&e.ubtTrace(102324,{actionCode:i,actionType:"click"}),a&&(0,o.jumpUrl)(a)},callPhone:function(t){wx.j("9fV"),console.log("callPhone",t);var a=t.currentTarget.dataset.content,o=t.currentTarget.dataset.actioncode;o&&e.ubtTrace(102324,{actionCode:o,actionType:"click"}),a&&wx.makePhoneCall({phoneNumber:a})}}});
},{isPage:false,isComponent:true,currentFile:'pages/schedule/pages/components/detail-mapView-compt/detail-mapView-compt.js'});require("pages/schedule/pages/components/detail-mapView-compt/detail-mapView-compt.js");;__wxRoute = "pages/schedule/pages/components/loadingFail/loadingFail";__wxRouteBegin = true;__wxAppCurrentFile__="pages/schedule/pages/components/loadingFail/loadingFail.js";define("pages/schedule/pages/components/loadingFail/loadingFail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{},data:{},methods:{}});
},{isPage:false,isComponent:true,currentFile:'pages/schedule/pages/components/loadingFail/loadingFail.js'});require("pages/schedule/pages/components/loadingFail/loadingFail.js");;__wxRoute = "pages/schedule/pages/components/train-compt/train-compt";__wxRouteBegin = true;__wxAppCurrentFile__="pages/schedule/pages/components/train-compt/train-compt.js";define("pages/schedule/pages/components/train-compt/train-compt.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("../../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../ctsDateUtil.js"),a=require("../../sendService.js");Component({properties:{trainCardInfo:{type:Object,value:{departureCityName:null,departureStationName:null,departureDateTime:null,departureTime:null,departureDate:null,arrivalCityName:null,arrivalStationName:null,arrivalTime:null,arrivalDate:null,trainName:null,ticketGates:null,ticketCode:null,passengerList:[{passengerName:null,seatName:null,seatNo:null}],departureAddress:null,location:{latitude:0,longitude:0,name:"",address:"",title:"",description:""},isFixed:!1,grabTrainOrderInfo:{isReserve:!1,buyingStatus:null,departureDates:null,trainNames:null,hasMultipleTrains:!1,seats:null,hasStartedSelling:!1,startDate:null},isOrder:!1},observer:function(r,t){}},isShowDialog:{type:Boolean,value:!1}},data:{isShowTrainMap:!1,showStopStation:!1,trainInfo:null,stopStationList:null,allStopStationList:null,isGrabTicket:!1,isReserve:!1,isSingleTrain:!1,isShowGrabTime:!1,grabTime:null,isShowTrainNames:!1},ready:function(){this._parseData()},methods:{_parseData:function(){var e=this;if(wx.j("YhZ"),!this.properties.trainCardInfo)throw new Error("TrainCardInfo is invalid.");(0,a.getTrainStopStationList)(this.properties.trainCardInfo.trainName,this.properties.trainCardInfo.departureStationName,this.properties.trainCardInfo.arrivalStationName,this.properties.trainCardInfo.departureDateTime).then((function(a){wx.j("pNy");var i={isShowTrainMap:e.properties.trainCardInfo.location&&null!=e.properties.trainCardInfo.location||!1,trainInfo:e.properties.trainCardInfo||null,stopStationList:a&&a.length>0?e._getStopStationList(a):null,allStopStationList:a&&a.length>0?a:null};if(e.properties.trainCardInfo.grabTrainOrderInfo){var n=!e.properties.trainCardInfo.isFixed,o=e.properties.trainCardInfo.grabTrainOrderInfo.isReserve||!1,s=e.properties.trainCardInfo.grabTrainOrderInfo.hasStartedSelling||!1,l=n&&o&&!s&&e.properties.trainCardInfo.grabTrainOrderInfo&&(e.properties.trainCardInfo.grabTrainOrderInfo.startDate||!1)&&"00010101000000"!=e.properties.trainCardInfo.grabTrainOrderInfo.startDate;i=r(r({},i),{},{isGrabTicket:n,isReserve:o,isSingleTrain:!e.properties.trainCardInfo.grabTrainOrderInfo.hasMultipleTrains||!1,isShowGrabTime:l,grabTime:l?(0,t.ctsFormatFromStringDate)(e.properties.trainCardInfo.grabTrainOrderInfo.startDate,t.CTS_DATE_FORMATE.FORMATE_01,t.CTS_DATE_FORMATE.FORMATE_03)+" "+(0,t.ctsFormatFromStringDate)(e.properties.trainCardInfo.grabTrainOrderInfo.startDate,t.CTS_DATE_FORMATE.FORMATE_01,t.CTS_DATE_FORMATE.FORMATE_06):"",isShowTrainNames:e.properties.trainCardInfo.grabTrainOrderInfo.hasMultipleTrains||!1})}e.setData(r({},i)),e.properties.isShowDialog&&e.onShowStopStation()}))},onShowStopStation:function(){wx.j("WuV");var r={result:!0};this.triggerEvent("showStopStationLayer",r),this.setData({showStopStation:!0})},onHideStopStation:function(){wx.j("Cyn");var r={result:!1};this.triggerEvent("showStopStationLayer",r),this.setData({showStopStation:!1})},_getStopStationList:function(r){wx.j("toA");var t=[];return r&&r.map((function(r){wx.j("XE0"),0!==r.stopType&&t.push(r)})),t}}});
},{isPage:false,isComponent:true,currentFile:'pages/schedule/pages/components/train-compt/train-compt.js'});require("pages/schedule/pages/components/train-compt/train-compt.js");$gwx39_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx39_XC_7 || [];
function gz$gwx39_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx39_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx39_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[7],[3,'theme']],[1,0]])
Z([3,'flight-bottom'])
Z([3,'gotoTimeline'])
Z([3,'custom-button private-button'])
Z([3,'custom-button-for-compt'])
Z([3,'flight-bottom-wrap '])
Z([3,'custom-button'])
Z(z[4])
Z([3,'share'])
Z([3,'onAddClick'])
Z(z[6])
Z([3,'add-view'])
Z([[2,'=='],[[7],[3,'theme']],[1,1]])
Z(z[6])
Z(z[8])
Z([[2,'=='],[[7],[3,'theme']],[1,3]])
Z([3,'flight-bottom share-list-bottom-wrapper'])
Z([[7],[3,'isShowRealnameEntry']])
Z([3,'relname-forward-icon'])
Z([3,'Forward'])
Z([3,'#037FE9'])
Z([3,'13'])
Z([[2,'!=='],[[7],[3,'addBtnStatus']],[[2,'-'],[1,1]]])
Z(z[9])
Z([[2,'==='],[[7],[3,'addBtnStatus']],[1,2]])
})(__WXML_GLOBAL__.ops_cached.$gwx39_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx39_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx39_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx39_XC_7=true;
var x=['./pages/schedule/pages/components/detailBottomOptions/detailBottomOptions.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx39_XC_7_1()
var h9H=_v()
_(r,h9H)
if(_oz(z,0,e,s,gg)){h9H.wxVkey=1
var oBI=_n('view')
_rz(z,oBI,'class',1,e,s,gg)
var lCI=_mz(z,'formid-button',['bindtap',2,'class',1,'formidButtonClass',2],[],e,s,gg)
_(oBI,lCI)
var aDI=_n('view')
_rz(z,aDI,'class',5,e,s,gg)
var tEI=_mz(z,'formid-button',['class',6,'formidButtonClass',1,'openType',2],[],e,s,gg)
_(aDI,tEI)
var eFI=_mz(z,'formid-button',['catchtap',9,'class',1,'formidButtonClass',2],[],e,s,gg)
_(aDI,eFI)
_(oBI,aDI)
_(h9H,oBI)
}
var o0H=_v()
_(r,o0H)
if(_oz(z,12,e,s,gg)){o0H.wxVkey=1
var bGI=_mz(z,'formid-button',['class',13,'openType',1],[],e,s,gg)
_(o0H,bGI)
}
var cAI=_v()
_(r,cAI)
if(_oz(z,15,e,s,gg)){cAI.wxVkey=1
var oHI=_n('view')
_rz(z,oHI,'class',16,e,s,gg)
var xII=_v()
_(oHI,xII)
if(_oz(z,17,e,s,gg)){xII.wxVkey=1
var fKI=_mz(z,'Icon',['class',18,'className',1,'color',2,'size',3],[],e,s,gg)
_(xII,fKI)
}
var oJI=_v()
_(oHI,oJI)
if(_oz(z,22,e,s,gg)){oJI.wxVkey=1
var cLI=_mz(z,'formid-button',['catchtap',23,'disabled',1],[],e,s,gg)
_(oJI,cLI)
}
xII.wxXCkey=1
xII.wxXCkey=3
oJI.wxXCkey=1
oJI.wxXCkey=3
_(cAI,oHI)
}
h9H.wxXCkey=1
h9H.wxXCkey=3
o0H.wxXCkey=1
o0H.wxXCkey=3
cAI.wxXCkey=1
cAI.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx39_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx39_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/schedule/pages/components/detailBottomOptions/detailBottomOptions.wxml'] = [$gwx39_XC_7, './pages/schedule/pages/components/detailBottomOptions/detailBottomOptions.wxml'];else __wxAppCode__['pages/schedule/pages/components/detailBottomOptions/detailBottomOptions.wxml'] = $gwx39_XC_7( './pages/schedule/pages/components/detailBottomOptions/detailBottomOptions.wxml' );
	;__wxRoute = "pages/schedule/pages/components/detailBottomOptions/detailBottomOptions";__wxRouteBegin = true;__wxAppCurrentFile__="pages/schedule/pages/components/detailBottomOptions/detailBottomOptions.js";define("pages/schedule/pages/components/detailBottomOptions/detailBottomOptions.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../calendar/utils/util"),a=require("../../constant"),i=require("../../../../../cwx/cwx.js"),n=require("../../sendService.js"),r=require("../../../utils/actionCode"),d=require("../../../utils/util.js"),o=i.cwx.sendUbtByPage;Component({properties:{smartTripId:{type:String,value:""},smartTripIds:{type:String,value:""},theme:{type:Number,value:0},addActionCode:{type:String,value:""},checktripActionCode:{type:String,value:""},fromUid:{type:Number,value:""},isShowRealnameEntry:{type:Boolean,value:!1},addBtnStatus:{type:Number,value:""},isShowTraveler:{type:Boolean,value:!1},signatures:{type:String,value:""}},data:{isiPhoneX:t.isiPhoneX},ready:function(){this.animation=wx.createAnimation()},methods:{onAddClick:function(){wx.j("unG");var e=this;if(e.data.addBtnStatus===a.SHARE_CARD_LIST_BUTTON.LOOK_MY_SCHEDULE)return e.logCardShareAddBtn(),i.cwx.reLaunch({url:"/pages/schedule/index/index"});var t=this.data.smartTripId;this.data.addActionCode&&o.ubtTrace(102325,{actionCode:this.data.addActionCode,actionType:"click"}),this.triggerEvent("addCardEvent",{},{}),this.startLogin((function(){wx.j("71Z"),(e.data.smartTripIds?(0,n.batchAddCards)(e.data.smartTripIds,e.data.isShowTraveler,(0,d.parseCardSignatures)(e.data.smartTripIds,e.data.signatures)):(0,n.addCard)(t)).then((function(t){if(wx.j("WCn"),3===e.data.theme){var a;wx.showToast({icon:"none",title:"已添加至我的行程"}),e.triggerEvent("addschedule");var i=(null==t||null===(a=t.importedIdMapping)||void 0===a?void 0:a.map((function(e){return e.cardType})))||[];e.logCardShareAddBtn(!0,i.join(","))}else e.animation.translateY(0).step({duration:200}),e.animation.translateY(50).step({duration:200,delay:5e3}),e.setData({animationData:e.animation.export()})})).catch((function(t){wx.j("wXC"),3===e.data.theme&&e.logCardShareAddBtn(!1),t&&t.resultMessage?wx.showToast({icon:"none",title:t.resultMessage}):wx.showToast({icon:"none",title:"添加失败"})}))}))},logCardShareAddBtn:function(t,a){var i;wx.j("ksI");var n=void 0!==t?{ifAddSuccess:Number(t)}:{},d=null===(i=this.data.smartTripIds)||void 0===i?void 0:i.split(",");(0,r.logClick)({AC:"schedule_cardShare_add_button",EXT:e({addButtonType:this.data.addBtnStatus,addCount:d.length,businessType:a||""},n)})},gotoTimeline:function(e){wx.j("tg0"),this.data.checktripActionCode&&o.ubtTrace(102325,{actionCode:this.data.checktripActionCode,actionType:"click"}),i.cwx.reLaunch({url:"/pages/schedule/index/index"})},startLogin:function(e){wx.j("8Nu"),i.cwx.user.isLogin()?e():i.cwx.user.login({callback:e})},onGoToRealname:function(){wx.j("jPk");var e=i.cwx.getCurrentPage();(0,r.logClick)({AC:"schedule_cardShare_CFTips"}),e.navigateTo({url:"/pages/wallet/setrealname/index",data:{pageSource:"ctripwechatmini_xingcheng_realname",isNavBack:!0},callback:function(e){},success:function(){},fail:function(e){}})}}});
},{isPage:false,isComponent:true,currentFile:'pages/schedule/pages/components/detailBottomOptions/detailBottomOptions.js'});require("pages/schedule/pages/components/detailBottomOptions/detailBottomOptions.js");$gwx39_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx39_XC_8 || [];
function gz$gwx39_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx39_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx39_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wrapper'])
Z([3,'deleteCard'])
Z([3,'option-view'])
Z([[7],[3,'itemData']])
Z([3,'delete-card'])
Z([3,'#f63b2e'])
Z([3,'23'])
Z([3,'goToDetails'])
Z([3,'container'])
Z(z[3])
Z([a,[3,'margin: 24rpx '],[[6],[[7],[3,'itemData']],[3,'marginRight']],[3,'rpx 24rpx '],[[6],[[7],[3,'itemData']],[3,'marginLeft']],[3,'rpx;']])
Z([[2,'!'],[[6],[[7],[3,'itemData']],[3,'startDate']]])
Z([3,'share'])
Z(z[12])
Z(z[3])
Z(z[12])
Z([3,'share_icon'])
Z([3,'share-card'])
Z([3,'#FFFFFF'])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx39_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx39_XC_8_1
}
function gz$gwx39_XC_8_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_XC_8_2)return __WXML_GLOBAL__.ops_cached.$gwx39_XC_8_2
__WXML_GLOBAL__.ops_cached.$gwx39_XC_8_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[6],[[7],[3,'travelPlanList']],[3,'length']],[1,0]])
Z([3,'index'])
Z([[7],[3,'travelPlanList']])
Z([3,'travelPlanId'])
Z([3,'travel-item'])
Z([[6],[[7],[3,'item']],[3,'showTitle']])
Z([3,'handleMovableChange'])
Z([3,'handleTouchEnd'])
Z([3,'handleTouchStart'])
Z([[7],[3,'index']])
Z([3,'horizontal'])
Z([3,'true'])
Z(z[11])
Z([[6],[[7],[3,'item']],[3,'xmove']])
Z([3,'setDate'])
Z([[7],[3,'item']])
Z([3,'handleDeleteProduct'])
Z([a,[3,'delete-btn '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'showTitle']],[1,'with-title-item'],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'travelPlanList']],[3,'length']],[1,1]]],[1,'last-one-item'],[1,'normal-item']]]])
Z(z[9])
Z([3,'delete-card'])
Z([3,'#f63b2e'])
Z([3,'23'])
Z([[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'travelPlanList']],[3,'length']],[1,1]]])
})(__WXML_GLOBAL__.ops_cached.$gwx39_XC_8_2);return __WXML_GLOBAL__.ops_cached.$gwx39_XC_8_2
}
__WXML_GLOBAL__.ops_set.$gwx39_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx39_XC_8=true;
var x=['./pages/schedule/pages/components/travel-card-view/travel-card-view.wxml','./pages/schedule/pages/travelLineList/travelLineList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx39_XC_8_1()
var oNI=_n('view')
_rz(z,oNI,'class',0,e,s,gg)
var cOI=_mz(z,'view',['catch:tap',1,'class',1,'data-cardmodel',2],[],e,s,gg)
var oPI=_mz(z,'Icon',['className',4,'color',1,'size',2],[],e,s,gg)
_(cOI,oPI)
_(oNI,cOI)
var lQI=_mz(z,'view',['bind:tap',7,'class',1,'data-cardmodel',2,'style',3],[],e,s,gg)
var aRI=_v()
_(lQI,aRI)
if(_oz(z,11,e,s,gg)){aRI.wxVkey=1
}
var tSI=_mz(z,'button',['catch:tap',12,'class',1,'data-model',2,'openType',3],[],e,s,gg)
var eTI=_mz(z,'Icon',['class',16,'className',1,'color',2,'size',3],[],e,s,gg)
_(tSI,eTI)
_(lQI,tSI)
aRI.wxXCkey=1
_(oNI,lQI)
_(r,oNI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx39_XC_8_2()
var oVI=_v()
_(r,oVI)
if(_oz(z,0,e,s,gg)){oVI.wxVkey=1
}
else{oVI.wxVkey=2
var xWI=_v()
_(oVI,xWI)
var oXI=function(cZI,fYI,h1I,gg){
var c3I=_n('view')
_rz(z,c3I,'class',4,cZI,fYI,gg)
var o4I=_v()
_(c3I,o4I)
if(_oz(z,5,cZI,fYI,gg)){o4I.wxVkey=1
}
var a6I=_mz(z,'movable-view',['bindchange',6,'bindtouchend',1,'bindtouchstart',2,'data-productIndex',3,'direction',4,'inertia',5,'outOfBounds',6,'x',7],[],cZI,fYI,gg)
var t7I=_mz(z,'travel-card-view',['bindCardSetDate',14,'itemData',1],[],cZI,fYI,gg)
_(a6I,t7I)
_(c3I,a6I)
var e8I=_mz(z,'view',['catch:tap',16,'class',1,'data-productIndex',2],[],cZI,fYI,gg)
var b9I=_mz(z,'Icon',['className',19,'color',1,'size',2],[],cZI,fYI,gg)
_(e8I,b9I)
_(c3I,e8I)
var l5I=_v()
_(c3I,l5I)
if(_oz(z,22,cZI,fYI,gg)){l5I.wxVkey=1
}
o4I.wxXCkey=1
l5I.wxXCkey=1
_(h1I,c3I)
return h1I
}
xWI.wxXCkey=4
_2z(z,2,oXI,e,s,gg,xWI,'item','index','travelPlanId')
}
oVI.wxXCkey=1
oVI.wxXCkey=3
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx39_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx39_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/schedule/pages/components/travel-card-view/travel-card-view.wxml'] = [$gwx39_XC_8, './pages/schedule/pages/components/travel-card-view/travel-card-view.wxml'];else __wxAppCode__['pages/schedule/pages/components/travel-card-view/travel-card-view.wxml'] = $gwx39_XC_8( './pages/schedule/pages/components/travel-card-view/travel-card-view.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/schedule/pages/travelLineList/travelLineList.wxml'] = [$gwx39_XC_8, './pages/schedule/pages/travelLineList/travelLineList.wxml'];else __wxAppCode__['pages/schedule/pages/travelLineList/travelLineList.wxml'] = $gwx39_XC_8( './pages/schedule/pages/travelLineList/travelLineList.wxml' );
	;__wxRoute = "pages/schedule/pages/components/travel-card-view/travel-card-view";__wxRouteBegin = true;__wxAppCurrentFile__="pages/schedule/pages/components/travel-card-view/travel-card-view.js";define("pages/schedule/pages/components/travel-card-view/travel-card-view.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../cwx/cwx.js");Component({properties:{itemData:{type:Object,value:null}},data:{marginLeft:24,marginRight:24},methods:{share:function(){},onSettingDate:function(a){wx.j("dgm");var t=a.currentTarget.dataset.cardmodel,r=e.cwx.getCurrentPage(),n=this;r.navigateTo({url:"../../pages/calendar/calendar",data:{isSingleSelect:!0,title:"选择日期",inDayToast:"请选择出发日期"},callback:function(e){wx.j("MME");var a=e.inDay;n.triggerEvent("CardSetDate",{event:e,card:t,date:a},{bubbles:!0,composed:!0})}})},deleteCard:function(e){wx.j("fXz");var a=e.currentTarget.dataset.cardmodel;this.triggerEvent("CardDelete",{event:e,card:a},{bubbles:!0,composed:!0})},goToDetails:function(a){wx.j("TAE"),e.cwx.navigateTo({url:"/pages/schedule/pages/cardShare/travelplanShare/travelplanShare?travelStatus=1&travelPlanId="+a.currentTarget.dataset.cardmodel.travelPlanId+"&source=WxXcx"})}}});
},{isPage:false,isComponent:true,currentFile:'pages/schedule/pages/components/travel-card-view/travel-card-view.js'});require("pages/schedule/pages/components/travel-card-view/travel-card-view.js");;__wxRoute = "pages/schedule/pages/travelLineList/travelLineList";__wxRouteBegin = true;__wxAppCurrentFile__="pages/schedule/pages/travelLineList/travelLineList.js";define("pages/schedule/pages/travelLineList/travelLineList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../cwx/cwx"),e=require("../ctsDateUtil"),a=require("../sendService.js"),n=require("../../utils/util");(0,t.CPage)({checkPerformance:!0,data:{travelPlanList:[],isLoading:!0},lastScrollIndex:-1,onLoad:function(e){t.cwx.startPullDownRefresh()},onPullDownRefresh:function(){this.setData({isLoading:!0}),this.getTravelPlanInfo()},handleStatusDesc:function(t){wx.j("qOV");return 1===t?"出行中":2===t?"待出行":3===t?"无日期":"已完成"},getContentDesc:function(t,e,a){return wx.j("dXt"),t?a?"".concat(t," · 共").concat(e,"天 · ").concat(a,"个游玩点"):"".concat(t," · 暂无游玩点"):a?"共".concat(e,"天 · ").concat(a,"个游玩点"):"暂无游玩点"},generateTimeStr:function(t,a){if(wx.j("tVE"),!t)return"";if(a<2){return"".concat((n=t).slice(0,4),"年").concat(n.slice(4,6),"月").concat(n.slice(6,8),"日")}var n,r=(0,e.ctsFormatFromStringDate)(t,e.CTS_DATE_FORMATE.FORMATE_01,e.CTS_DATE_FORMATE.FORMATE_04),i=(0,e.ctsFormate01DateWithString)(t),l=new Date(i.setDate(i.getDate()+a-1)),s=(0,e.ctsFormatStringForDate)(l,e.CTS_DATE_FORMATE.FORMATE_04);return"".concat(r,"-").concat(s)},onShareAppMessage:function(t){var e=t.target.dataset.model;return{title:e.title,imageUrl:e.image,path:"/pages/schedule/pages/cardShare/travelplanShare/travelplanShare?travelPlanId="+e.travelPlanId}},getTravelPlanInfo:function(){var e=this;wx.j("qhL"),(0,n.getTimelineService)().then((function(a){wx.j("6eP"),(0,a.getTravelPlanInfo)({callback:function(a,n){if(wx.j("17a"),a){var r;if(n.travelPlanList&&n.travelPlanList.length>0){n.travelPlanList.forEach((function(t){wx.j("kDg"),t.statusDesc=e.handleStatusDesc(t.travelStatus);var a=e.generateTimeStr(t.startDate,t.dayCount);t.travelDesc=e.getContentDesc(a,t.dayCount,t.poiCount)}));var i=n.travelPlanList.find((function(t){return 4===t.travelStatus}));i&&(i.showTitle=1)}e.setData({travelPlanList:null!==(r=n.travelPlanList)&&void 0!==r?r:[],isLoading:!1})}t.cwx.stopPullDownRefresh()}})}))},deleteTravelCard:function(e){wx.j("mrl");var a=this;t.cwx.showModal({title:"",content:"确认要删除整条路线",confirmText:"删除",confirmColor:"#1980FE",cancelColor:"#1980FE",success:function(t){wx.j("m1g"),t.confirm&&a._deleteCard(e)}})},_deleteCard:function(e){wx.j("8m4"),t.cwx.showLoading({title:"提交中",mask:!0}),(0,a.deleteTravelPlan)({travelPlanId:e.travelPlanId,callback:function(e,a){wx.j("iVN"),t.cwx.hideLoading(),e?t.cwx.startPullDownRefresh({}):wx.showToast({icon:"none",title:"删除未成功，请稍后再试"})}})},setDate:function(e){wx.j("f9k"),t.cwx.showLoading({title:"提交中",mask:!0});var n=e.detail.card,r=e.detail.date;(0,a.updateTravelPlanDate)({travelPlanId:n.travelPlanId,title:n.title,startDate:r,callback:function(e,a){wx.j("9s0"),t.cwx.hideLoading(),e?t.cwx.startPullDownRefresh({}):wx.showToast({icon:"none",title:"设置日期未成功，请稍后再试"})}})},showDeleteButton:function(t){wx.j("uXj");var e=t.currentTarget.dataset.productindex;this.setXmove(e,-66)},hideDeleteButton:function(t){wx.j("2Nr");var e=t.currentTarget.dataset.productindex;this.setXmove(e,0)},setXmove:function(t,e){wx.j("snx");var a=this.data.travelPlanList;a[t].xmove=e,this.setData({travelPlanList:a})},setMostHidden:function(t){wx.j("7qE");for(var e=0;e<this.data.travelPlanList.length;e++)e!==t&&(this.data.travelPlanList[e].xmove=0);this.setData({travelPlanList:this.data.travelPlanList})},handleMovableChange:function(t){},handleTouchStart:function(t){wx.j("E3g"),this.startX=t.touches[0].clientX,this.startY=t.touches[0].clientY;var e=t.currentTarget.dataset.productindex;this.lastScrollIndex!==e&&(this.setMostHidden(e),this.lastScrollIndex=e)},handleTouchEnd:function(t){wx.j("9Bi");var e=Math.abs(t.changedTouches[0].clientX-this.startX),a=Math.abs(t.changedTouches[0].clientY-this.startY);e>a&&a<300&&t.changedTouches[0].clientX<this.startX&&t.changedTouches[0].clientX-this.startX<=-28?this.showDeleteButton(t):this.hideDeleteButton(t)},handleDeleteProduct:function(t){wx.j("DHu");var e=t.currentTarget.dataset.productindex;this.deleteTravelCard(this.data.travelPlanList[e])}});
},{isPage:true,isComponent:true,currentFile:'pages/schedule/pages/travelLineList/travelLineList.js'});require("pages/schedule/pages/travelLineList/travelLineList.js");$gwx39_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx39_XC_9 || [];
function gz$gwx39_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx39_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx39_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isFinishLoading']])
Z([[7],[3,'cardList']])
Z([3,'smartTripId'])
Z([[7],[3,'item']])
Z([[7],[3,'addActionCode']])
Z([[7],[3,'addBtnStatus']])
Z([3,'onAddSchedule'])
Z([[7],[3,'checktripActionCode']])
Z([[7],[3,'isShowTraveler']])
Z([[7],[3,'isShowRealnameEntry']])
Z([[7],[3,'signatures']])
Z([[7],[3,'smartTripIds']])
Z([3,'3'])
})(__WXML_GLOBAL__.ops_cached.$gwx39_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx39_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx39_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx39_XC_9=true;
var x=['./pages/schedule/pages/shareList/shareList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx39_XC_9_1()
var oBJ=_n('perinfo-protect-float')
_(r,oBJ)
var xAJ=_v()
_(r,xAJ)
if(_oz(z,0,e,s,gg)){xAJ.wxVkey=1
var fCJ=_v()
_(xAJ,fCJ)
var cDJ=function(oFJ,hEJ,cGJ,gg){
var lIJ=_n('card-item')
_rz(z,lIJ,'cardData',3,oFJ,hEJ,gg)
_(cGJ,lIJ)
return cGJ
}
fCJ.wxXCkey=4
_2z(z,1,cDJ,e,s,gg,fCJ,'item','index','smartTripId')
}
var aJJ=_mz(z,'bottom-options',['addActionCode',4,'addBtnStatus',1,'bind:addschedule',2,'checktripActionCode',3,'isShowTraveler',4,'isShowRealnameEntry',5,'signatures',6,'smartTripIds',7,'theme',8],[],e,s,gg)
_(r,aJJ)
xAJ.wxXCkey=1
xAJ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx39_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx39_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/schedule/pages/shareList/shareList.wxml'] = [$gwx39_XC_9, './pages/schedule/pages/shareList/shareList.wxml'];else __wxAppCode__['pages/schedule/pages/shareList/shareList.wxml'] = $gwx39_XC_9( './pages/schedule/pages/shareList/shareList.wxml' );
	;__wxRoute = "pages/schedule/pages/shareList/shareList";__wxRouteBegin = true;__wxAppCurrentFile__="pages/schedule/pages/shareList/shareList.js";define("pages/schedule/pages/shareList/shareList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../../@babel/runtime/helpers/interopRequireDefault").default;require("../../../../@babel/runtime/helpers/Arrayincludes");var r=require("../../../../@babel/runtime/helpers/slicedToArray"),e=require("../../../../cwx/cwx.js"),d=require("../sendService.js"),t=(a(require("../dateUtils.js")),require("../../utils/util.js")),i=require("../../utils/actionCode"),s=require("../constant"),n=a(require("../../utils/CtsConstant"));(0,e.CPage)({pageId:"10650011693",checkPerformance:!0,locationInfo:{cityID:0},data:{headImageUrl:"",headCitys:"",cardList:[],smartTripIds:"",isShowTraveler:!1,fromUid:null,addActionCode:"c_alltrip_share_addtrip_click",checktripActionCode:"c_alltrip_share_checktrip_click",isShowRealnameEntry:!1,addBtnStatus:-1,isFinishLoading:!1,signatures:""},onLoad:function(a){this.setData({smartTripIds:a.smartTripIds,isShowTraveler:"1"===a.isShowTraveler,fromUid:a.uid,signatures:a.signatures}),e.cwx.startPullDownRefresh()},onPullDownRefresh:function(){var a=this;Promise.all([this.getSharedList(),this.getRealnameInfo()]).then((function(e){var d=r(e,2),t=d[0],s=d[1];wx.j("jjy");var n=t.map((function(a){return a.cardType}));(0,i.logExpose)({AC:"schedule_cardShare_page",EXT:{businessType:n.join(","),cardCount:null==t?void 0:t.length,ifCF:s,addButtonType:a.data.addBtnStatus}})})).catch((function(a){return console.log(a)}))},getSharedList:function(){var a=this;wx.j("gWY"),e.cwx.showLoading({title:"加载中",mask:!0});var r=(0,t.parseCardSignatures)(this.data.smartTripIds,this.data.signatures);return r.length||(e.cwx.stopPullDownRefresh(),this.setData({isFinishLoading:!0}),e.cwx.showModal({title:"提示",content:"当前链接已失效，为避免行程泄漏，请联系分享人升级app至最新版本后再次分享",showCancel:!1})),(0,d.shareListSearch)({smartTripIds:this.data.smartTripIds,fromUid:this.data.fromUid,signatures:r}).then((function(r){wx.j("Tli");var d=a.handleCardSource(r.cardList);return a.setData({headImageUrl:r.headImage||"",headCitys:d.citys,cardList:d.cards,addBtnStatus:r.buttonType,isFinishLoading:!0}),e.cwx.stopPullDownRefresh(),d.cards})).catch((function(r){wx.j("8HR"),e.cwx.stopPullDownRefresh(),a.setData({isFinishLoading:!0})})).finally((function(){wx.j("VXm"),e.cwx.hideLoading()}))},handleCardSource:function(a){var r=this;wx.j("fBa");var e=[];return{cards:(a||[]).map((function(a){wx.j("1vK");var d={smartTripId:a.smartTripId,cardIcon:a.cardIcon,cardType:a.cardType,cardSource:a.cardSource,timePoint:a.timePoint,startCityName:a.startCityName,endCityName:a.endCityName,displayedCityName:a.displayedCityName,isCommonCard:a.isCommonCard,flightCard:a.sharedFlightCard?a.sharedFlightCard.card:null,trainCard:a.sharedTrainCard?a.sharedTrainCard.card:null,carCard:a.sharedCarCard?a.sharedCarCard.card:null,selfDrivingCard:a.sharedSelfDrivingCard?a.sharedSelfDrivingCard.card:null,busCard:a.sharedBusCard?a.sharedBusCard.card:null,shipCard:a.sharedShipCard?a.sharedShipCard.card:null,hotelCard:a.sharedHotelCard?a.sharedHotelCard.card:null,bnbCard:a.sharedBnbCard?a.sharedBnbCard.card:null,customizedHotelCard:a.sharedCustomizedHotelCard?a.sharedCustomizedHotelCard.card:null,ticketCard:a.sharedTicketCard?a.sharedTicketCard.card:null,teamTourCard:a.sharedTeamTourCard?a.sharedTeamTourCard.card:null,ttdCard:a.sharedTtdCard?a.sharedTtdCard.card:null,wiFiCard:a.sharedWiFiCard?a.sharedWiFiCard.card:null,memoCard:a.sharedMemoCard?a.sharedMemoCard.card:null,calendarMemoCard:a.sharedCalendarMemoCard?a.sharedCalendarMemoCard.card:null,activityMemoCard:a.sharedActivityMemoCard?a.sharedActivityMemoCard.card:null,airportLoungeCard:a.sharedAirportLoungeCard?a.sharedAirportLoungeCard.card:null,cruiseCard:a.sharedCruiseCard?a.sharedCruiseCard.card:null,travelPlanCard:a.sharedTravelPlanCard?a.sharedTravelPlanCard:null,commonCard:a.sharedCommonCard?a.sharedCommonCard.card:null,sharedCard:!0,marginLeft:24,marginRight:24};return d.isShowTraveler=r.data.isShowTraveler,a.timePoint,n.default.IS_CHARTERED_PICK_DROP.includes(a.cardType)&&(d.isNewCarCard=!0),-1===e.indexOf(a.displayedCityName)&&e.push(a.displayedCityName),d})),citys:e.reduce((function(a,r){return wx.j("lGM"),a?a+"·"+r:a+r}),"")}},onShareAppMessage:function(a){var r=this;return"button"===a.from&&this.ubtTrace(102325,{actionCode:"c_alltrip_share_click",actionType:"click"}),{title:"行程信息",path:"/pages/schedule/pages/shareList/shareList?smartTripIds=".concat(this.data.smartTripIds,"&signatures=").concat(this.data.signatures),imageUrl:"https://pages.ctrip.com/schedule/photo/sku_wxshare_itinerary.png",success:function(a){wx.j("9p7"),(0,t.shareSuccess)(a,r)}}},getRealnameInfo:function(){var a=this;return wx.j("zAR"),(0,d.getAuthInfo)().then((function(r){var e,d;wx.j("KYc");var t=null===(e=r.userAuthInfo)||void 0===e?void 0:e.authFlag,i=null===(d=r.userAuthInfo)||void 0===d?void 0:d.cardType,s=0===t||3===t&&![2,7,8].includes(i);return a.setData({isShowRealnameEntry:s}),s})).catch((function(a){return console.log(a,999999)}))},onAddSchedule:function(){wx.j("NYs"),this.setData({addBtnStatus:s.SHARE_CARD_LIST_BUTTON.LOOK_MY_SCHEDULE})}});
},{isPage:true,isComponent:true,currentFile:'pages/schedule/pages/shareList/shareList.js'});require("pages/schedule/pages/shareList/shareList.js");