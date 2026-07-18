var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/hotVideo/components/commentInput/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/hotVideo/components/commentModal/_index.json'] = {"component":true,"usingComponents":{"bottomModal":"../../../../components/bottomModal/index","comment-input":"../commentInput/_index","reportModal":"../../../../components/reportModal/index"}};
		__wxAppCode__['pages/hotVideo/components/commentReply/_comment-reply.json'] = {"usingComponents":{"long-comment":"../../../movie/components/longComment/_index"}};
		__wxAppCode__['pages/hotVideo/index.json'] = {"navigationBarTitleText":"热门短视频","usingComponents":{}};
		__wxAppCode__['pages/hotVideo/play.json'] = {"navigationStyle":"custom","navigationBarTitleText":"热门短视频","usingComponents":{"customnavigation":"../../components/navigation/index","comment-modal":"./components/commentModal/_index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./pages/hotVideo/components/commentModal/_index.wxml"]=["./pages/hotVideo/components/commentReply/_comment-reply.wxml",];__WXML_DEP__["./pages/hotVideo/index.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/hotVideo/play.wxml"]=["./footer.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx41 || [];
__WXML_GLOBAL__.ops_set.$gwx41=z;
__WXML_GLOBAL__.ops_init.$gwx41=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx41();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/hotVideo/scripts/comment.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return function(){var r=e.apply(this,arguments);return new Promise((function(e,t){return function n(o,a){try{var u=r[o](a),s=u.value}catch(e){return void t(e)}if(!u.done)return Promise.resolve(s).then((function(e){n("next",e)}),(function(e){n("throw",e)}));e(s)}("next")}))}}function r(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=arguments[1];return e.isComShow=!r&&!e.isComShow,e}Object.defineProperty(exports,"__esModule",{value:!0}),exports.report=exports.deleteReply=exports.unApprove=exports.approve=exports.getComments=exports.createReply=void 0;var t,n=Object.assign||function(e){for(var r=1;r<arguments.length;r++){var t=arguments[r];for(var n in t)Object.prototype.hasOwnProperty.call(t,n)&&(e[n]=t[n])}return e};exports.createReply=(t=e(regeneratorRuntime.mark((function e(r){var t;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,o.prepareCommonParam)();case 2:return t=e.sent,e.abrupt("return",p.request().post("/sns/news/comment.json").query(n({},r,t)).header({token:(p.$user||{}).token,"content-type":"application/json"}).host("api").allowErrObj().end().then((function(e){return e.body})));case 4:case"end":return e.stop()}}),e,this)}))),function(e){return t.apply(this,arguments)}),exports.getComments=function(){var r=e(regeneratorRuntime.mark((function e(r){var t;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,o.prepareCommonParam)();case 2:return t=e.sent,e.abrupt("return",p.request().get("/sns/news/"+r.newsId+"/comments.json").query(n({},t,r)).header({token:(p.$user||{}).token,"content-type":"application/json"}).host("api").end().then((function(e){return e.body})));case 4:case"end":return e.stop()}}),e,this)})));return function(e){return r.apply(this,arguments)}}(),exports.approve=function(){var r=e(regeneratorRuntime.mark((function e(r){var t;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,o.prepareCommonParam)();case 2:return t=e.sent,e.abrupt("return",p.request().post("/sns/up/add.json").query(n({},t,r)).header({token:(p.$user||{}).token,"content-type":"application/json"}).host("api").end().then((function(e){return e.body})));case 4:case"end":return e.stop()}}),e,this)})));return function(e){return r.apply(this,arguments)}}(),exports.unApprove=function(){var r=e(regeneratorRuntime.mark((function e(r){var t;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,o.prepareCommonParam)();case 2:return t=e.sent,e.abrupt("return",p.request().post("/sns/up/remove.json").query(n({},r,{commonParams:t})).header({token:(p.$user||{}).token,"content-type":"application/json"}).host("api").end().then((function(e){return e.body})));case 4:case"end":return e.stop()}}),e,this)})));return function(e){return r.apply(this,arguments)}}(),exports.deleteReply=function(){var r=e(regeneratorRuntime.mark((function e(r){var t;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,o.prepareCommonParam)();case 2:return t=e.sent,e.abrupt("return",p.request().delete("/sns/news/comment/"+r+".json").query(n({commentId:r},t)).header({token:(p.$user||{}).token,"content-type":"application/json"}).host("api").end().then((function(e){return e.body})));case 4:case"end":return e.stop()}}),e,this)})));return function(e){return r.apply(this,arguments)}}(),exports.report=function(){var r=e(regeneratorRuntime.mark((function e(r){var t;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,o.prepareCommonParam)();case 2:return t=e.sent,e.abrupt("return",p.request().post("/sns/report.json").query(n({},r,t)).header({token:(p.$user||{}).token,"content-type":"application/json"}).host("api").end().then((function(e){return e.body})));case 4:case"end":return e.stop()}}),e,this)})));return function(e){return r.apply(this,arguments)}}();exports.formatComment=function(e){var r=e.author.avatarurl||s;return e.author.avatarurl=p.img(r,{w:60,h:60}),e.tm=new a.default(e.created).toString("T"),e.author.userLevel>0&&(e.author.levelpathBlack=u.levelNums["lv"+e.author.userLevel+"-blackfont"],e.author.levelpathWhite=u.levelNums["lv"+e.author.userLevel+"-whitefont"]),e},exports.setItemShareShow=r,exports.setShareShow=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments[1],n=arguments[2];return e&&e.map((function(e){return e.id===t?r(e,n):(e.isComShow=!1,e)}))};var o=require("../../../scripts/utils"),a=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../scripts/date2")),u=require("../../../scripts/icons"),s="https://p1.meituan.net/movie/657a4f30793555753aeb1fdda660d3c62409.png",p=getApp()}();
},{isPage:false,isComponent:false,currentFile:'pages/hotVideo/scripts/comment.js'});$gwx41_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx41_XC_0 || [];
function gz$gwx41_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx41_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx41_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'replyContent']],[[2,'>'],[[7],[3,'count']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx41_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx41_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx41_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx41_XC_0=true;
var x=['./pages/hotVideo/components/commentInput/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx41_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx41_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx41_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotVideo/components/commentInput/_index.wxml'] = [$gwx41_XC_0, './pages/hotVideo/components/commentInput/_index.wxml'];else __wxAppCode__['pages/hotVideo/components/commentInput/_index.wxml'] = $gwx41_XC_0( './pages/hotVideo/components/commentInput/_index.wxml' );
	;__wxRoute = "pages/hotVideo/components/commentInput/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotVideo/components/commentInput/_index.js";define("pages/hotVideo/components/commentInput/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("miniprogram-computed"),e=require("../../../movie/scripts/comment").formatWriteComment,i=getApp();i.MovieComponent({behaviors:[t],data:{isShowSend:!1,replyContent:"",placeholder:"友善发言是交流的起点",bottom:0,flag:!0,isShowShareButton:!1,wordsTip:"",isKeyboardFocus:!1},watch:{replyFocus:function(t){!1===t&&(this.bindblurTap(),this.setData({flag:!1}))}},properties:{ocm:{type:Object,value:{}},replyFocus:{type:Boolean,value:!1},tips:{type:String,value:""},isLogin:{type:Boolean,value:!1,observer:function(t){this.setData({isLogin:t})}}},methods:{txtChange:function(t){var e=t.detail.value;this.refreshStatus(e),this.setData({replyContent:e})},refreshStatus:function(t){var i=!!((t=e(t||""))&&t.length>=1);this.validate(t),this.setData({isTipCount:i})},validate:function(t){var e=500-t.length,i="还可以输入"+e+"字";0===e&&wx.showToast({title:"字数限制500字以内",icon:"none"}),this.setData({count:e,wordsTip:i})},bindblurTap:function(t){this.triggerEvent("reSetReply","input"),this.setData({isShowSend:!1,bottom:0,placeholder:"友善发言是交流的起点",isKeyboardFocus:!1})},keyboardShow:function(t){var e=t.detail.height,o=this.data.ocm,a=o.movieId,s=o.id;(this.data.flag||this.data.replyFocus)&&(e||(e=265),this.setData({bottom:e,isShowSend:!0,isKeyboardFocus:!0})),i.page().stats("b_lr3ws4kg",{movie_id:a,custom:{commentId:s}})},toggleEdit:function(){this.setData({replyFocus:!0})},saveReplyTap:function(){var t=this.data.isTipCount,e=i.page();t?(this.triggerEvent("saveReplyTap",this.data.replyContent),this.reSetReply()):(e.toast("内容不能为空"),this.reSetReply())},reSetReply:function(){this.setData({bottom:0,placeholder:"友善发言是交流的起点",replyFocus:!1,replyContent:"",isTipCount:!1,count:0})},toggleApprove:function(){this.triggerEvent("toggleApprove","testbox")},shareTap:function(){this.triggerEvent("shareTap")},closeTip:function(){this.data.isShowShareButton&&this.setData({isShowShareButton:!1})},replyScroll:function(){this.triggerEvent("toggleModalScroll")},shareCircle:function(t){var e=i.page();e&&e.shareCircle&&(this.closeTip(),e.shareCircle(t))}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/hotVideo/components/commentInput/_index.js'});require("pages/hotVideo/components/commentInput/_index.js");$gwx41_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx41_XC_1 || [];
function gz$gwx41_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx41_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx41_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeShare'])
Z([3,'bottomModal'])
Z([[7],[3,'isScrollToTop']])
Z([3,'closeCommentTip'])
Z([3,'doNothing'])
Z([3,'bottom-modal value'])
Z([3,'body'])
Z([[2,'!'],[[7],[3,'isNoComment']]])
Z([3,'bindscroll'])
Z([3,'nextPage'])
Z([1,true])
Z([3,'true'])
Z([[7],[3,'scrollTop']])
Z([a,[3,'height: '],[[7],[3,'height']],[3,'rpx;background:#fff']])
Z([3,'reply-container'])
Z([[2,'>'],[[6],[[7],[3,'comments']],[3,'length']],[1,0]])
Z([[7],[3,'comments']])
Z([3,'id'])
Z([[7],[3,'isLoadTemplate']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'ugcType',[1,1]]],[[8],'index',[[7],[3,'index']]]],[[8],'theme',[[7],[3,'theme']]]],[[8],'diy',[[7],[3,'diy']]]],[[8],'bid',[1,'c_mlu98pf7']]],[[8],'commentId',[[7],[3,'cid']]]],[[8],'userId',[[7],[3,'userId']]]])
Z([3,'reply'])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'comments']],[3,'length']]],[[2,'!'],[[7],[3,'isReplyListLoading']]]])
Z([[2,'&&'],[[7],[3,'hasMore']],[[2,'>'],[[6],[[7],[3,'comments']],[3,'length']],[1,0]]])
Z(z[18])
Z([3,'reSetReply'])
Z([3,'saveReplyTap'])
Z([3,'shareTap'])
Z([3,'toggleCmtApprove'])
Z([3,'toggleModalScroll'])
Z([[7],[3,'bottom']])
Z([3,'comment-input'])
Z([[6],[[7],[3,'ocm']],[3,'id']])
Z([[6],[[7],[3,'ocm']],[3,'likedByCurrentUser']])
Z([3,'commentInput'])
Z([[7],[3,'isLogin']])
Z([[7],[3,'ocm']])
Z([[7],[3,'replyFocus']])
Z([[7],[3,'placeholder']])
Z([3,'report'])
Z([[2,'||'],[[7],[3,'movieId']],[1,'']])
Z([[9],[[8],'video_id',[[7],[3,'videoId']]],[[8],'commentId',[[7],[3,'replyId']]]])
Z([[7],[3,'showReport']])
})(__WXML_GLOBAL__.ops_cached.$gwx41_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx41_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx41_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx41_XC_1=true;
var x=['./pages/hotVideo/components/commentModal/_index.wxml','../commentReply/_comment-reply.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx41_XC_1_1()
var oD=e_[x[0]].i
_ai(oD,x[1],e_,x[0],1,1)
var fE=_mz(z,'bottomModal',['catch:onMaskTap',0,'id',1,'isScrollToTop',1],[],e,s,gg)
var cF=_mz(z,'view',['catchtap',3,'catchtouchmove',1,'class',2,'slot',3],[],e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,7,e,s,gg)){hG.wxVkey=1
var oH=_n('view')
var oJ=_mz(z,'scroll-view',['scrollWithAnimation',-1,'catchscroll',8,'catchscrolltolower',1,'enableBackToTop',2,'scrollY',3,'scrollTop',4,'style',5],[],e,s,gg)
var aL=_n('view')
_rz(z,aL,'class',14,e,s,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,15,e,s,gg)){tM.wxVkey=1
var bO=_v()
_(tM,bO)
var oP=function(oR,xQ,fS,gg){
var hU=_v()
_(fS,hU)
if(_oz(z,18,oR,xQ,gg)){hU.wxVkey=1
var oV=_v()
_(hU,oV)
var cW=_oz(z,20,oR,xQ,gg)
var oX=_gd(x[0],cW,e_,d_)
if(oX){
var lY=_1z(z,19,oR,xQ,gg) || {}
var cur_globalf=gg.f
oV.wxXCkey=3
oX(lY,lY,oV,gg)
gg.f=cur_globalf
}
else _w(cW,x[0],1,906)
}
hU.wxXCkey=1
return fS
}
bO.wxXCkey=2
_2z(z,16,oP,e,s,gg,bO,'item','index','id')
}
var eN=_v()
_(aL,eN)
if(_oz(z,21,e,s,gg)){eN.wxVkey=1
}
tM.wxXCkey=1
eN.wxXCkey=1
_(oJ,aL)
var lK=_v()
_(oJ,lK)
if(_oz(z,22,e,s,gg)){lK.wxVkey=1
}
lK.wxXCkey=1
_(oH,oJ)
var cI=_v()
_(oH,cI)
if(_oz(z,23,e,s,gg)){cI.wxVkey=1
var aZ=_mz(z,'comment-input',['bind:reSetReply',24,'bind:saveReplyTap',1,'bind:shareTap',2,'bind:toggleApprove',3,'bind:toggleModalScroll',4,'bottom',5,'class',6,'data-cid',7,'data-likedbycurrentuser',8,'id',9,'isLogin',10,'ocm',11,'replyFocus',12,'tips',13],[],e,s,gg)
_(cI,aZ)
}
cI.wxXCkey=1
cI.wxXCkey=3
_(hG,oH)
}
else{hG.wxVkey=2
}
var t1=_mz(z,'reportModal',['bindreport',38,'movieId',1,'reportParam',2,'showReport',3],[],e,s,gg)
_(cF,t1)
hG.wxXCkey=1
hG.wxXCkey=3
_(fE,cF)
_(r,fE)
oD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx41_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx41_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotVideo/components/commentModal/_index.wxml'] = [$gwx41_XC_1, './pages/hotVideo/components/commentModal/_index.wxml'];else __wxAppCode__['pages/hotVideo/components/commentModal/_index.wxml'] = $gwx41_XC_1( './pages/hotVideo/components/commentModal/_index.wxml' );
	;__wxRoute = "pages/hotVideo/components/commentModal/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotVideo/components/commentModal/_index.js";define("pages/hotVideo/components/commentModal/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){if(Array.isArray(t)){for(var e=0,o=Array(t.length);e<t.length;e++)o[e]=t[e];return o}return Array.from(t)}var e=require("../../scripts/comment"),o=getApp();o.MovieComponent({properties:{movieId:{type:null,value:0},videoId:{type:Number,value:0},isLogin:{type:Boolean,value:!1,observer:function(t){this.setData({isLogin:t})}},pointIndex:{type:Number,value:0},commentUserId:{type:Number,value:0,observer:function(t){this.setData({isMineComment:!(!o.$user||o.$user.userId!==t)})}},tag:{type:String,value:""},isNeedScroll:{type:Boolean,value:!1},title:{type:String,value:"评论"},deleteCallback:{type:null,value:void 0}},data:{theme:o.$theme,userId:o.$user.userId,comments:[],ocm:{},total:0,limit:15,offset:0,hasMore:!0,replyFocus:!1,scrollTop:0,placeholder:"友善发言是交流的起点",isScrollToTop:!0,bottom:0,isLoadTemplate:!1,isReplyListLoading:!1,replyId:0,isNoComment:!1},ready:function(){this.setData({isLogin:!(!o.$user||!o.$user.token)}),this.getUserAvatar()},methods:{getUserAvatar:function(){var t=o.getUser(),e=o.getPropSafely("avatarUrl",t,this.data.avatar);e=o.img(e,42,42),this.userAvatar=e},initData:function(){this.setData({comments:[],total:0,limit:15,offset:0,hasMore:!0,replyFocus:!1,scrollTop:0,placeholder:"友善发言是交流的起点",isScrollToTop:!0,isLoadTemplate:!1,isReplyListLoading:!1,replyId:0,isNoComment:!1})},loadData:function(){this.initSys(),this.initData(),this.getComment()},initSys:function(){var t=this;o.systemInfo().then((function(e){var o=e.screenHeight*(750/e.windowWidth);t.setData({height:.7*o})}))},getComment:function(){var o=this,a=this.data,i=a.videoId,s=a.offset,n=a.limit;if(a.hasMore){var r={newsId:i,timestamp:(new Date).getTime(),offset:s,limit:n,objectType:1};(0,e.getComments)(r).then((function(a){var i=a.data,s=i.comments,n=i.paging;s=s.map((function(t){var o=(0,e.formatComment)(t);return o.refComment&&(o.refComment=(0,e.formatComment)(o.refComment)),o})),o.setData({comments:[].concat(t(o.data.comments),t(s)),hasMore:n.hasMore,total:n.total,ocm:{movieId:o.data.movieId}})})).catch((function(t){o.commentsError(),o.reportError(t)}))}},commentsError:function(){this.setData({isNoComment:!0})},handleBottomModalShow:function(){var t=o.page();this.loadData(),this.setData({isLoadTemplate:!0}),this.selectComponent("#bottomModal").showModal(),t&&t.viewReport()},closeBottomModal:function(){this.selectComponent("#bottomModal").hideModal()},reSetReply:function(t){this.setData({bottom:0,nick:"",placeholder:"友善发言是交流的起点",hideEditImg:!1,replyFocus:!1,replyContent:"",isTipCount:!1,count:0}),t&&"input"===t.detail||this.setData({id:0})},setShare:function(t,o){var a=this.data.comments;a=(0,e.setShareShow)(a,t,o),this.setData({comments:a})},toggleApproveCmt:function(t){var a=this;o.checkLogin({warn:"点赞前请先登录",success:function(){a.reSetReply();var o=t.currentTarget.dataset,i=o.id,s=o.approved,n=o.index,r=!s;r?(0,e.approve)({itemId:i,upType:"3"}):(0,e.unApprove)({itemId:i,upType:"3"});var c=a.data.comments[n];c.likedByCurrentUser=r,r&&(wx.vibrateShort({}),c.animation=!0),c.upCount+=r?1:-1,a.setData({comments:a.data.comments}),a.setShare(i,!0),a.shareTipClose()}})},toggleShowShare:function(t){this.reSetReply();var e=t.currentTarget.dataset.cid;this.setShare(e),this.shareTipClose(),this.closeTip=!1},closeCommentTip:function(){this.selectComponent("#comment")&&this.selectComponent("#comment").setShareStatus(!0),this.shareTipClose(),this.closeTip||(this.setShare("",!0),this.closeTip=!0)},report:function(t){var o=this,a=t.detail,i=this.data.replyId;(0,e.report)({targetId:i,type:3,reason:a}).then((function(t){wx.showToast({title:"感谢您的支持，我们会尽快处理您的举报",icon:"none"})})).catch((function(t){o.handleError(t)}))},shareTap:function(t){var e=this;this.reSetReply();var a=t.currentTarget.dataset,i=a.cid;"3"===a.tag&&o.checkLogin({success:function(){e.setShare(i),e.setData({showReport:!0,replyId:i})}})},closeShare:function(){this.closeCommentTip(),this.reSetReply(),this.selectComponent(".comment-input")&&this.selectComponent(".comment-input").reSetReply(),this.setData({isScrollToTop:!0,isLoadTemplate:!1})},shareTipClose:function(){var t=this.selectComponent("#commentInput");t&&t.closeTip()},toggleEdit:function(t){this.setData({replyFocus:!0})},hiddenKeyboard:function(t){this.setData({replyFocus:!1,bottom:0})},deleteReplyTap:function(t){var a=this,i=t.currentTarget.dataset.id;this.setShare(i,!0),o.page().dialog("提示","确定删除当前回复吗",(function(t,s){s.confirm&&(0,e.deleteReply)(i).then((function(t){o.page().toast("删除成功");var e=a.data.comments.filter((function(t){return t.id!==i}));a.setData({comments:e})})).catch((function(t){a.handleError(t)}))}))},replyTap:function(t){var e=t.currentTarget.dataset,o=e.id,a=e.nick,i=void 0===a?"":a,s=this.data,n=s.placeholder,r=s.movieId;n="@"+i,this.setData({ocm:{movieId:r,id:o},nick:i,id:o,placeholder:n,replyFocus:!0,replyContent:"",isTipCount:!1,count:0}),this.closeCommentTip()},saveReplyTap:function(t){var o=this,a=this.data,i=a.videoId,s=a.id,n=t.detail;n&&(this.reSetReply(),(0,e.createReply)({newsId:i,text:n,refId:s,objectType:"1"}).then((function(t){o.setData({scrollTop:0});var a=t.data;a&&a.comment?(wx.showToast({title:"发送成功",icon:"none"}),o.refreshReplyList((0,e.formatComment)(a.comment))):wx.showToast({title:"发送失败",icon:"none"})})).catch((function(t){o.handleError(t,"page")})))},refreshReplyList:function(e){this.setData({comments:[e].concat(t(this.data.comments)),bottom:0})},bindscroll:function(t){var e=this.data,o=e.replyFocus,a=e.bottom;t.detail.scrollTop<=0?this.setData({isScrollToTop:!0}):this.setData({isScrollToTop:!1}),!1===o&&0===a||this.setData({replyFocus:!1,bottom:0}),this.closeCommentTip()},nextPage:function(){this.getComment()}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/hotVideo/components/commentModal/_index.js'});require("pages/hotVideo/components/commentModal/_index.js");$gwx41_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx41_XC_2 || [];
function gz$gwx41_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx41_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx41_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'reply'])
Z([3,'main'])
Z([[2,'&&'],[[2,'!='],[[6],[[7],[3,'author']],[3,'levelpathBlack']],[1,'']],[[2,'>'],[[6],[[7],[3,'author']],[3,'userLevel']],[1,0]]])
Z([[7],[3,'refComment']])
Z([[2,'?:'],[[2,'!'],[[6],[[7],[3,'refComment']],[3,'deleted']]],[1,'replyTap'],[1,'']])
Z([3,'reply-info'])
Z([[6],[[7],[3,'refComment']],[3,'id']])
Z([[6],[[7],[3,'refComment']],[3,'nick']])
Z(z[0])
Z([3,'body'])
Z(z[3])
Z([3,'footer'])
Z([[7],[3,'ipLocName']])
Z([[2,'!'],[[7],[3,'diy']]])
Z([a,[3,'operate '],[[2,'?:'],[[2,'!'],[[7],[3,'isComShow']]],[1,'m-hide'],[1,'m-flex']]])
Z([[2,'==='],[[6],[[7],[3,'author']],[3,'id']],[[7],[3,'userId']]])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'author']],[3,'id']],[1,'']],[[2,'!='],[[6],[[7],[3,'author']],[3,'id']],[[7],[3,'userId']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx41_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx41_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx41_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx41_XC_2=true;
var x=['./pages/hotVideo/components/commentReply/_comment-reply.wxml'];d_[x[0]]={}
d_[x[0]]["reply"]=function(e,s,r,gg){
var z=gz$gwx41_XC_2_1()
var b=x[0]+':reply'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotVideo/components/commentReply/_comment-reply.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
var fE=_mz(z,'view',['catchtap',4,'class',1,'data-id',2,'data-nick',3,'data-type',4],[],e,s,gg)
var cF=_n('long-comment')
var hG=_n('view')
_rz(z,hG,'slot',9,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,10,e,s,gg)){oH.wxVkey=1
}
oH.wxXCkey=1
_(cF,hG)
_(fE,cF)
_(oD,fE)
}
var cI=_n('view')
_rz(z,cI,'class',11,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,12,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,13,e,s,gg)){lK.wxVkey=1
var aL=_n('view')
_rz(z,aL,'class',14,e,s,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,15,e,s,gg)){tM.wxVkey=1
}
var eN=_v()
_(aL,eN)
if(_oz(z,16,e,s,gg)){eN.wxVkey=1
}
tM.wxXCkey=1
eN.wxXCkey=1
_(lK,aL)
}
oJ.wxXCkey=1
lK.wxXCkey=1
_(oB,cI)
xC.wxXCkey=1
oD.wxXCkey=1
oD.wxXCkey=3
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx41_XC_2_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx41_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx41_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotVideo/components/commentReply/_comment-reply.wxml'] = [$gwx41_XC_2, './pages/hotVideo/components/commentReply/_comment-reply.wxml'];else __wxAppCode__['pages/hotVideo/components/commentReply/_comment-reply.wxml'] = $gwx41_XC_2( './pages/hotVideo/components/commentReply/_comment-reply.wxml' );
	$gwx41_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx41_XC_3 || [];
function gz$gwx41_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx41_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx41_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onPullDownRefresh'])
Z([3,'listScrollBottom'])
Z([3,'scroll-block panel-content'])
Z([[7],[3,'isRefresh']])
Z([3,'true'])
Z([3,'videoItem'])
Z([[7],[3,'videos']])
Z([3,'index'])
Z([3,'gotoPlay'])
Z([3,'hot-item'])
Z([[6],[[7],[3,'videoItem']],[3,'id']])
Z([[2,'&&'],[[6],[[7],[3,'videoItem']],[3,'tag']],[[6],[[6],[[7],[3,'videoItem']],[3,'tag']],[3,'content']]])
Z([[6],[[7],[3,'videoItem']],[3,'approve']])
Z(z[12])
Z([[6],[[7],[3,'paging']],[3,'hasMore']])
})(__WXML_GLOBAL__.ops_cached.$gwx41_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx41_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx41_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx41_XC_3=true;
var x=['./pages/hotVideo/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx41_XC_3_1()
var o4=e_[x[0]].j
var x5=_mz(z,'scroll-view',['refresherEnabled',-1,'bindrefresherrefresh',0,'bindscrolltolower',1,'class',1,'refresherTriggered',2,'scrollY',3],[],e,s,gg)
var f7=_v()
_(x5,f7)
var c8=function(o0,h9,cAB,gg){
var lCB=_mz(z,'view',['bindtap',8,'class',1,'data-video-id',2],[],o0,h9,gg)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,11,o0,h9,gg)){aDB.wxVkey=1
}
var tEB=_v()
_(lCB,tEB)
if(_oz(z,12,o0,h9,gg)){tEB.wxVkey=1
}
var eFB=_v()
_(lCB,eFB)
if(_oz(z,13,o0,h9,gg)){eFB.wxVkey=1
}
aDB.wxXCkey=1
tEB.wxXCkey=1
eFB.wxXCkey=1
_(cAB,lCB)
return cAB
}
f7.wxXCkey=2
_2z(z,6,c8,e,s,gg,f7,'videoItem','index','index')
var o6=_v()
_(x5,o6)
if(_oz(z,14,e,s,gg)){o6.wxVkey=1
}
o6.wxXCkey=1
_(r,x5)
_ic(x[1],e_,x[0],e,s,r,gg);
o4.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx41_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx41_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotVideo/index.wxml'] = [$gwx41_XC_3, './pages/hotVideo/index.wxml'];else __wxAppCode__['pages/hotVideo/index.wxml'] = $gwx41_XC_3( './pages/hotVideo/index.wxml' );
	;__wxRoute = "pages/hotVideo/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotVideo/index.js";define("pages/hotVideo/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){if(Array.isArray(t)){for(var e=0,o=Array(t.length);e<t.length;e++)o[e]=t[e];return o}return Array.from(t)}var e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var o=arguments[e];for(var i in o)Object.prototype.hasOwnProperty.call(o,i)&&(t[i]=o[i])}return t},o=require("../../scripts/utils"),i=require("../../scripts/movie"),a=getApp();a.MoviePage({data:{theme:a.$theme,videos:[],hotVideos:[],paging:{limit:15,offset:0,total:0},isRefresh:!1},onLoad:function(t){this.getHotVideos(),wx.setNavigationBarTitle({title:t.movieName})},onPullDownRefresh:function(){var t=this;this.setData({isRefresh:!0}),setTimeout((function(){return t.getHotVideos()}),500)},getHotVideos:function(){var s=this,r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:15,d=this.options.movieId,h=(0,o.prepareCommonParam)();(0,i.getHotVideosList)(e({},h,{movieId:d,offset:r,limit:n})).then((function(e){if(s.setData({isRefresh:!1}),e.success){var o=e.data,i=o.videos,n=void 0===i?[]:i,d=o.hotVideos,h=void 0===d?[]:d,v=e.paging;n.map((function(t){t.unit=t.approve&&t.approve>1e4?"万":"",t.unit&&(t.approve=(parseInt(10*t.approve/1e4)/10).toFixed(1))})),r?s.setData({videos:[].concat(t(s.data.videos),t(n)),paging:v}):s.setData({videos:n,hotVideos:h,paging:v},(function(){var t=a.rpx2px(1136);a.systemInfoSync().windowHeight>t&&v.hasMore&&s.listScrollBottom()}))}}))},gotoPlay:function(t){var e=t.currentTarget.dataset.videoId;a.hotVideosList=this.data.hotVideos,a.goto("/pages/hotVideo/play?videoId="+e+"&movieId="+this.data.movieId)},listScrollBottom:function(){var t=this.data.paging,e=t.hasMore,o=t.limit,i=t.offset;e?this.getHotVideos(i+o,o):(this.toast("已经到底啦~"),this.setData({hasMore:!1}))}})}();
},{isPage:true,isComponent:true,currentFile:'pages/hotVideo/index.js'});require("pages/hotVideo/index.js");$gwx41_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx41_XC_4 || [];
function gz$gwx41_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx41_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx41_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'border-left-color:'],[[6],[[7],[3,'navigation']],[3,'navigationTextStyle']],[3,';border-bottom-color:'],[[6],[[7],[3,'navigation']],[3,'navigationTextStyle']]])
Z([3,'customNavigtaion'])
Z([[6],[[7],[3,'navigation']],[3,'navigationBgColor']])
Z([1,false])
Z([[6],[[7],[3,'navigation']],[3,'navigationText']])
Z([a,[3,'color: '],z[0][2],[3,';']])
Z([3,'swipeFinish'])
Z([3,'bindSwipe'])
Z([3,'doubleTap'])
Z([3,'video-swiper'])
Z([[7],[3,'curVideoIndex']])
Z([3,'300'])
Z([[7],[3,'hotVideos']])
Z([3,'id_index'])
Z([[2,'||'],[[2,'||'],[[2,'=='],[[7],[3,'index']],[[7],[3,'curVideoIndex']]],[[2,'=='],[[7],[3,'index']],[[2,'-'],[[7],[3,'curVideoIndex']],[1,1]]]],[[2,'=='],[[7],[3,'index']],[[2,'+'],[[7],[3,'curVideoIndex']],[1,1]]]])
Z([[2,'=='],[[7],[3,'curVideoIndex']],[[7],[3,'index']]])
Z([3,'onTimeUpdate'])
Z([3,'video'])
Z(z[3])
Z([[2,'+'],[1,'video_'],[[7],[3,'index']]])
Z([[7],[3,'isMuted']])
Z(z[3])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'url']],[[6],[[7],[3,'item']],[3,'videoUrl']]])
Z([3,'info-wrapper'])
Z(z[20])
Z([[6],[[7],[3,'item']],[3,'movie']])
Z(z[25])
Z([[2,'!'],[[7],[3,'isPlaying']]])
Z([3,'commentBottomModal'])
Z([[7],[3,'isLogin']])
Z([[7],[3,'isNeedScroll']])
Z([[7],[3,'movieId']])
Z([[7],[3,'curVideoId']])
})(__WXML_GLOBAL__.ops_cached.$gwx41_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx41_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx41_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx41_XC_4=true;
var x=['./pages/hotVideo/play.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx41_XC_4_1()
var oHB=e_[x[0]].j
var xIB=_mz(z,'customnavigation',['showBackImage',-1,'backImageStyle',0,'id',1,'navBgColor',1,'navBgImage',2,'navigationText',3,'navigationTextStyle',4],[],e,s,gg)
_(r,xIB)
var oJB=_mz(z,'swiper',['vertical',-1,'bindanimationfinish',6,'bindchange',1,'bindtap',2,'class',3,'current',4,'duration',5],[],e,s,gg)
var fKB=_v()
_(oJB,fKB)
var cLB=function(oNB,hMB,cOB,gg){
var lQB=_v()
_(cOB,lQB)
if(_oz(z,14,oNB,hMB,gg)){lQB.wxVkey=1
var aRB=_mz(z,'video',['loop',-1,'autoplay',15,'bindtimeupdate',1,'class',2,'controls',3,'id',4,'muted',5,'showCenterPlayBtn',6,'src',7],[],oNB,hMB,gg)
var eTB=_n('view')
_rz(z,eTB,'class',23,oNB,hMB,gg)
var bUB=_v()
_(eTB,bUB)
if(_oz(z,24,oNB,hMB,gg)){bUB.wxVkey=1
}
var oVB=_v()
_(eTB,oVB)
if(_oz(z,25,oNB,hMB,gg)){oVB.wxVkey=1
}
var xWB=_v()
_(eTB,xWB)
if(_oz(z,26,oNB,hMB,gg)){xWB.wxVkey=1
}
bUB.wxXCkey=1
oVB.wxXCkey=1
xWB.wxXCkey=1
_(aRB,eTB)
var tSB=_v()
_(aRB,tSB)
if(_oz(z,27,oNB,hMB,gg)){tSB.wxVkey=1
}
tSB.wxXCkey=1
_(lQB,aRB)
}
lQB.wxXCkey=1
return cOB
}
fKB.wxXCkey=2
_2z(z,12,cLB,e,s,gg,fKB,'item','index','id_index')
_(r,oJB)
var oXB=_mz(z,'comment-modal',['id',28,'isLogin',1,'isNeedScroll',2,'movieId',3,'videoId',4],[],e,s,gg)
_(r,oXB)
_ic(x[1],e_,x[0],e,s,r,gg);
oHB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx41_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx41_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotVideo/play.wxml'] = [$gwx41_XC_4, './pages/hotVideo/play.wxml'];else __wxAppCode__['pages/hotVideo/play.wxml'] = $gwx41_XC_4( './pages/hotVideo/play.wxml' );
	;__wxRoute = "pages/hotVideo/play";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotVideo/play.js";define("pages/hotVideo/play.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,o){return function i(n,a){try{var r=e[n](a),s=r.value}catch(t){return void o(t)}if(!r.done)return Promise.resolve(s).then((function(t){i("next",t)}),(function(t){i("throw",t)}));t(s)}("next")}))}}function e(t,e,o){return e in t?Object.defineProperty(t,e,{value:o,enumerable:!0,configurable:!0,writable:!0}):t[e]=o,t}var o,i=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var o=arguments[e];for(var i in o)Object.prototype.hasOwnProperty.call(o,i)&&(t[i]=o[i])}return t},n=require("../../scripts/movie"),a=require("../../scripts/utils"),r=(o=a)&&o.__esModule?o:{default:o},s=getApp();s.MoviePage({val_cid:"c_movie_zhx1ys4s",data:{theme:s.$theme,navigation:{navigationText:"",navigationTextStyle:"#ffffff",navigationBgColor:"transparent"},hotVideos:[],curVideoIndex:0,curVideoId:null,isMuted:!0,animation:!1,isPlaying:!0,progress:0,DEFAULT_AVATAR:"https://p1.meituan.net/movie/657a4f30793555753aeb1fdda660d3c62409.png",toBottom:!1},onLoad:function(t){var e=this;wx.setNavigationBarColor({fontColor:"#ffff",backgroundColor:"transparent"}),this.setData({navigation:{navigationText:"",navigationTextStyle:"#ffffff",navigationBgColor:"transparent"},movieId:t.movieId});var o=t.videoId,i=void 0===o?0:o;if("share"===t.from)this.isShare=!0,this.setData({hotVideos:[{id:i}],curVideoIndex:0,curVideoId:i,toBottom:!0},(function(){e.getVideoInfo(i,0)}));else{this.isShare=!1;var n=s.hotVideosList;if(n&&n.length>0){for(var a=n.findIndex((function(t){return t.id==i})),r=0;r<n.length;r++)n[r].id_index=n[r].id+"_"+r;this.setData({hotVideos:n,curVideoIndex:a>0?a:0,curVideoId:i,toBottom:a===n.length-1},(function(){e.getVideoInfo(i,a>0?a:0)}))}else this.toast("“喵~好像哪里出错了唉...")}this.options=t},onShow:function(){var t=this,e=this.options,o=e.videoId,i=void 0===o?0:o;"share"!==e.from||this.data.hotVideos[0]&&this.data.hotVideos[0].id===i||(this.isShare=!0,this.setData({hotVideos:[{id:i}],curVideoIndex:0,curVideoId:i,toBottom:!0},(function(){t.getVideoInfo(i,0)}))),wx.createVideoContext("video_"+this.data.curVideoIndex).play(),this.setData({isPlaying:!0})},onUnload:function(){this.timer&&clearTimeout(this.timer)},disableClick:function(){},onShareAppMessage:function(){var t=this.data,e=t.hotVideos,o=t.curVideoIndex,i=t.curVideoId;return{title:e[o].smallShareTitle,imageUrl:e[o].smallShareIcon,path:r.default.forwardShareURL("pages/hotVideo/play?videoId="+i+"&from=share")}},formatCount:function(t){return t>9999999?"999.9万":t>9999?(parseInt(10*t/1e4)/10).toFixed(1)+"万":String(t>0?t:"")},getVideoInfo:function(t,o){var a=this,r=t||this.options.videoId;(0,n.getVideoDetail)(r).then((function(t){if(t&&t.success){var n,s=t.data,d=s.approve,u=s.comment,c=s.wxShareCount;t.data.approveCount=a.formatCount(d),t.data.comment=a.formatCount(u),t.data.wxShareCount=a.formatCount(c),a.setData((e(n={},"hotVideos["+o+"]",i({},t.data,{id_index:t.data.id+"_"+o})),e(n,"curVideoId",r),n))}else a.toast("“喵~好像哪里出错了唉...")})).catch((function(){a.toast("“喵~好像哪里出错了唉...")}))},swipeFinish:function(t){var e=t.detail.current;if(!this.isShare)return this.data.toBottom&&e===this.data.hotVideos.length-1?void this.toast("已经到底啦~"):void(e===this.data.hotVideos.length-1?this.setData({toBottom:!0}):this.setData({toBottom:!1}))},bindSwipe:function(t){var e=t.detail,o=e.current,i=e.currentItemId,n=wx.createVideoContext("video_"+o);wx.createVideoContext("video_"+this.data.curVideoIndex).pause(),n.seek(0),n.play(),this.setData({curVideoIndex:o,curVideoId:this.data.hotVideos[o].id,isPlaying:!0}),this.getVideoInfo(i,o)},doubleTap:function(t){var e=this;this.now=t.timeStamp,this.delta=this.now-(this.last||this.now),this.last=this.now,this.timer||(this.timer=setTimeout((function(){if(clearTimeout(e.timer),e.timer=null,e.isDoubleTap=e.delta>0&&e.delta<=250,e.isDoubleTap){var t=e.data;t.hotVideos[t.curVideoIndex].isApprove||e.bindApprove()}else e.data.isPlaying?(wx.createVideoContext("video_"+e.data.curVideoIndex).pause(),e.setData({isPlaying:!1})):(wx.createVideoContext("video_"+e.data.curVideoIndex).play(),e.setData({isPlaying:!0}))}),280))},bindApprove:function(){var o=this;return t(regeneratorRuntime.mark((function n(){var a,d,u,c,h,f,p,v,l,m;return regeneratorRuntime.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:a=o.data,d=a.hotVideos,u=a.curVideoIndex,c=d[u],h=c.id,f=c.feedType,p=c.isApprove,v=c.approve,l=s.page(),m=l?"/"+l.route+(l.options?"?"+s.queryStringify(l.options):""):"",s.checkLogin({success:function(){var n=t(regeneratorRuntime.mark((function t(){var n,a,d;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,r.default.prepareCommonParam();case 2:n=t.sent,a=i({},n,{videoId:h,feedType:f,approved:p?0:1}),d=p?v-1:v+1,p?s.request().delete("/review/pgc/video/approve.json").query(a).host("api").end().then((function(){var t;o.setData((e(t={},"hotVideos["+u+"].isApprove",!1),e(t,"hotVideos["+u+"].approve",d),e(t,"hotVideos["+u+"].approveCount",o.formatCount(d)),t))})).catch((function(t){o.toast("“喵~好像哪里出错了唉..."),o.reportError(t)})):s.request().post("/review/pgc/video/approve.json").header({"content-type":"application/x-www-form-urlencoded"}).send(a).host("api").end().then((function(){var t;o.setData((e(t={animation:!0},"hotVideos["+u+"].isApprove",!0),e(t,"hotVideos["+u+"].approve",d),e(t,"hotVideos["+u+"].approveCount",o.formatCount(d)),t),(function(){setTimeout((function(){o.setData({animation:!1})}),800)}))})).catch((function(t){o.toast("“喵~好像哪里出错了唉..."),o.reportError(t)}));case 6:case"end":return t.stop()}}),t,o)})));return function(){return n.apply(this,arguments)}}(),fail:function(){m?s.goto(m,!0):s.goto(-1)}});case 5:case"end":return n.stop()}}),n,o)})))()},bindComment:function(t){this.selectComponent("#commentBottomModal").handleBottomModalShow()},openSound:function(){this.setData({isMuted:!1})},onTimeUpdate:function(t){var e=t.detail,o=e.currentTime/e.duration*100;this.setData({progress:o})},viewMovieDetail:function(t){var e=t.currentTarget.dataset.movieId;s.goto("/pages/movie/movie?movieId="+e)},buyTicket:function(t){var e=t.currentTarget.dataset.movieId;s.goto("/pages/cinemasub/movie?movieId="+e)},wantToWatch:function(t){var o=this,i=this.data,a=i.hotVideos,r=i.curVideoIndex,d=a[r].movie,u=void 0===d?{}:d,c=u.movieId,h=u.showst,f=u.wishst,p="post";1==f&&(p="delete"),s.checkLogin({success:function(){(0,n.movieWish)({method:p,movieId:c,type:1==f?0:1,showst:h}).then((function(t){t&&(o.setData(e({},"hotVideos["+r+"].movie.wishst",1==f?0:1)),wx.showToast({title:"delete"===p?"已取消想看":"已想看",icon:"none"}))})).catch((function(t){o.reportError(t)}))}})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/hotVideo/play.js'});require("pages/hotVideo/play.js");