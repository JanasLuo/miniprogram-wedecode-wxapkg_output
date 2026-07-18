var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/packageA/add/index.json'] = {"navigationBarTitleText":"聊赛室","usingComponents":{"i-toast":"../../../dist/toast/index","i-button":"../../../dist/button/index","i-modal":"../../../dist/modal/index","i-message":"../../../dist/message/index","i-tag":"../../../dist/tag/index","i-switch":"../../../dist/switch/index","i-cell":"../../../dist/cell/index","i-drawer":"../../../dist/drawer/index","i-icon":"../../../dist/icon/index","i-input":"../../../dist/input/index","mp-emoji":"../../../dist/emoji/index"}};
		__wxAppCode__['pages/packageA/addShowOff/index.json'] = {"navigationBarTitleText":"聊赛室","usingComponents":{"i-toast":"../../../dist/toast/index","i-button":"../../../dist/button/index","i-modal":"../../../dist/modal/index","i-message":"../../../dist/message/index","i-tag":"../../../dist/tag/index","i-switch":"../../../dist/switch/index","i-cell":"../../../dist/cell/index","i-drawer":"../../../dist/drawer/index","i-icon":"../../../dist/icon/index","i-input":"../../../dist/input/index","mp-emoji":"../../../dist/emoji/index"}};
		__wxAppCode__['pages/packageA/article/index.json'] = {"navigationBarTitleText":"聊赛室","usingComponents":{"i-toast":"../../../dist/toast/index","i-modal":"../../../dist/modal/index","i-button":"../../../dist/button/index","i-load-more":"../../../dist/load-more/index","i-message":"../../../dist/message/index","i-tabs":"../../../dist/tabs/index","i-tab":"../../../dist/tab/index","i-action-sheet":"../../../dist/action-sheet/index","i-icon":"../../../dist/icon/index","i-input-number":"../../../dist/input-number/index","mp-emoji":"../../../dist/emoji/index"}};
		__wxAppCode__['pages/packageA/circle_info/index.json'] = {"navigationBarTitleText":"网友圈","enablePullDownRefresh":true,"usingComponents":{"i-toast":"../../../dist/toast/index","i-row":"../../../dist/row/index","i-col":"../../../dist/col/index","i-tabs":"../../../dist/tabs/index","i-tab":"../../../dist/tab/index","i-icon":"../../../dist/icon/index","i-load-more":"../../../dist/load-more/index","i-tag":"../../../dist/tag/index","i-action-sheet":"../../../dist/action-sheet/index","mp-emoji":"../../../dist/emoji/index"}};
		__wxAppCode__['pages/packageA/clubActivecircle_info/index.json'] = {"enablePullDownRefresh":true,"usingComponents":{"i-toast":"../../../dist/toast/index","i-row":"../../../dist/row/index","i-col":"../../../dist/col/index","i-tabs":"../../../dist/tabs/index","i-tab":"../../../dist/tab/index","i-icon":"../../../dist/icon/index","i-load-more":"../../../dist/load-more/index","i-tag":"../../../dist/tag/index","i-action-sheet":"../../../dist/action-sheet/index","mp-emoji":"../../../dist/emoji/index"}};
		__wxAppCode__['pages/packageA/clubcircle_info/index.json'] = {"enablePullDownRefresh":true,"usingComponents":{"i-toast":"../../../dist/toast/index","i-row":"../../../dist/row/index","i-col":"../../../dist/col/index","i-tabs":"../../../dist/tabs/index","i-tab":"../../../dist/tab/index","i-icon":"../../../dist/icon/index","i-load-more":"../../../dist/load-more/index","i-tag":"../../../dist/tag/index","i-action-sheet":"../../../dist/action-sheet/index","mp-emoji":"../../../dist/emoji/index"}};
		__wxAppCode__['pages/packageA/showOff/index.json'] = {"navigationBarTitleText":"网友圈","usingComponents":{"mp-emoji":"../../../dist/emoji/index"}};
		__wxAppCode__['pages/packageA/showOff_article/index.json'] = {"navigationBarTitleText":"聊赛室","usingComponents":{"i-toast":"../../../dist/toast/index","i-modal":"../../../dist/modal/index","i-button":"../../../dist/button/index","i-load-more":"../../../dist/load-more/index","i-message":"../../../dist/message/index","i-tabs":"../../../dist/tabs/index","i-tab":"../../../dist/tab/index","i-action-sheet":"../../../dist/action-sheet/index","i-icon":"../../../dist/icon/index","i-input-number":"../../../dist/input-number/index","mp-emoji":"../../../dist/emoji/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};;var __LAZY_CODE_LOADING_CHUNK_MAP__=__LAZY_CODE_LOADING_CHUNK_MAP__||{};[['pages/packageA/chunk_0',['pages/packageA/add/index',]],['pages/packageA/chunk_1',['pages/packageA/addShowOff/index',]],['pages/packageA/chunk_2',['pages/packageA/article/index',]],['pages/packageA/chunk_3',['pages/packageA/circle_info/index',]],['pages/packageA/chunk_4',['pages/packageA/clubActivecircle_info/index',]],['pages/packageA/chunk_5',['pages/packageA/clubcircle_info/index',]],['pages/packageA/chunk_6',['pages/packageA/showOff/index',]],['pages/packageA/chunk_7',['pages/packageA/showOff_article/index',]],].forEach(function(a){(a[1]||[]).forEach(function(b){__LAZY_CODE_LOADING_CHUNK_MAP__[b]=__LAZY_CODE_LOADING_CHUNK_MAP__[b]||a[0]||''});});/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0 || [];
__WXML_GLOBAL__.ops_set.$gwx0=z;
__WXML_GLOBAL__.ops_init.$gwx0=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx0();$gwx0_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_0 || [];
function gz$gwx0_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'hideAllPanel'])
Z([3,'padding:30rpx;'])
Z([[2,'=='],[[6],[[7],[3,'copyright']],[3,'title_input_arbor']],[1,1]])
Z([[2,'=='],[[7],[3,'is_vip']],[1,1]])
Z([[7],[3,'get_hidden']])
Z([[2,'=='],[[7],[3,'fa_type']],[1,0]])
Z([[7],[3,'img_botton']])
Z([[2,'=='],[[7],[3,'fa_type']],[1,2]])
Z([[2,'&&'],[[2,'!='],[[7],[3,'file']],[1,'']],[[7],[3,'get_hidden']]])
Z([3,'handleClose'])
Z([3,'handleOk'])
Z([[7],[3,'visible2']])
Z(z[9])
Z(z[10])
Z([[7],[3,'visible_pos']])
Z([[7],[3,'text_color']])
Z(z[15])
Z([3,'toast'])
Z([3,'toggleLeft'])
Z([3,'left'])
Z([[7],[3,'showLeft']])
Z([3,'container'])
Z([[2,'=='],[[6],[[7],[3,'navRightItems']],[3,'length']],[1,0]])
Z(z[22])
Z([3,'lower'])
Z([3,'nav_right'])
Z([3,'true'])
Z([3,'rightIndex'])
Z([[7],[3,'navRightItems']])
Z([3,'r_index'])
Z([3,'select_qq_id'])
Z([3,'weui-cell'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[6],[[7],[3,'item']],[3,'realm_name']])
Z([3,'padding:0;margin:10px 0 25px 0;'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'attention']],[1,1]])
Z([[7],[3,'di_msg']])
Z([1,false])
Z([3,'没有更多了'])
Z([3,'message'])
Z([3,'deleteEmoji'])
Z([3,'insertEmoji'])
Z([3,'submit'])
Z([3,'mp-emoji'])
Z([[7],[3,'emojiSource']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_0=true;
var x=['./pages/packageA/add/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_0_1()
var oB=_n('view')
_rz(z,oB,'catchtap',0,e,s,gg)
var fE=_n('view')
_rz(z,fE,'style',1,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,2,e,s,gg)){cF.wxVkey=1
var oJ=_v()
_(cF,oJ)
if(_oz(z,3,e,s,gg)){oJ.wxVkey=1
}
oJ.wxXCkey=1
}
var hG=_v()
_(fE,hG)
if(_oz(z,4,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(fE,oH)
if(_oz(z,5,e,s,gg)){oH.wxVkey=1
var lK=_v()
_(oH,lK)
if(_oz(z,6,e,s,gg)){lK.wxVkey=1
}
lK.wxXCkey=1
}
var cI=_v()
_(fE,cI)
if(_oz(z,7,e,s,gg)){cI.wxVkey=1
var aL=_v()
_(cI,aL)
if(_oz(z,8,e,s,gg)){aL.wxVkey=1
}
aL.wxXCkey=1
}
cF.wxXCkey=1
hG.wxXCkey=1
oH.wxXCkey=1
cI.wxXCkey=1
_(oB,fE)
var tM=_mz(z,'i-modal',['bind:cancel',9,'bind:ok',1,'visible',2],[],e,s,gg)
_(oB,tM)
var eN=_mz(z,'i-modal',['bind:cancel',12,'bind:ok',1,'visible',2],[],e,s,gg)
_(oB,eN)
var xC=_v()
_(oB,xC)
if(_oz(z,15,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,16,e,s,gg)){oD.wxVkey=1
}
var bO=_n('i-toast')
_rz(z,bO,'id',17,e,s,gg)
_(oB,bO)
var oP=_mz(z,'i-drawer',['bind:close',18,'mode',1,'visible',2],[],e,s,gg)
var xQ=_n('view')
_rz(z,xQ,'class',21,e,s,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,22,e,s,gg)){oR.wxVkey=1
}
var fS=_v()
_(xQ,fS)
if(_oz(z,23,e,s,gg)){fS.wxVkey=1
}
var cT=_mz(z,'scroll-view',['bindscrolltolower',24,'class',1,'scrollY',2],[],e,s,gg)
var oV=_v()
_(cT,oV)
var cW=function(lY,oX,aZ,gg){
var e2=_mz(z,'view',['catchtap',30,'class',1,'data-id',2,'data-name',3,'style',4],[],lY,oX,gg)
var b3=_v()
_(e2,b3)
if(_oz(z,35,lY,oX,gg)){b3.wxVkey=1
}
b3.wxXCkey=1
_(aZ,e2)
return aZ
}
oV.wxXCkey=2
_2z(z,28,cW,e,s,gg,oV,'item','rightIndex','r_index')
var hU=_v()
_(cT,hU)
if(_oz(z,36,e,s,gg)){hU.wxVkey=1
var o4=_mz(z,'i-load-more',['loading',37,'tip',1],[],e,s,gg)
_(hU,o4)
}
hU.wxXCkey=1
hU.wxXCkey=3
_(xQ,cT)
oR.wxXCkey=1
fS.wxXCkey=1
_(oP,xQ)
_(oB,oP)
var x5=_n('i-message')
_rz(z,x5,'id',39,e,s,gg)
_(oB,x5)
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
var o6=_mz(z,'mp-emoji',['catchdelemoji',40,'catchinsertemoji',1,'catchsend',2,'class',3,'source',4],[],e,s,gg)
_(r,o6)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/packageA/add/index.wxml'] = [$gwx0_XC_0, './pages/packageA/add/index.wxml'];else __wxAppCode__['pages/packageA/add/index.wxml'] = $gwx0_XC_0( './pages/packageA/add/index.wxml' );
	;__wxRoute = "pages/packageA/add/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/packageA/add/index.js";define("pages/packageA/add/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),a=wx.getRecorderManager(),e=(wx.createInnerAudioContext(),require("../../../utils/wxParse/wxParse"),require("../../../utils/http")),i="",o=require("../../../dist/base/index").$Toast;Page({data:{address_latitude:"",address_longitude:"",is_position:!1,position:"",position_name:"",is_open:!1,fa_type:0,is_submit:!1,visible2:!1,text_color:!1,get_hidden:!0,actions4:[{color:"#2ae0c8"},{color:"#a2e1d4"},{color:"#acf6ef"},{color:"#cbf5fb"},{color:"#bdf3d4"},{color:"#e6e2c3"},{color:"#e3c887"},{color:"#fad8be"},{color:"#fbb8ac"},{color:"#fe6673"},{color:"#D24D57"},{color:"#EB7347"},{color:"#FC9D99"},{color:"#26A65B"},{color:"#AEDD81"},{color:"#84AF9B"},{color:"#00CCFF"},{color:"#D0D0D0"},{color:"#2C3E50"},{color:"#000000"}],isIpx:t.globalData.isIpx,nvabarData:{},file:"",file_ss:0,scope_record:!0,text:"",is_title:!1,title_color:"#000000",img_arr:[],img_length:9,img_botton:!0,is_vip:0,check_fa_class:!1,showLeft:!1,navLeftItems:[],navRightItems:[],curNav:-1,di_msg:!0,page:1,version:1,title_arbor:1,lineHeight:24,functionShow:!1,emojiShow:!1,comment:"",focus:!1,cursor:0,_keyboardShow:!1,emojiSource:"",parsedComment:[],isHuiFu:!1,textShow:!1},onLoad:function(a){wx.setNavigationBarTitle({title:"发布到"+a.name}),this.setData({copyright:t.globalData.copyright,design:t.globalData.design,height:t.globalData.height,fa_type:a.type,fa_class:a.fa_class,jid:a.jid,title:"发布到"+a.name,title_arbor:t.globalData.copyright.title_arbor,nvabarData:{showCapsule:!0,height:2*t.globalData.height+20},sid:a.sid}),this.get_user_info(),2==a.type&&this.setData({is_title:!0}),0==a.fa_class&&this.setData({check_fa_class:!0}),this.get_user_vip(),this.get_left_needle(),this.get_right_item(),this.get_diy();var e=this.selectComponent(".mp-emoji");this.emojiNames=e.getEmojiNames(),this.parseEmoji=e.parseEmoji},onChangePosition:function(t){var a=this,e=t.detail;this.setData({is_position:e.value}),1==e.value&&wx.chooseLocation({success:function(t){a.setData({position:t.address,position_name:t.name,address_latitude:t.latitude,address_longitude:t.longitude,ppooss:t.name+"-"+t.address})},fail:function(t){"chooseLocation:fail cancel"!=t.errMsg?a.setData({visible_pos:!0,is_position:!1}):a.setData({is_position:!1})}})},get_diy:function(){var a=t.api_root+"User/get_diy",i=this,o=t.getCache("userinfo"),s=new Object;s.token=t.globalData.token,s.openid=t.globalData.openid,s.uid=o.uid,s.much_id=t.siteInfo.uniacid,s.version=t.version,e.POST(a,{params:s,success:function(t){i.setData({version:t.data.version,open_file:t.data.open_file})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},select_qq_id:function(t){this.setData({title:"发布到"+t.currentTarget.dataset.name,showLeft:!this.data.showLeft,fa_class:t.currentTarget.dataset.id,get_hidden:!this.data.get_hidden})},toggleLeft:function(){this.setData({showLeft:!this.data.showLeft,get_hidden:1!=this.data.get_hidden})},lower:function(){this.setData({page:this.data.page+1}),0<this.data.curNav&&this.get_right_item()},get_left_needle:function(){var a=this,i=(t.getCache("userinfo"),new Object);i.token=t.globalData.token,i.openid=t.globalData.openid,i.much_id=t.siteInfo.uniacid;var s=t.api_root+"User/get_left_needle";e.POST(s,{params:i,success:function(t){"success"==t.data.status?a.setData({navLeftItems:t.data.info}):o({content:t.data.msg})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},get_right_item:function(){var a=this,i=t.getCache("userinfo"),s=new Object;s.token=t.globalData.token,s.openid=t.globalData.openid,s.uid=i.uid,s.much_id=t.siteInfo.uniacid,s.get_id=a.data.curNav,s.cat_add=1,s.page=a.data.page;var n=t.api_root+"User/get_right_needle",c=a.data.navRightItems;e.POST(n,{params:s,success:function(t){if("success"==t.data.status){for(var e=0;e<t.data.info.length;e++)c.push(t.data.info[e]);a.setData({navRightItems:c})}else o({content:t.data.msg})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},get_user_info:function(){var a=t.api_root+"User/get_user_info",i=this,s=(t.getCache("userinfo"),new Object);s.token=t.globalData.token,s.openid=t.globalData.openid,e.POST(a,{params:s,success:function(t){"success"==t.data.status?i.setData({user_info:t.data.info}):o({content:t.data.msg})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},get_user_vip:function(){var a=this,i=t.getCache("userinfo"),o=new Object;o.token=t.globalData.token,o.openid=t.globalData.openid,o.much_id=t.siteInfo.uniacid,o.uid=i.uid;var s=t.api_root+"User/check_user_vip";e.POST(s,{params:o,success:function(t){a.setData({is_vip:t.data})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},submit:function(){t.getCache("userinfo");if(t.globalData.token){if(0==this.data.fa_class)return o({content:"请选择发布的"+this.data.design.landgrave}),void this.setData({showLeft:!0,get_hidden:!1});wx.showLoading({title:"正在发布...",mask:!0});var a=this;a.setData({is_submit:!0});var e=t.getCache("userinfo"),i=new Object;return 2!=this.data.fa_type&&""==this.data.text&&0==this.data.img_arr.length?(o({content:"内容不能为空"}),wx.hideLoading(),void a.setData({is_submit:!1})):(i.color=this.data.title_color,i.content=this.data.text,i.img_arr=this.data.img_arr,i.uid=e.uid,i.token=t.globalData.token,i.openid=t.globalData.openid,i.is_open=0==this.data.is_open?1:0,i.type=this.data.fa_type,i.fa_class=this.data.fa_class,i.mch_id=t.siteInfo.uniacid,i.file_ss=this.data.file_ss,i.version=t.version,i.position_name=this.data.position_name,i.position=this.data.position,i.address_latitude=this.data.address_latitude,i.address_longitude=this.data.address_longitude,2==this.data.fa_type&&""==this.data.file?(wx.showToast({title:"请添加视频",icon:"none",duration:2e3}),wx.hideLoading(),void a.setData({is_submit:!1})):void(1==this.data.fa_type||2==this.data.fa_type?wx.uploadFile({url:t.api_root+"User/img_upload",filePath:a.data.file,name:"sngpic",formData:{token:t.globalData.token,openid:t.globalData.openid,much_id:t.siteInfo.uniacid},header:{"Content-Type":"multipart/form-data"},success:function(t){var e=JSON.parse(t.data);i.jid=a.data.jid,i.user_file=e.url,a.add_submit(i)},fail:function(t){wx.showToast({title:"上传错误！",icon:"none",duration:2e3}),wx.hideLoading(),a.setData({is_submit:!1})}}):(i.user_file="",i.jid=a.data.jid,a.add_submit(i),wx.hideLoading())))}wx.navigateTo({url:"/pages/author/index?type=2&&id="+this.data.sid})},add_submit:function(a){var i=this,o=t.api_root+"User/add_circle";e.POST(o,{params:a,success:function(t){"success"==t.data.status?(wx.hideLoading(),t.data.num?wx.showToast({title:"发布成功，获得"+t.data.num+"积分",icon:"none",duration:2e3}):wx.showToast({title:"发布成功",icon:"none",duration:2e3})):(i.setData({is_submit:!1}),wx.showToast({title:"发布失败！",icon:"none",duration:2e3})),setTimeout((function(){wx.navigateBack({delta:1})}),1500)},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},onChange:function(t){var a=t.detail;this.setData({is_open:a.value})},hideModal:function(){this.setData({text_color:!1,get_hidden:!0})},color_select:function(){this.setData({text_color:!0,get_hidden:!1})},handleClick4:function(t){var a=t.currentTarget.dataset.index;this.setData({text_color:!1,get_hidden:!0,title_color:this.data.actions4[a].color})},set_title:function(){this.data.is_title?this.setData({is_title:!1}):this.setData({is_title:!0})},add_video:function(){console.log("add_video");var t=this;wx.chooseVideo({sourceType:["album","camera"],maxDuration:t.data.copyright.video_setting,compressed:!0,success:function(a){wx.hideLoading(),t.data.copyright.video_setting<a.duration?o({content:"视频最长为"+t.data.copyright.video_setting+"秒！请重新上传"}):t.setData({file:a.tempFilePath})},fail:function(t){console.log(t)}})},get_text_len:function(t){var a=t.detail.value;this.setData({text:a})},stop:function(){var t=this,e=this;a.stop(),a.onStop((function(a){t.tempFilePath=a.tempFilePath,e.setData({file:a.tempFilePath}),clearInterval(i),i=""}))},handleClose:function(){this.setData({visible2:!1,visible_pos:!1})},handleOk:function(){wx.openSetting(),this.setData({visible2:!1,visible_pos:!1})},chooseImage:function(){var a=this,e=(t.getCache("userinfo"),t.api_root+"User/img_upload");wx.chooseImage({count:a.data.img_length,sizeType:["compressed"],sourceType:["album","camera"],success:function(i){wx.showLoading({title:"上传中...",mask:!0});var s=i.tempFilePaths;a.setData({img_length:a.data.img_length-s.length}),a.data.img_length<=0&&a.setData({img_botton:!1});for(var n=0,c=s.length;n<c;n++)wx.uploadFile({url:e,filePath:s[n],name:"sngpic",formData:{token:t.globalData.token,openid:t.globalData.openid,much_id:t.siteInfo.uniacid},header:{"Content-Type":"multipart/form-data"},success:function(t){var e=JSON.parse(t.data);"error"==e.status?o({content:e.msg}):(a.setData({img_arr:a.data.img_arr.concat(e.url)}),wx.hideLoading())},fail:function(t){o({content:"上传错误！",type:"error"})}})}})},previewOneImage:function(){var a=this,e=(t.getCache("userinfo"),t.api_root+"User/img_upload");wx.chooseImage({count:1,sizeType:["original","compressed"],sourceType:["album","camera"],success:function(i){wx.showLoading({title:"上传中...",mask:!0});var s=i.tempFilePaths;wx.uploadFile({url:e,filePath:s[0],name:"sngpic",formData:{token:t.globalData.token,openid:t.globalData.openid,much_id:t.siteInfo.uniacid},header:{"Content-Type":"multipart/form-data"},success:function(t){var e=JSON.parse(t.data);"error"==e.status?o({content:e.msg}):(a.setData({img_arr:a.data.img_arr.concat(e.url),img_botton:!1}),wx.hideLoading())},fail:function(t){o({content:"上传错误！",type:"error"})}})}})},clearOneImage:function(t){var a=t.target.dataset.index,e=this.data.img_arr;e.splice(a,1),this.setData({img_arr:e}),this.setData({img_botton:!0})},clearImage:function(t){var a=this,e=t.target.dataset.index,i=a.data.img_arr;i.splice(e,1),a.setData({img_arr:i,img_length:a.data.img_length+1}),0<a.data.img_length&&a.setData({img_botton:!0})},previewImage:function(t){for(var a=this.data.img_arr,e=[],i=0;i<a.length;i++)e.push(a[i]);wx.previewImage({current:t.target.dataset.src,urls:e})},_navback:function(){var t=getCurrentPages(),a=(t[t.length-1],t[t.length-2]);1!=t.length?(a.setData({show:!1}),wx.navigateBack()):wx.reLaunch({url:"/pages/index/index"})},bindHeight:function(t){console.log(t.detail.height)},TextShow:function(){this.setData({textShow:!0})},showEmoji:function(){this.setData({functionShow:!1,emojiShow:this.data._keyboardShow||!this.data.emojiShow,keyboardHeight:0})},insertEmoji:function(t){var a=t.detail.emotionName,e=this.data,i=e.cursor,o=e.text,s=(e.isHuiFu,o.slice(0,i)+a+o.slice(i));this.setData({text:s,cursor:i+a.length})},deleteEmoji:function(){var t=this.data.cursor,a=this.data.text,e="",i=0,o=6,s=t-o;s<0&&(s=0,o=t);var n=a.slice(s,t),c=n.match(/\[([\u4e00-\u9fa5\w]+)\]$/g);if(c){var d=c[0],r=o-d.length;if(this.emojiNames.indexOf(d)>=0){var l=n.replace(d,"");e=a.slice(0,s)+l+a.slice(t),i=s+r}}else{var h=t-1;h<0&&(h=0),e=a.slice(0,h)+a.slice(t),i=h}this.setData({text:e,cursor:i})},onBlur:function(t){this.data._keyboardShow=!1,this.data.cursor=t.detail.cursor||0,this.setData({keyboardHeight:0})},isHuiFu:function(){this.data._keyboardShow=!0,this.setData({isHuiFu:!0}),this.hideAllPanel()},isHuiFuNo:function(){this.data._keyboardShow=!0,this.setData({isHuiFu:!1}),this.hideAllPanel()},hideAllPanel:function(){this.setData({functionShow:!1,emojiShow:!1,keyboardHeight:0})},onConfirm:function(){this.onsend()},onsend:function(){this.data.text;var t=this.parseEmoji(this.data.text);this.setData({parsedComment:t,text:""})},onkeyboardHeightChange:function(t){var a=t.detail.height;this.setData({keyboardHeight:a})},others:function(t){}});
},{isPage:true,isComponent:true,currentFile:'pages/packageA/add/index.js'});require("pages/packageA/add/index.js");$gwx0_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_1 || [];
function gz$gwx0_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'hideAllPanel'])
Z([3,'padding:30rpx;'])
Z([[2,'=='],[[6],[[7],[3,'copyright']],[3,'title_input_arbor']],[1,1]])
Z([[2,'=='],[[7],[3,'is_vip']],[1,1]])
Z([[7],[3,'get_hidden']])
Z([[2,'=='],[[7],[3,'fa_type']],[1,0]])
Z([[7],[3,'img_botton']])
Z([[2,'=='],[[7],[3,'fa_type']],[1,2]])
Z([[2,'&&'],[[2,'!='],[[7],[3,'file']],[1,'']],[[7],[3,'get_hidden']]])
Z([3,'handleClose'])
Z([3,'handleOk'])
Z([[7],[3,'visible2']])
Z(z[9])
Z(z[10])
Z([[7],[3,'visible_pos']])
Z([[7],[3,'text_color']])
Z(z[15])
Z([3,'toast'])
Z([3,'toggleLeft'])
Z([3,'left'])
Z([[7],[3,'showLeft']])
Z([3,'container'])
Z([[2,'=='],[[6],[[7],[3,'navRightItems']],[3,'length']],[1,0]])
Z(z[22])
Z([3,'lower'])
Z([3,'nav_right'])
Z([3,'true'])
Z([3,'rightIndex'])
Z([[7],[3,'navRightItems']])
Z([3,'r_index'])
Z([3,'select_qq_id'])
Z([3,'weui-cell'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[6],[[7],[3,'item']],[3,'realm_name']])
Z([3,'padding:0;margin:10px 0 25px 0;'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'attention']],[1,1]])
Z([[7],[3,'di_msg']])
Z([1,false])
Z([3,'没有更多了'])
Z([3,'message'])
Z([3,'deleteEmoji'])
Z([3,'insertEmoji'])
Z([3,'submit'])
Z([3,'mp-emoji'])
Z([[7],[3,'emojiSource']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_1=true;
var x=['./pages/packageA/addShowOff/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_1_1()
var c8=_n('view')
_rz(z,c8,'catchtap',0,e,s,gg)
var cAB=_n('view')
_rz(z,cAB,'style',1,e,s,gg)
var oBB=_v()
_(cAB,oBB)
if(_oz(z,2,e,s,gg)){oBB.wxVkey=1
var eFB=_v()
_(oBB,eFB)
if(_oz(z,3,e,s,gg)){eFB.wxVkey=1
}
eFB.wxXCkey=1
}
var lCB=_v()
_(cAB,lCB)
if(_oz(z,4,e,s,gg)){lCB.wxVkey=1
}
var aDB=_v()
_(cAB,aDB)
if(_oz(z,5,e,s,gg)){aDB.wxVkey=1
var bGB=_v()
_(aDB,bGB)
if(_oz(z,6,e,s,gg)){bGB.wxVkey=1
}
bGB.wxXCkey=1
}
var tEB=_v()
_(cAB,tEB)
if(_oz(z,7,e,s,gg)){tEB.wxVkey=1
var oHB=_v()
_(tEB,oHB)
if(_oz(z,8,e,s,gg)){oHB.wxVkey=1
}
oHB.wxXCkey=1
}
oBB.wxXCkey=1
lCB.wxXCkey=1
aDB.wxXCkey=1
tEB.wxXCkey=1
_(c8,cAB)
var xIB=_mz(z,'i-modal',['bind:cancel',9,'bind:ok',1,'visible',2],[],e,s,gg)
_(c8,xIB)
var oJB=_mz(z,'i-modal',['bind:cancel',12,'bind:ok',1,'visible',2],[],e,s,gg)
_(c8,oJB)
var h9=_v()
_(c8,h9)
if(_oz(z,15,e,s,gg)){h9.wxVkey=1
}
var o0=_v()
_(c8,o0)
if(_oz(z,16,e,s,gg)){o0.wxVkey=1
}
var fKB=_n('i-toast')
_rz(z,fKB,'id',17,e,s,gg)
_(c8,fKB)
var cLB=_mz(z,'i-drawer',['bind:close',18,'mode',1,'visible',2],[],e,s,gg)
var hMB=_n('view')
_rz(z,hMB,'class',21,e,s,gg)
var oNB=_v()
_(hMB,oNB)
if(_oz(z,22,e,s,gg)){oNB.wxVkey=1
}
var cOB=_v()
_(hMB,cOB)
if(_oz(z,23,e,s,gg)){cOB.wxVkey=1
}
var oPB=_mz(z,'scroll-view',['bindscrolltolower',24,'class',1,'scrollY',2],[],e,s,gg)
var aRB=_v()
_(oPB,aRB)
var tSB=function(bUB,eTB,oVB,gg){
var oXB=_mz(z,'view',['catchtap',30,'class',1,'data-id',2,'data-name',3,'style',4],[],bUB,eTB,gg)
var fYB=_v()
_(oXB,fYB)
if(_oz(z,35,bUB,eTB,gg)){fYB.wxVkey=1
}
fYB.wxXCkey=1
_(oVB,oXB)
return oVB
}
aRB.wxXCkey=2
_2z(z,28,tSB,e,s,gg,aRB,'item','rightIndex','r_index')
var lQB=_v()
_(oPB,lQB)
if(_oz(z,36,e,s,gg)){lQB.wxVkey=1
var cZB=_mz(z,'i-load-more',['loading',37,'tip',1],[],e,s,gg)
_(lQB,cZB)
}
lQB.wxXCkey=1
lQB.wxXCkey=3
_(hMB,oPB)
oNB.wxXCkey=1
cOB.wxXCkey=1
_(cLB,hMB)
_(c8,cLB)
var h1B=_n('i-message')
_rz(z,h1B,'id',39,e,s,gg)
_(c8,h1B)
h9.wxXCkey=1
o0.wxXCkey=1
_(r,c8)
var o2B=_mz(z,'mp-emoji',['catchdelemoji',40,'catchinsertemoji',1,'catchsend',2,'class',3,'source',4],[],e,s,gg)
_(r,o2B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/packageA/addShowOff/index.wxml'] = [$gwx0_XC_1, './pages/packageA/addShowOff/index.wxml'];else __wxAppCode__['pages/packageA/addShowOff/index.wxml'] = $gwx0_XC_1( './pages/packageA/addShowOff/index.wxml' );
	;__wxRoute = "pages/packageA/addShowOff/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/packageA/addShowOff/index.js";define("pages/packageA/addShowOff/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),a=wx.getRecorderManager(),e=(wx.createInnerAudioContext(),require("../../../utils/wxParse/wxParse"),require("../../../utils/http")),i="",o=require("../../../dist/base/index").$Toast;Page({data:{address_latitude:"",address_longitude:"",is_position:!1,position:"",position_name:"",is_open:!1,fa_type:0,is_submit:!1,visible2:!1,text_color:!1,get_hidden:!0,actions4:[{color:"#2ae0c8"},{color:"#a2e1d4"},{color:"#acf6ef"},{color:"#cbf5fb"},{color:"#bdf3d4"},{color:"#e6e2c3"},{color:"#e3c887"},{color:"#fad8be"},{color:"#fbb8ac"},{color:"#fe6673"},{color:"#D24D57"},{color:"#EB7347"},{color:"#FC9D99"},{color:"#26A65B"},{color:"#AEDD81"},{color:"#84AF9B"},{color:"#00CCFF"},{color:"#D0D0D0"},{color:"#2C3E50"},{color:"#000000"}],isIpx:t.globalData.isIpx,nvabarData:{},file:"",file_ss:0,scope_record:!0,text:"",is_title:!1,title_color:"#000000",img_arr:[],img_length:9,img_botton:!0,is_vip:0,check_fa_class:!1,showLeft:!1,navLeftItems:[],navRightItems:[],curNav:-1,di_msg:!0,page:1,version:1,title_arbor:1,lineHeight:24,functionShow:!1,emojiShow:!1,comment:"",focus:!1,cursor:0,_keyboardShow:!1,emojiSource:"",parsedComment:[],isHuiFu:!1,textShow:!1},onLoad:function(a){a.name?wx.setNavigationBarTitle({title:"发布到"+a.name}):wx.setNavigationBarTitle({title:"发布"}),this.setData({copyright:t.globalData.copyright,design:t.globalData.design,height:t.globalData.height,fa_type:a.type,fa_class:a.fa_class,title:"发布到"+a.name,title_arbor:t.globalData.copyright.title_arbor,nvabarData:{showCapsule:!0,height:2*t.globalData.height+20},sid:a.sid}),this.get_user_info(),2==a.type&&this.setData({is_title:!0}),0==a.fa_class&&this.setData({check_fa_class:!0}),this.get_user_vip(),this.get_left_needle(),this.get_right_item(),this.get_diy();var e=this.selectComponent(".mp-emoji");this.emojiNames=e.getEmojiNames(),this.parseEmoji=e.parseEmoji},onChangePosition:function(t){var a=this,e=t.detail;this.setData({is_position:e.value}),1==e.value&&wx.chooseLocation({success:function(t){a.setData({position:t.address,position_name:t.name,address_latitude:t.latitude,address_longitude:t.longitude,ppooss:t.name+"-"+t.address})},fail:function(t){"chooseLocation:fail cancel"!=t.errMsg?a.setData({visible_pos:!0,is_position:!1}):a.setData({is_position:!1})}})},get_diy:function(){var a=t.api_root+"User/get_diy",i=this,o=t.getCache("userinfo"),s=new Object;s.token=t.globalData.token,s.openid=t.globalData.openid,s.uid=o.uid,s.much_id=t.siteInfo.uniacid,s.version=t.version,e.POST(a,{params:s,success:function(t){i.setData({version:t.data.version,open_file:t.data.open_file})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},select_qq_id:function(t){this.setData({title:"发布到"+t.currentTarget.dataset.name,showLeft:!this.data.showLeft,fa_class:t.currentTarget.dataset.id,get_hidden:!this.data.get_hidden})},toggleLeft:function(){this.setData({showLeft:!this.data.showLeft,get_hidden:1!=this.data.get_hidden})},lower:function(){this.setData({page:this.data.page+1}),0<this.data.curNav&&this.get_right_item()},get_left_needle:function(){var a=this,i=(t.getCache("userinfo"),new Object);i.token=t.globalData.token,i.openid=t.globalData.openid,i.much_id=t.siteInfo.uniacid;var s=t.api_root+"User/get_left_needle";e.POST(s,{params:i,success:function(t){"success"==t.data.status?a.setData({navLeftItems:t.data.info}):o({content:t.data.msg})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},get_right_item:function(){var a=this,i=t.getCache("userinfo"),s=new Object;s.token=t.globalData.token,s.openid=t.globalData.openid,s.uid=i.uid,s.much_id=t.siteInfo.uniacid,s.get_id=a.data.curNav,s.cat_add=1,s.page=a.data.page;var n=t.api_root+"User/get_right_needle",r=a.data.navRightItems;e.POST(n,{params:s,success:function(t){if("success"==t.data.status){for(var e=0;e<t.data.info.length;e++)r.push(t.data.info[e]);a.setData({navRightItems:r})}else o({content:t.data.msg})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},get_user_info:function(){var a=t.api_root+"User/get_user_info",i=this,s=(t.getCache("userinfo"),new Object);s.token=t.globalData.token,s.openid=t.globalData.openid,e.POST(a,{params:s,success:function(t){"success"==t.data.status?i.setData({user_info:t.data.info}):o({content:t.data.msg})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},get_user_vip:function(){var a=this,i=t.getCache("userinfo"),o=new Object;o.token=t.globalData.token,o.openid=t.globalData.openid,o.much_id=t.siteInfo.uniacid,o.uid=i.uid;var s=t.api_root+"User/check_user_vip";e.POST(s,{params:o,success:function(t){a.setData({is_vip:t.data})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},submit:function(){t.getCache("userinfo");if(t.globalData.token){if(0==this.data.fa_class)return o({content:"请选择发布的"+this.data.design.landgrave}),void this.setData({showLeft:!0,get_hidden:!1});wx.showLoading({title:"正在发布...",mask:!0});var a=this;a.setData({is_submit:!0});var e=t.getCache("userinfo"),i=new Object;return 2!=this.data.fa_type&&""==this.data.text&&0==this.data.img_arr.length?(o({content:"内容不能为空"}),wx.hideLoading(),void a.setData({is_submit:!1})):(i.color=this.data.title_color,i.content=this.data.text,i.img_arr=this.data.img_arr,i.uid=e.uid,i.token=t.globalData.token,i.openid=t.globalData.openid,i.is_open=0==this.data.is_open?1:0,i.type=this.data.fa_type,i.fa_class=this.data.fa_class,i.mch_id=t.siteInfo.uniacid,i.file_ss=this.data.file_ss,i.version=t.version,i.position_name=this.data.position_name,i.position=this.data.position,i.address_latitude=this.data.address_latitude,i.address_longitude=this.data.address_longitude,2==this.data.fa_type&&""==this.data.file?(wx.showToast({title:"请添加视频",icon:"none",duration:2e3}),wx.hideLoading(),void a.setData({is_submit:!1})):void(1==this.data.fa_type||2==this.data.fa_type?wx.uploadFile({url:t.api_root+"User/img_upload",filePath:a.data.file,name:"sngpic",formData:{token:t.globalData.token,openid:t.globalData.openid,much_id:t.siteInfo.uniacid},header:{"Content-Type":"multipart/form-data"},success:function(t){var e=JSON.parse(t.data);i.user_file=e.url,a.add_submit(i)},fail:function(t){wx.showToast({title:"上传错误！",icon:"none",duration:2e3}),wx.hideLoading(),a.setData({is_submit:!1})}}):(i.user_file="",a.add_submit(i),wx.hideLoading())))}wx.navigateTo({url:"/pages/author/index?type=2&&id="+this.data.sid})},add_submit:function(a){var i=this,o=t.api_root+"User/add_circle";e.POST(o,{params:a,success:function(t){"success"==t.data.status?(wx.hideLoading(),t.data.num?wx.showToast({title:"发布成功，获得"+t.data.num+"积分",icon:"none",duration:2e3}):wx.showToast({title:"发布成功",icon:"none",duration:2e3})):(i.setData({is_submit:!1}),wx.showToast({title:"发布失败！",icon:"none",duration:2e3})),setTimeout((function(){wx.navigateBack({delta:1})}),1500)},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},onChange:function(t){var a=t.detail;this.setData({is_open:a.value})},hideModal:function(){this.setData({text_color:!1,get_hidden:!0})},color_select:function(){this.setData({text_color:!0,get_hidden:!1})},handleClick4:function(t){var a=t.currentTarget.dataset.index;this.setData({text_color:!1,get_hidden:!0,title_color:this.data.actions4[a].color})},set_title:function(){this.data.is_title?this.setData({is_title:!1}):this.setData({is_title:!0})},add_video:function(){var t=this;wx.chooseVideo({sourceType:["album","camera"],maxDuration:t.data.copyright.video_setting,compressed:!0,success:function(a){wx.hideLoading(),t.data.copyright.video_setting<a.duration?o({content:"视频最长为"+t.data.copyright.video_setting+"秒！请重新上传"}):t.setData({file:a.tempFilePath})}})},get_text_len:function(t){var a=t.detail.value;this.setData({text:a})},stop:function(){var t=this,e=this;a.stop(),a.onStop((function(a){t.tempFilePath=a.tempFilePath,e.setData({file:a.tempFilePath}),clearInterval(i),i=""}))},handleClose:function(){this.setData({visible2:!1,visible_pos:!1})},handleOk:function(){wx.openSetting(),this.setData({visible2:!1,visible_pos:!1})},chooseImage:function(){var a=this,e=(t.getCache("userinfo"),t.api_root+"User/img_upload");wx.chooseImage({count:a.data.img_length,sizeType:["compressed"],sourceType:["album","camera"],success:function(i){wx.showLoading({title:"上传中...",mask:!0});var s=i.tempFilePaths;a.setData({img_length:a.data.img_length-s.length}),a.data.img_length<=0&&a.setData({img_botton:!1});for(var n=0,r=s.length;n<r;n++)wx.uploadFile({url:e,filePath:s[n],name:"sngpic",formData:{token:t.globalData.token,openid:t.globalData.openid,much_id:t.siteInfo.uniacid},header:{"Content-Type":"multipart/form-data"},success:function(t){var e=JSON.parse(t.data);"error"==e.status?o({content:e.msg}):a.setData({img_arr:a.data.img_arr.concat(e.url)}),wx.hideLoading()},fail:function(t){o({content:"上传错误！",type:"error"})}})}})},previewOneImage:function(){var a=this,e=(t.getCache("userinfo"),t.api_root+"User/img_upload");wx.chooseImage({count:1,sizeType:["original","compressed"],sourceType:["album","camera"],success:function(i){wx.showLoading({title:"上传中...",mask:!0});var s=i.tempFilePaths;wx.uploadFile({url:e,filePath:s[0],name:"sngpic",formData:{token:t.globalData.token,openid:t.globalData.openid,much_id:t.siteInfo.uniacid},header:{"Content-Type":"multipart/form-data"},success:function(t){var e=JSON.parse(t.data);"error"==e.status?o({content:e.msg}):(a.setData({img_arr:a.data.img_arr.concat(e.url),img_botton:!1}),wx.hideLoading())},fail:function(t){o({content:"上传错误！",type:"error"})}})}})},clearOneImage:function(t){var a=t.target.dataset.index,e=this.data.img_arr;e.splice(a,1),this.setData({img_arr:e}),this.setData({img_botton:!0})},clearImage:function(t){var a=this,e=t.target.dataset.index,i=a.data.img_arr;i.splice(e,1),a.setData({img_arr:i,img_length:a.data.img_length+1}),0<a.data.img_length&&a.setData({img_botton:!0})},previewImage:function(t){for(var a=this.data.img_arr,e=[],i=0;i<a.length;i++)e.push(a[i]);wx.previewImage({current:t.target.dataset.src,urls:e})},_navback:function(){var t=getCurrentPages(),a=(t[t.length-1],t[t.length-2]);1!=t.length?(a.setData({show:!1}),wx.navigateBack()):wx.reLaunch({url:"/pages/index/index"})},TextShow:function(){this.setData({textShow:!0})},showEmoji:function(){this.setData({functionShow:!1,emojiShow:this.data._keyboardShow||!this.data.emojiShow,keyboardHeight:0})},insertEmoji:function(t){var a=t.detail.emotionName,e=this.data,i=e.cursor,o=e.text,s=(e.isHuiFu,o.slice(0,i)+a+o.slice(i));this.setData({text:s,cursor:i+a.length})},deleteEmoji:function(){var t=this.data.cursor,a=this.data.text,e="",i=0,o=6,s=t-o;s<0&&(s=0,o=t);var n=a.slice(s,t),r=n.match(/\[([\u4e00-\u9fa5\w]+)\]$/g);if(r){var c=r[0],d=o-c.length;if(this.emojiNames.indexOf(c)>=0){var l=n.replace(c,"");e=a.slice(0,s)+l+a.slice(t),i=s+d}}else{var h=t-1;h<0&&(h=0),e=a.slice(0,h)+a.slice(t),i=h}this.setData({text:e,cursor:i})},onBlur:function(t){this.data._keyboardShow=!1,this.data.cursor=t.detail.cursor||0,this.setData({keyboardHeight:0})},isHuiFu:function(){this.data._keyboardShow=!0,this.setData({isHuiFu:!0}),this.hideAllPanel()},isHuiFuNo:function(){this.data._keyboardShow=!0,this.setData({isHuiFu:!1}),this.hideAllPanel()},hideAllPanel:function(){this.setData({functionShow:!1,emojiShow:!1,keyboardHeight:0})},onConfirm:function(){this.onsend()},onsend:function(){this.data.text;var t=this.parseEmoji(this.data.text);this.setData({parsedComment:t,text:""})},onkeyboardHeightChange:function(t){var a=t.detail.height;this.setData({keyboardHeight:a})},others:function(t){}});
},{isPage:true,isComponent:true,currentFile:'pages/packageA/addShowOff/index.js'});require("pages/packageA/addShowOff/index.js");$gwx0_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_2 || [];
function gz$gwx0_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showBtrue']])
Z([[2,'==='],[[7],[3,'showBtrue']],[1,false]])
Z([3,'hid'])
Z([3,'page'])
Z([3,'weui-cell'])
Z([3,'padding:0px 15px;'])
Z([3,'weui-cell__bd'])
Z([3,'font-size:15px;'])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'info']],[3,'gender']],[1,1]],[[2,'=='],[[6],[[7],[3,'info']],[3,'gender']],[1,0]]])
Z([[2,'=='],[[6],[[7],[3,'info']],[3,'gender']],[1,2]])
Z([[2,'!=='],[[6],[[7],[3,'info']],[3,'realm_name']],[1,null]])
Z([[7],[3,'buxianshi']])
Z([3,'margin:10rpx 35rpx 0rpx 35rpx;word-break:break-all;font-size:14px;'])
Z([[6],[[7],[3,'info']],[3,'study_content']])
Z([3,'*this'])
Z([[2,'!=='],[[6],[[7],[3,'info']],[3,'study_content']],[1,'']])
Z([a,[3,'height:'],[[7],[3,'lineHeight']],[3,'px']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,2]])
Z([[2,'=='],[[7],[3,'info_type']],[1,2]])
Z([3,'dataListindex'])
Z([3,'img'])
Z([[6],[[7],[3,'info']],[3,'image_part']])
Z([3,'img_index'])
Z([[2,'&&'],[[2,'!='],[[7],[3,'info_type']],[1,2]],[[2,'!='],[[7],[3,'img']],[1,'']]])
Z([[2,'!='],[[6],[[7],[3,'info']],[3,'address_name']],[1,null]])
Z([3,'add_zan'])
Z([3,'0'])
Z([3,'none'])
Z([[2,'=='],[[6],[[7],[3,'info']],[3,'is_info_zan']],[1,false]])
Z([[2,'=='],[[6],[[7],[3,'info']],[3,'is_info_zan']],[1,true]])
Z([3,'handleChange_h'])
Z([3,'#000000'])
Z([[7],[3,'current_h']])
Z([3,'yes_pos'])
Z([3,'h1'])
Z([3,'全部回复'])
Z([3,'h2'])
Z([3,'只看楼主'])
Z([3,'h3'])
Z([3,'我的回复'])
Z([3,'padding-bottom:3em;margin:0 30rpx;min-height:1400rpx;'])
Z([[2,'=='],[[6],[[7],[3,'ad_info']],[3,'adsper']],[1,1]])
Z([3,'hui_list_index'])
Z([3,'hui'])
Z([[7],[3,'huifu_list']])
Z([3,'hui_index'])
Z(z[4])
Z([3,'margin-top:10px;'])
Z([3,''])
Z(z[6])
Z([3,'font-size:14px;'])
Z([[2,'=='],[[6],[[7],[3,'hui']],[3,'is_paper_user']],[[6],[[7],[3,'hui']],[3,'user_id']]])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'hui']],[3,'gender']],[1,1]],[[2,'=='],[[6],[[7],[3,'hui']],[3,'gender']],[1,0]]])
Z([[2,'=='],[[6],[[7],[3,'hui']],[3,'gender']],[1,2]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'check_qq']],[1,'da']])
Z([[2,'=='],[[6],[[7],[3,'hui']],[3,'is_qq']],[1,'xiao']])
Z([[2,'=='],[[6],[[7],[3,'hui']],[3,'is_huifu_zan']],[1,false]])
Z([3,'get_huifu_zan'])
Z([[7],[3,'hui_list_index']])
Z([[6],[[7],[3,'hui']],[3,'id']])
Z([3,'zan_style'])
Z([3,'25'])
Z([3,'praise'])
Z([[2,'=='],[[6],[[7],[3,'hui']],[3,'is_huifu_zan']],[1,true]])
Z(z[58])
Z([3,'#E5635E'])
Z(z[59])
Z(z[60])
Z(z[61])
Z(z[62])
Z([3,'praise_fill'])
Z([[2,'=='],[[6],[[7],[3,'hui']],[3,'reply_type']],[1,0]])
Z([3,'margin:0rpx 35rpx 0rpx 100rpx;position:relative;'])
Z([[6],[[7],[3,'hui']],[3,'reply_content']])
Z(z[14])
Z([a,z[16][1],z[16][2],z[16][3]])
Z(z[17])
Z(z[18])
Z([[6],[[6],[[7],[3,'hui']],[3,'image_part']],[1,0]])
Z([[2,'>'],[[6],[[6],[[7],[3,'hui']],[3,'huifu_huifu']],[3,'length']],[1,0]])
Z([3,'hhh'])
Z([[6],[[7],[3,'hui']],[3,'huifu_huifu']])
Z([3,'hhh_key'])
Z([[6],[[7],[3,'hhh']],[3,'duplex_content']])
Z(z[14])
Z([a,z[16][1],z[16][2],z[16][3]])
Z(z[17])
Z(z[18])
Z([[2,'&&'],[[2,'!='],[[6],[[7],[3,'hui']],[3,'is_red_hui']],[1,0]],[[2,'=='],[[7],[3,'version']],[1,0]]])
Z([[2,'=='],[[6],[[7],[3,'hui']],[3,'reply_type']],[1,1]])
Z([3,'margin:0px 17px 0px 50px;'])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'hui']],[3,'is_voice']],[1,false]],[1,'ting_play'],[1,'ting_stop']])
Z(z[59])
Z([[6],[[7],[3,'hui']],[3,'reply_voice']])
Z([3,'margin-left:10px;background-color:#0099FF;color:#fff;height:40px;border-radius:25px;width:60%;'])
Z([[2,'=='],[[6],[[7],[3,'hui']],[3,'is_voice']],[1,false]])
Z([[2,'=='],[[6],[[7],[3,'hui']],[3,'is_voice']],[1,true]])
Z(z[80])
Z(z[81])
Z(z[82])
Z(z[83])
Z(z[84])
Z(z[14])
Z([a,z[16][1],z[16][2],z[16][3]])
Z(z[17])
Z(z[18])
Z([[2,'>'],[[6],[[7],[3,'huifu_list']],[3,'length']],[1,0]])
Z([1,false])
Z([3,'没有更多了'])
Z([[7],[3,'select']])
Z([3,'deleteEmoji'])
Z([3,'insertEmoji'])
Z([3,'submit'])
Z([3,'mp-emoji'])
Z([[7],[3,'emojiSource']])
Z([[7],[3,'reply_and_hui']])
Z([[7],[3,'animationData']])
Z([3,'hanchen'])
Z([3,'ture'])
Z([3,'width:100%;height:550px;background-color:#ffffff;position:fixed;bottom:0px;border-top-left-radius:20rpx;border-top-right-radius:20rpx;z-index:10000;'])
Z([3,'margin:0 30rpx'])
Z([3,'margin:0rpx 35rpx 10px 100rpx;'])
Z([[6],[[6],[[7],[3,'hui']],[3,'get_reply_and_info']],[3,'reply_content']])
Z(z[14])
Z([a,z[16][1],z[16][2],z[16][3]])
Z(z[17])
Z(z[18])
Z([[6],[[6],[[7],[3,'get_reply_and_info']],[3,'image_part']],[1,0]])
Z([3,'page_get_reply'])
Z([3,'height:300px;'])
Z([[7],[3,'get_reply_and_list']])
Z([3,'r_key'])
Z([3,'margin:0rpx 35rpx 0rpx 100rpx;'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'reply_user_id']],[1,0]])
Z([[6],[[7],[3,'item']],[3,'duplex_content']])
Z(z[14])
Z([a,z[16][1],z[16][2],z[16][3]])
Z(z[17])
Z(z[18])
Z([[2,'!='],[[6],[[7],[3,'item']],[3,'reply_user_id']],[1,0]])
Z(z[84])
Z(z[14])
Z([a,z[16][1],z[16][2],z[16][3]])
Z(z[17])
Z(z[18])
Z([[7],[3,'di_get_reply']])
Z(z[111])
Z(z[112])
Z([3,'onsend'])
Z(z[114])
Z(z[115])
Z([[7],[3,'jubao']])
Z(z[116])
Z([[7],[3,'del_mod']])
Z(z[154])
Z([[7],[3,'del_msg']])
Z(z[156])
Z([[7],[3,'tz_del_msg']])
Z(z[158])
Z([[7],[3,'tz_jin_msg']])
Z(z[160])
Z([[7],[3,'set_img_quan']])
Z(z[162])
Z(z[162])
Z([[7],[3,'zhuanfa']])
Z([[7],[3,'actions']])
Z([3,'handleCancel1'])
Z([3,'handleClickItem1'])
Z([[7],[3,'visible']])
Z([[7],[3,'actions1']])
Z(z[167])
Z([3,'handleClickItem2'])
Z([[7],[3,'visible1']])
Z([[7],[3,'actions2']])
Z(z[167])
Z([3,'banned_user'])
Z([[7],[3,'visible2']])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_2=true;
var x=['./pages/packageA/article/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_2_1()
var o4B=_v()
_(r,o4B)
if(_oz(z,0,e,s,gg)){o4B.wxVkey=1
}
var l5B=_v()
_(r,l5B)
if(_oz(z,1,e,s,gg)){l5B.wxVkey=1
var a6B=_n('view')
var t7B=_mz(z,'view',['catchtap',2,'id',1],[],e,s,gg)
var oNC=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var oPC=_n('view')
_rz(z,oPC,'class',6,e,s,gg)
var cRC=_n('view')
_rz(z,cRC,'style',7,e,s,gg)
var hSC=_v()
_(cRC,hSC)
if(_oz(z,8,e,s,gg)){hSC.wxVkey=1
}
var oTC=_v()
_(cRC,oTC)
if(_oz(z,9,e,s,gg)){oTC.wxVkey=1
}
hSC.wxXCkey=1
oTC.wxXCkey=1
_(oPC,cRC)
var fQC=_v()
_(oPC,fQC)
if(_oz(z,10,e,s,gg)){fQC.wxVkey=1
}
fQC.wxXCkey=1
_(oNC,oPC)
var xOC=_v()
_(oNC,xOC)
if(_oz(z,11,e,s,gg)){xOC.wxVkey=1
}
xOC.wxXCkey=1
_(t7B,oNC)
var cUC=_n('view')
_rz(z,cUC,'style',12,e,s,gg)
var lWC=_v()
_(cUC,lWC)
var aXC=function(eZC,tYC,b1C,gg){
var x3C=_v()
_(b1C,x3C)
if(_oz(z,15,eZC,tYC,gg)){x3C.wxVkey=1
var o4C=_v()
_(x3C,o4C)
if(_oz(z,17,eZC,tYC,gg)){o4C.wxVkey=1
}
var f5C=_v()
_(x3C,f5C)
if(_oz(z,18,eZC,tYC,gg)){f5C.wxVkey=1
}
o4C.wxXCkey=1
f5C.wxXCkey=1
}
x3C.wxXCkey=1
return b1C
}
lWC.wxXCkey=2
_2z(z,13,aXC,e,s,gg,lWC,'item','index','*this')
var oVC=_v()
_(cUC,oVC)
if(_oz(z,19,e,s,gg)){oVC.wxVkey=1
}
var c6C=_v()
_(cUC,c6C)
var h7C=function(c9C,o8C,o0C,gg){
var aBD=_v()
_(o0C,aBD)
if(_oz(z,24,c9C,o8C,gg)){aBD.wxVkey=1
}
aBD.wxXCkey=1
return o0C
}
c6C.wxXCkey=2
_2z(z,22,h7C,e,s,gg,c6C,'img','dataListindex','img_index')
oVC.wxXCkey=1
_(t7B,cUC)
var e8B=_v()
_(t7B,e8B)
if(_oz(z,25,e,s,gg)){e8B.wxVkey=1
}
var tCD=_mz(z,'button',['catchtap',26,'data-kkk',1,'hoverClass',2],[],e,s,gg)
var eDD=_v()
_(tCD,eDD)
if(_oz(z,29,e,s,gg)){eDD.wxVkey=1
}
var bED=_v()
_(tCD,bED)
if(_oz(z,30,e,s,gg)){bED.wxVkey=1
}
eDD.wxXCkey=1
bED.wxXCkey=1
_(t7B,tCD)
var oFD=_mz(z,'i-tabs',['bindchange',31,'color',1,'current',2,'iClass',3],[],e,s,gg)
var xGD=_mz(z,'i-tab',['key',35,'title',1],[],e,s,gg)
_(oFD,xGD)
var oHD=_mz(z,'i-tab',['key',37,'title',1],[],e,s,gg)
_(oFD,oHD)
var fID=_mz(z,'i-tab',['key',39,'title',1],[],e,s,gg)
_(oFD,fID)
_(t7B,oFD)
var cJD=_n('view')
_rz(z,cJD,'style',41,e,s,gg)
var hKD=_v()
_(cJD,hKD)
if(_oz(z,42,e,s,gg)){hKD.wxVkey=1
}
var cMD=_v()
_(cJD,cMD)
var oND=function(aPD,lOD,tQD,gg){
var xUD=_mz(z,'view',['class',47,'style',1],[],aPD,lOD,gg)
var cXD=_mz(z,'view',['catchtap',49,'class',1],[],aPD,lOD,gg)
var hYD=_n('view')
_rz(z,hYD,'style',51,aPD,lOD,gg)
var oZD=_v()
_(hYD,oZD)
if(_oz(z,52,aPD,lOD,gg)){oZD.wxVkey=1
}
var c1D=_v()
_(hYD,c1D)
if(_oz(z,53,aPD,lOD,gg)){c1D.wxVkey=1
}
var o2D=_v()
_(hYD,o2D)
if(_oz(z,54,aPD,lOD,gg)){o2D.wxVkey=1
}
var l3D=_v()
_(hYD,l3D)
if(_oz(z,55,aPD,lOD,gg)){l3D.wxVkey=1
}
var a4D=_v()
_(hYD,a4D)
if(_oz(z,56,aPD,lOD,gg)){a4D.wxVkey=1
}
oZD.wxXCkey=1
c1D.wxXCkey=1
o2D.wxXCkey=1
l3D.wxXCkey=1
a4D.wxXCkey=1
_(cXD,hYD)
_(xUD,cXD)
var oVD=_v()
_(xUD,oVD)
if(_oz(z,57,aPD,lOD,gg)){oVD.wxVkey=1
var t5D=_mz(z,'i-icon',['catchtap',58,'data-index',1,'data-kkk',2,'iClass',3,'size',4,'type',5],[],aPD,lOD,gg)
_(oVD,t5D)
}
var fWD=_v()
_(xUD,fWD)
if(_oz(z,64,aPD,lOD,gg)){fWD.wxVkey=1
var e6D=_mz(z,'i-icon',['catchtap',65,'color',1,'data-index',2,'data-kkk',3,'iClass',4,'size',5,'type',6],[],aPD,lOD,gg)
_(fWD,e6D)
}
oVD.wxXCkey=1
oVD.wxXCkey=3
fWD.wxXCkey=1
fWD.wxXCkey=3
_(tQD,xUD)
var bSD=_v()
_(tQD,bSD)
if(_oz(z,72,aPD,lOD,gg)){bSD.wxVkey=1
var b7D=_n('view')
_rz(z,b7D,'style',73,aPD,lOD,gg)
var fAE=_v()
_(b7D,fAE)
var cBE=function(oDE,hCE,cEE,gg){
var lGE=_v()
_(cEE,lGE)
if(_oz(z,77,oDE,hCE,gg)){lGE.wxVkey=1
}
var aHE=_v()
_(cEE,aHE)
if(_oz(z,78,oDE,hCE,gg)){aHE.wxVkey=1
}
lGE.wxXCkey=1
aHE.wxXCkey=1
return cEE
}
fAE.wxXCkey=2
_2z(z,74,cBE,aPD,lOD,gg,fAE,'item','index','*this')
var o8D=_v()
_(b7D,o8D)
if(_oz(z,79,aPD,lOD,gg)){o8D.wxVkey=1
}
var x9D=_v()
_(b7D,x9D)
if(_oz(z,80,aPD,lOD,gg)){x9D.wxVkey=1
var tIE=_v()
_(x9D,tIE)
var eJE=function(oLE,bKE,xME,gg){
var fOE=_v()
_(xME,fOE)
var cPE=function(oRE,hQE,cSE,gg){
var lUE=_v()
_(cSE,lUE)
if(_oz(z,87,oRE,hQE,gg)){lUE.wxVkey=1
}
var aVE=_v()
_(cSE,aVE)
if(_oz(z,88,oRE,hQE,gg)){aVE.wxVkey=1
}
lUE.wxXCkey=1
aVE.wxXCkey=1
return cSE
}
fOE.wxXCkey=2
_2z(z,84,cPE,oLE,bKE,gg,fOE,'item','index','*this')
return xME
}
tIE.wxXCkey=2
_2z(z,82,eJE,aPD,lOD,gg,tIE,'hhh','index','hhh_key')
}
var o0D=_v()
_(b7D,o0D)
if(_oz(z,89,aPD,lOD,gg)){o0D.wxVkey=1
}
o8D.wxXCkey=1
x9D.wxXCkey=1
o0D.wxXCkey=1
_(bSD,b7D)
}
var oTD=_v()
_(tQD,oTD)
if(_oz(z,90,aPD,lOD,gg)){oTD.wxVkey=1
var tWE=_n('view')
_rz(z,tWE,'style',91,aPD,lOD,gg)
var bYE=_mz(z,'view',['catchtap',92,'data-key',1,'data-vo',2,'style',3],[],aPD,lOD,gg)
var oZE=_v()
_(bYE,oZE)
if(_oz(z,96,aPD,lOD,gg)){oZE.wxVkey=1
}
var x1E=_v()
_(bYE,x1E)
if(_oz(z,97,aPD,lOD,gg)){x1E.wxVkey=1
}
oZE.wxXCkey=1
x1E.wxXCkey=1
_(tWE,bYE)
var eXE=_v()
_(tWE,eXE)
if(_oz(z,98,aPD,lOD,gg)){eXE.wxVkey=1
var o2E=_v()
_(eXE,o2E)
var f3E=function(h5E,c4E,o6E,gg){
var o8E=_v()
_(o6E,o8E)
var l9E=function(tAF,a0E,eBF,gg){
var oDF=_v()
_(eBF,oDF)
if(_oz(z,105,tAF,a0E,gg)){oDF.wxVkey=1
}
var xEF=_v()
_(eBF,xEF)
if(_oz(z,106,tAF,a0E,gg)){xEF.wxVkey=1
}
oDF.wxXCkey=1
xEF.wxXCkey=1
return eBF
}
o8E.wxXCkey=2
_2z(z,102,l9E,h5E,c4E,gg,o8E,'item','index','*this')
return o6E
}
o2E.wxXCkey=2
_2z(z,100,f3E,aPD,lOD,gg,o2E,'hhh','index','hhh_key')
}
eXE.wxXCkey=1
_(oTD,tWE)
}
bSD.wxXCkey=1
oTD.wxXCkey=1
return tQD
}
cMD.wxXCkey=4
_2z(z,45,oND,e,s,gg,cMD,'hui','hui_list_index','hui_index')
var oLD=_v()
_(cJD,oLD)
if(_oz(z,107,e,s,gg)){oLD.wxVkey=1
var oFF=_mz(z,'i-load-more',['loading',108,'tip',1],[],e,s,gg)
_(oLD,oFF)
}
hKD.wxXCkey=1
oLD.wxXCkey=1
oLD.wxXCkey=3
_(t7B,cJD)
var b9B=_v()
_(t7B,b9B)
if(_oz(z,110,e,s,gg)){b9B.wxVkey=1
var fGF=_mz(z,'mp-emoji',['catchdelemoji',111,'catchinsertemoji',1,'catchsend',2,'class',3,'source',4],[],e,s,gg)
_(b9B,fGF)
}
var o0B=_v()
_(t7B,o0B)
if(_oz(z,116,e,s,gg)){o0B.wxVkey=1
var cHF=_mz(z,'view',['animation',117,'catchtap',1,'catchtouchmove',2,'style',3],[],e,s,gg)
var hIF=_n('view')
_rz(z,hIF,'style',121,e,s,gg)
var oJF=_n('view')
_rz(z,oJF,'style',122,e,s,gg)
var oLF=_v()
_(oJF,oLF)
var lMF=function(tOF,aNF,ePF,gg){
var oRF=_v()
_(ePF,oRF)
if(_oz(z,126,tOF,aNF,gg)){oRF.wxVkey=1
}
var xSF=_v()
_(ePF,xSF)
if(_oz(z,127,tOF,aNF,gg)){xSF.wxVkey=1
}
oRF.wxXCkey=1
xSF.wxXCkey=1
return ePF
}
oLF.wxXCkey=2
_2z(z,123,lMF,e,s,gg,oLF,'item','index','*this')
var cKF=_v()
_(oJF,cKF)
if(_oz(z,128,e,s,gg)){cKF.wxVkey=1
}
cKF.wxXCkey=1
_(hIF,oJF)
var oTF=_mz(z,'scroll-view',['scrollY',-1,'bindscrolltolower',129,'style',1],[],e,s,gg)
var cVF=_v()
_(oTF,cVF)
var hWF=function(cYF,oXF,oZF,gg){
var a2F=_n('view')
_rz(z,a2F,'style',133,cYF,oXF,gg)
var t3F=_v()
_(a2F,t3F)
if(_oz(z,134,cYF,oXF,gg)){t3F.wxVkey=1
var b5F=_v()
_(t3F,b5F)
var o6F=function(o8F,x7F,f9F,gg){
var hAG=_v()
_(f9F,hAG)
if(_oz(z,138,o8F,x7F,gg)){hAG.wxVkey=1
}
var oBG=_v()
_(f9F,oBG)
if(_oz(z,139,o8F,x7F,gg)){oBG.wxVkey=1
}
hAG.wxXCkey=1
oBG.wxXCkey=1
return f9F
}
b5F.wxXCkey=2
_2z(z,135,o6F,cYF,oXF,gg,b5F,'item','index','*this')
}
var e4F=_v()
_(a2F,e4F)
if(_oz(z,140,cYF,oXF,gg)){e4F.wxVkey=1
var cCG=_v()
_(e4F,cCG)
var oDG=function(aFG,lEG,tGG,gg){
var bIG=_v()
_(tGG,bIG)
if(_oz(z,144,aFG,lEG,gg)){bIG.wxVkey=1
}
var oJG=_v()
_(tGG,oJG)
if(_oz(z,145,aFG,lEG,gg)){oJG.wxVkey=1
}
bIG.wxXCkey=1
oJG.wxXCkey=1
return tGG
}
cCG.wxXCkey=2
_2z(z,141,oDG,cYF,oXF,gg,cCG,'item','index','*this')
}
t3F.wxXCkey=1
e4F.wxXCkey=1
_(oZF,a2F)
return oZF
}
cVF.wxXCkey=2
_2z(z,131,hWF,e,s,gg,cVF,'item','index','r_key')
var fUF=_v()
_(oTF,fUF)
if(_oz(z,146,e,s,gg)){fUF.wxVkey=1
}
fUF.wxXCkey=1
_(hIF,oTF)
_(cHF,hIF)
var xKG=_mz(z,'mp-emoji',['binddelemoji',147,'bindinsertemoji',1,'bindsend',2,'class',3,'source',4],[],e,s,gg)
_(cHF,xKG)
_(o0B,cHF)
}
var xAC=_v()
_(t7B,xAC)
if(_oz(z,152,e,s,gg)){xAC.wxVkey=1
}
var oBC=_v()
_(t7B,oBC)
if(_oz(z,153,e,s,gg)){oBC.wxVkey=1
}
var fCC=_v()
_(t7B,fCC)
if(_oz(z,154,e,s,gg)){fCC.wxVkey=1
}
var cDC=_v()
_(t7B,cDC)
if(_oz(z,155,e,s,gg)){cDC.wxVkey=1
}
var hEC=_v()
_(t7B,hEC)
if(_oz(z,156,e,s,gg)){hEC.wxVkey=1
}
var oFC=_v()
_(t7B,oFC)
if(_oz(z,157,e,s,gg)){oFC.wxVkey=1
}
var cGC=_v()
_(t7B,cGC)
if(_oz(z,158,e,s,gg)){cGC.wxVkey=1
}
var oHC=_v()
_(t7B,oHC)
if(_oz(z,159,e,s,gg)){oHC.wxVkey=1
}
var lIC=_v()
_(t7B,lIC)
if(_oz(z,160,e,s,gg)){lIC.wxVkey=1
}
var aJC=_v()
_(t7B,aJC)
if(_oz(z,161,e,s,gg)){aJC.wxVkey=1
}
var tKC=_v()
_(t7B,tKC)
if(_oz(z,162,e,s,gg)){tKC.wxVkey=1
}
var eLC=_v()
_(t7B,eLC)
if(_oz(z,163,e,s,gg)){eLC.wxVkey=1
var oLG=_v()
_(eLC,oLG)
if(_oz(z,164,e,s,gg)){oLG.wxVkey=1
}
oLG.wxXCkey=1
}
var bMC=_v()
_(t7B,bMC)
if(_oz(z,165,e,s,gg)){bMC.wxVkey=1
}
var fMG=_mz(z,'i-action-sheet',['showCancel',-1,'actions',166,'bind:cancel',1,'bind:click',2,'visible',3],[],e,s,gg)
_(t7B,fMG)
var cNG=_mz(z,'i-action-sheet',['showCancel',-1,'actions',170,'bind:cancel',1,'bind:click',2,'visible',3],[],e,s,gg)
_(t7B,cNG)
var hOG=_mz(z,'i-action-sheet',['showCancel',-1,'actions',174,'bind:cancel',1,'bind:click',2,'visible',3],[],e,s,gg)
_(t7B,hOG)
e8B.wxXCkey=1
b9B.wxXCkey=1
b9B.wxXCkey=3
o0B.wxXCkey=1
o0B.wxXCkey=3
xAC.wxXCkey=1
oBC.wxXCkey=1
fCC.wxXCkey=1
cDC.wxXCkey=1
hEC.wxXCkey=1
oFC.wxXCkey=1
cGC.wxXCkey=1
oHC.wxXCkey=1
lIC.wxXCkey=1
aJC.wxXCkey=1
tKC.wxXCkey=1
eLC.wxXCkey=1
bMC.wxXCkey=1
_(a6B,t7B)
var oPG=_n('i-toast')
_rz(z,oPG,'id',178,e,s,gg)
_(a6B,oPG)
_(l5B,a6B)
}
o4B.wxXCkey=1
l5B.wxXCkey=1
l5B.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/packageA/article/index.wxml'] = [$gwx0_XC_2, './pages/packageA/article/index.wxml'];else __wxAppCode__['pages/packageA/article/index.wxml'] = $gwx0_XC_2( './pages/packageA/article/index.wxml' );
	;__wxRoute = "pages/packageA/article/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/packageA/article/index.js";define("pages/packageA/article/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,a=require("../../../@babel/runtime/helpers/defineProperty"),e=require("../../../utils/util"),i=function(t,a){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,a){var e=[],i=!0,n=!1,s=void 0;try{for(var o,d=t[Symbol.iterator]();!(i=(o=d.next()).done)&&(e.push(o.value),!a||e.length!==a);i=!0);}catch(t){n=!0,s=t}finally{try{!i&&d.return&&d.return()}finally{if(n)throw s}}return e}(t,a);throw new TypeError("Invalid attempt to destructure non-iterable instance")};function n(t,a,e){return a in t?Object.defineProperty(t,a,{value:e,enumerable:!0,configurable:!0,writable:!0}):t[a]=e,t}var s=getApp(),o=require("../../../utils/http"),d=require("../../../dist/base/index").$Toast,u=wx.getRecorderManager(),r=wx.createInnerAudioContext(),c={duration:6e4,sampleRate:16e3,numberOfChannels:1,encodeBitRate:96e3,format:"mp3",frameSize:50},l=wx.getFileSystemManager(),h="",_=1,f="all";Page({data:(t={check_img:"",set_img_quan:!1,visible:!1,visible1:!1,visible2:!1,zhuanfa:!1,actions_index:[],actions:[],actions1:[],actions2:[],del_msg:!1,tz_jin_msg:!1,isIpx:s.globalData.isIpx,current:"tab1",current_h:"h1",nvabarData:{showCapsule:1,title:"聊赛室",height:2*s.globalData.height+20},huifu:!1,jubao:!1,huifu_zan:!1,huifu_list:[],animationData:{},img_arr:[],img_botton:!0,file:"",file_ss:0,text:"",jubao_text:"",di_msg:!1,del_mod:!1,info_zan:!1,info_zan_count:0,info_sc:!1,info_sc_count:0,animationData_zan:{},animationData_sc:{},animationJbData:{},select:!0,is_qq_text:"",li_number:1,li_list:[],sex:1,qrCode:"",show:!0,reply_and_hui:!1,get_reply_and_info:[],get_reply_and_list:[],get_reply_and_text:"",placeholder_reply:"写评论",get_reply_and_page:1,di_get_reply:!1,get_reply_and_user_id:0,focus:!1,version:0,admin:0,buxianshi:!0,showBtrue:!1,id:"",info_type:"",lineHeight:24,functionShow:!1,emojiShow:!1,comment:""},a(t,"focus",!1),a(t,"cursor",0),a(t,"_keyboardShow",!1),a(t,"emojiSource",""),a(t,"parsedComment",[]),a(t,"isHuiFu",!1),a(t,"Submittrue",!0),t),hanchen:function(){},get_reply_user:function(t){var a=t.currentTarget.dataset.user_id,e=t.currentTarget.dataset.user_name;this.setData({placeholder_reply:"回复 "+e+":",get_reply_and_user_id:a,focus:!0})},page_get_reply:function(){this.setData({get_reply_and_page:this.data.get_reply_and_page+1,keyboardHeight:0}),this.get_reply_and_hui()},reply_and:function(t){this.setData({get_reply_and_hui_id:t.currentTarget.dataset.hui_id,get_reply_and_list:[],get_reply_and_page:1,isHuiFu:!0});var a=this,e=wx.createAnimation({duration:150,timingFunction:"ease"});(a.animation=e).translateY(550).step(),a.setData({animationData:e.export(),reply_and_hui:!0,select:!1}),a.get_reply_and_hui(),setTimeout((function(){e.translateY(0).step(),a.setData({animationData:e.export()})}),100)},get_reply_and_text:function(t){this.setData({get_reply_and_text:t.detail.value,isHuiFu:!0})},add_reply_and_hui:function(){if(""!=this.data.get_reply_and_text){wx.showLoading({title:"正在回复...",mask:!0});var t=this,a=s.getCache("userinfo"),e=new Object;e.token=s.globalData.token,e.openid=s.globalData.openid,e.much_id=s.siteInfo.uniacid,e.uid=a.uid,e.id=this.data.get_reply_and_hui_id,e.user_id=this.data.get_reply_and_user_id,e.duplex_content=this.data.get_reply_and_text;var i=s.api_root+"User/add_paper_reply_duplex";o.POST(i,{params:e,success:function(a){d({content:a.data.msg}),t.setData({get_reply_and_text:"",get_reply_and_list:[],placeholder_reply:"写评论",get_reply_and_page:1}),t.get_reply_and_hui(),wx.hideLoading(),_=1,t.setData({huifu_list:[]}),t.hui_fu_page()},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})}else d({content:"内容不能为空"})},get_reply_and_hui:function(){var t=this,a=(s.getCache("userinfo"),new Object);a.token=s.globalData.token,a.openid=s.globalData.openid,a.much_id=s.siteInfo.uniacid,a.id=t.data.get_reply_and_hui_id,a.page=this.data.get_reply_and_page;var e=s.api_root+"User/get_paper_reply_info",i=t.data.get_reply_and_list;o.POST(e,{params:a,success:function(a){0==a.data.list.length&&t.setData({di_get_reply:!0});for(var e=0;e<a.data.list.length;e++)i.push(a.data.list[e]),a.data.list[e].duplex_content=t.parseEmoji(a.data.list[e].duplex_content);t.setData({get_reply_and_info:a.data.info,get_reply_and_list:i})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},add_liwu:function(){this.setData({huifu:!0,select:!1,current:"tab3"})},zhuanfa:function(t){wx.showLoading({title:"加载中...",mask:!0}),this.setData({select:!1,zhuanfa:!0,this_user_info:t.detail.userInfo});var a=this,e=(t=s.getCache("userinfo"),new Object);e.token=s.globalData.token,e.openid=s.globalData.openid,e.much_id=s.siteInfo.uniacid,this.data.info.image_part?0<this.data.info.image_part.length&&(e.img=this.data.info.image_part[0]):1==this.data.info_zf.whether_open&&(e.img=this.data.info_zf.reis_img),2==this.data.info_type&&(this.data.info.image_part[0]?e.img=this.data.info.image_part[0]:e.img=s.http_root+"/addons/yl_welore/web/static/wechat/shipin.png"),1==this.data.info_type&&(e.img=s.http_root+"/addons/yl_welore/web/static/wechat/yuyin.png");var n=s.api_root+"User/base64EncodeImage";o.POST(n,{params:e,success:function(t){a.setData({base_data:t.data});var e=t.data.split(","),n=wx.base64ToArrayBuffer(e[1]),s=wx.env.USER_DATA_PATH+"/share_img"+a.data.id+".png";(a.data.info.image_part||0!=a.data.info_type)&&l.writeFileSync(s,n,"binary"),a.setData({fileName:s,check_img:a.data.info.image_part?a.data.info.image_part[0]:""}),wx.getImageInfo({src:s,success:function(t){wx.getSystemInfo({success:function(e){var n=t.width/t.height,s=.72*e.windowWidth/n+230,o=a.data.info.study_content.replace(/<[^>]*>/g,""),d=a.textByteLength(o,35),u=i(d,3),r=(u[0],u[1]),c=(u[2],15<r.length?15:r.length),l=parseFloat(s+22*c);a.setData({imgheght:l,imgHeight_z:s})}})},fail:function(){var t=a.data.info.study_content.replace(/<[^>]*>/g,""),e=a.textByteLength(t,35),n=i(e,3),s=(n[0],n[1]),o=(n[2],15<s.length?15:s.length),d=parseFloat(230+22*o);a.setData({imgheght:d})}}),wx.hideLoading()},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},no_zhuanfa:function(){this.setData({select:!0,zhuanfa:!1})},set_img_quan:function(){this.setData({select:!1,set_img_quan:!0,zhuanfa:!1}),wx.pageScrollTo({scrollTop:0}),this.getAvaterInfo()},no_set_img_quan:function(){this.setData({select:!0,set_img_quan:!1,zhuanfa:!1})},getAvaterInfo:function(){wx.showLoading({title:"生成中...",mask:!0});var t=this,a=(s.getCache("userinfo"),new Object);a.token=s.globalData.token,a.openid=s.globalData.openid,a.much_id=s.siteInfo.uniacid,a.img=t.data.this_user_info.avatarUrl;var e=s.api_root+"User/base64EncodeImage";o.POST(e,{params:a,success:function(a){t.getQrCode(a.data)},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},getQrCode:function(t){wx.showLoading({title:"生成中...",mask:!0});var a=this,e=(s.getCache("userinfo"),new Object);e.token=s.globalData.token,e.openid=s.globalData.openid,e.much_id=s.siteInfo.uniacid,e.id=a.data.id;var i=s.api_root+"User/qrcode";wx.request({url:i,method:"POST",data:e,responseType:"arraybuffer",header:{"content-type":"application/json,charset=utf-8"},success:function(e){var i=wx.arrayBufferToBase64(e.data);a.sharePosteCanvas(t,i)}})},sharePosteCanvas:function(t,a){wx.showLoading({title:"生成中...",mask:!0});var e=this,n=e.data.this_user_info,s=wx.createCanvasContext("myCanvas",e),o="";wx.createSelectorQuery().select("#canvas-container").boundingClientRect((function(d){var u=d.height;if(d.right,o=d.width,d.left,s.save(),s.setFillStyle("#ffffff"),s.fillRect(0,0,o,u),t){s.beginPath(),s.fill();var r=10,c=10,h=t.split(","),_=wx.base64ToArrayBuffer(h[1]),f=wx.env.USER_DATA_PATH+"/head_img"+e.data.id+".png";l.writeFileSync(f,_,"binary"),s.arc(25+r,25+c,25,0,2*Math.PI,!1),s.clip(),s.drawImage(f,r,c,50,50)}s.restore(),s.setFontSize(12),s.setFillStyle("#999"),s.setTextAlign("left"),s.fillText(n.nickName,r+60,c+20),s.setFontSize(14),s.setFillStyle("#000"),e.data.info.study_title?s.fillText(e.substr(e.data.info.study_title),r+60,c+45):s.fillText("找到一个好东西😍😍",r+60,c+45);var g=e.data.info.study_content.replace(/<[^>]*>/g,"").replace(/\n/g,""),p=e.textByteLength(g,35),m=i(p,3),w=(m[0],m[1]);m[2],s.setTextAlign("left"),s.setFillStyle("#000");for(var y=0;y<w.length&&!(15<y);y++)s.setFontSize(14),270<o?s.fillText(w[y],o-270,85+22*y):s.fillText(w[y],o-255,85+22*y);var v=wx.base64ToArrayBuffer(a),b=wx.env.USER_DATA_PATH+"/code_img"+e.data.id+".png";l.writeFileSync(b,v,"binary"),s.drawImage(b,o/2-50,u-140,110,110),s.setFontSize(10),s.setFillStyle("#000"),s.fillText("👆微信扫码或长按识别👆",o/2-50,u-20);var x=15<w.length?15:w.length;if(e.data.info.study_content)if(e.data.check_img&&2==e.data.info_type){var D="../../../style/icon/home_bf.png";s.drawImage(e.data.fileName,10,70+22*x,o-20,e.data.imgheght-250-22*x),s.drawImage(D,o/2-25,e.data.imgHeight_z/2-60,50,50)}else s.drawImage(e.data.fileName,0,70+22*x,o,e.data.imgheght-230-22*x);else e.data.check_img&&2==e.data.info_type?(D="../../../style/icon/home_bf.png",s.drawImage(e.data.fileName,10,50+22*x,o-20,e.data.imgheght-250),s.drawImage(D,o/2-25,e.data.imgHeight_z/2-60,50,50)):s.drawImage(e.data.fileName,0,70+22*x,o,e.data.imgheght-230);1==e.data.info_type&&(s.setFontSize(20),s.setFillStyle("#fff"),s.fillText(e.data.info.study_voice_time+"''",o-50,117+22*x),s.fillText(" ♬ ",20,117+22*x),s.setFontSize(18),s.fillText("一段神秘语音",50,117+22*x))})).exec(),setTimeout((function(){s.draw(),wx.canvasToTempFilePath({canvasId:"myCanvas",success:function(t){var a=t.tempFilePath;e.setData({imagePath_c:a})},fail:function(t){}}),wx.hideLoading()}),1e3)},saveShareImg:function(){var t=this;wx.showLoading({title:"正在保存",mask:!0}),setTimeout((function(){wx.canvasToTempFilePath({canvasId:"myCanvas",success:function(t){wx.hideLoading();var a=t.tempFilePath;wx.saveImageToPhotosAlbum({filePath:a,success:function(t){wx.showModal({content:"图片已保存到相册，赶紧晒一下吧~",showCancel:!1,confirmText:"好的",confirmColor:"#333",success:function(t){t.confirm},fail:function(t){}})},fail:function(t){"saveImageToPhotosAlbum:fail auth deny"==t.errMsg&&wx.showModal({content:"检测到您未打开微信保存图片到相册，开启后即可保存图片",confirmText:"去开启",success:function(t){t.confirm?wx.openSetting({success:function(t){}}):t.cancel}})}})},fail:function(t){}},t)}),1e3)},substr:function(t){return 0!=t.length&&null!=t&&(13<t.length?t.substring(0,13)+"...":t)},textByteLength:function(t,a){for(var e=0,i=1,n=0,s=[],o=0;o<t.length;o++)255<t.charCodeAt(o)?i*a<(e+=2)&&(e++,s.push(t.slice(n,o)),n=o,i++):i*a<++e&&(s.push(t.slice(n,o)),n=o,i++);return s.push(t.slice(n,t.length)),[e,s,i]},get_liwu_ph:function(){var t=this,a=(s.getCache("userinfo"),new Object);a.token=s.globalData.token,a.openid=s.globalData.openid,a.much_id=s.siteInfo.uniacid,a.uid=this.data.info.user_id;var e=s.api_root+"User/get_user_guard";o.POST(e,{params:a,success:function(a){"success"==a.data.status&&t.setData({liwu_ph:a.data.info,liwu_count:a.data.count})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},handleCancel1:function(){this.setData({visible:!1,select:!0,visible1:!1,visible2:!1})},handleCancel2:function(){this.setData({actions:[],actions2:[]});var t=this.data.info,a=this.data.actions,e=wx.getStorageSync("openId");t.openid!=e&&"da"!=t.is_qq&&"xiao"!=t.is_qq&&1!=this.data.admin||a.push({name:"删除",type:"sc",is_qq:t.is_qq,icon:"trash"}),"da"!=t.is_qq&&"xiao"!=t.is_qq&&1!=this.data.admin||(a.push({name:"置顶",type:"zd",icon:"packup"}),t.user_id!=this.data.uid&&a.push({name:"禁言",type:"jy",icon:"close"}),0!=t.topping_time&&a.push({name:"取消置顶",type:"qxzd",icon:"unfold"})),this.setData({visible:!0,select:!1,actions:a})},handleCancel3:function(t){this.setData({actions1:[]});var a=t.currentTarget.dataset.user_id,e=this.data.actions1,i=this.data.info;if(i.user_id!=this.data.uid&&"da"!=i.is_qq&&"xiao"!=i.is_qq&&1!=this.data.admin||e.push({name:"删除",type:"sc",id:t.currentTarget.dataset.id,is_qq:i.is_qq,user_id:a,icon:"trash",key:t.currentTarget.dataset.key}),a==this.data.uid&&"no"==i.is_qq&&i.user_id!=this.data.uid&&e.push({name:"删除",type:"sc",id:t.currentTarget.dataset.id,is_qq:i.is_qq,user_id:a,icon:"trash",key:t.currentTarget.dataset.key}),a!=this.data.uid&&"no"==i.is_qq&&0==this.data.admin&&e.push({name:"举报",type:"jb",id:t.currentTarget.dataset.id,user_id:a,icon:"warning"}),a!=this.data.uid&&("da"==i.is_qq||"xiao"==i.is_qq||1==this.data.admin)){e.push({name:"禁言",type:"jy",user_id:a,icon:"close"});var n=this.data.actions2;n.push({name:"1天",day:1,user_id:a},{name:"3天",day:3,user_id:a},{name:"7天",day:7,user_id:a},{name:"15天",day:15,user_id:a},{name:"30天",day:30,user_id:a}),this.setData({actions2:n})}this.setData({visible1:!0,select:!1,actions1:e})},handleClickItem2:function(t){var a=t.detail.index,e=this.data.actions1[a];if("jy"==e.type){this.setData({actions2:[]});var i=this.data.actions2;i.push({name:"1天",day:1,user_id:e.user_id},{name:"3天",day:3,user_id:e.user_id},{name:"7天",day:7,user_id:e.user_id},{name:"15天",day:15,user_id:e.user_id},{name:"30天",day:30,user_id:e.user_id}),this.setData({visible:!1,visible1:!1,visible2:!0,actions2:i})}"jb"==e.type&&(this.setData({visible1:!1}),this.jubao({kkk:1,id:e.id})),"sc"==e.type&&("da"!=e.is_qq&&"xiao"!=e.is_qq||e.user_id==this.data.uid?this.del_huifu({id:e.id,key:e.key}):this.setData({visible1:!1,del_msg:!0,huifu_id:e.id}),this.setData({visible1:!1}))},handleClickItem1:function(t){var a=t.detail.index,e=this.data.actions[a],i=this.data.info,n=wx.getStorageSync("openId"),s=this.data.actions2;"jy"==e.type&&(s.push({name:"1天",day:1,user_id:i.user_id},{name:"3天",day:3,user_id:i.user_id},{name:"7天",day:7,user_id:i.user_id},{name:"15天",day:15,user_id:i.user_id},{name:"30天",day:30,user_id:i.user_id}),this.setData({visible:!1,visible2:!0,actions2:s})),"jb"==e.type&&(this.setData({visible:!1}),this.jubao({kkk:0,id:0})),"zd"==e.type&&(this.setData({visible:!1,select:!0}),this.placement()),"qxzd"==e.type&&(this.setData({visible:!1,select:!0}),this.placement()),"sc"==e.type&&("da"!=e.is_qq&&"xiao"!=e.is_qq||i.user_id!=this.data.uid&&this.setData({visible1:!1,tz_del_msg:!0}),i.openid==n&&this.del_tz_do(),this.onLoad(),this.setData({visible:!1}))},banned_user:function(t){var a=t.detail.index,e=this.data.actions2[a];this.setData({actions_index:e,visible2:!1,tz_jin_msg:!0})},do_banned_user:function(){var t=this,a=s.getCache("userinfo"),e=new Object;e.token=s.globalData.token,e.openid=s.globalData.openid,e.much_id=s.siteInfo.uniacid,e.uid=a.uid,e.user_id=this.data.actions_index.user_id,e.day=this.data.actions_index.day,e.refer_type=this.data.info.is_qq,e.tory_id=this.data.info.tory_id,e.beget=this.data.is_qq_text;var i=s.api_root+"User/do_banned_user";o.POST(i,{params:e,success:function(a){a.data.status,t.hideModal(),d({content:a.data.msg,duration:0}),setTimeout((function(){d.hide()}),3e3)},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},placement:function(){var t=this,a=(s.getCache("userinfo"),new Object);a.token=s.globalData.token,a.openid=s.globalData.openid,a.much_id=s.siteInfo.uniacid,a.id=this.data.id;var e=s.api_root+"User/placement";o.POST(e,{params:a,success:function(a){"success"==a.data.status?(d({content:a.data.msg}),t.get_article_info()):d({content:a.data.msg})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},get_ad:function(){var t=this,a=(s.getCache("userinfo"),new Object);a.token=s.globalData.token,a.openid=s.globalData.openid,a.much_id=s.siteInfo.uniacid;var e=s.api_root+"User/get_ad";o.POST(e,{params:a,success:function(a){"账户未授权!"==a.data.msg&&wx.navigateTo({url:"/pages/author/index?type=1&id="+t.data.id+"&info_type="+t.data.info_type}),"success"==a.data.status?t.setData({ad_info:a.data.info,info_zf:a.data.info_zf}):d({content:a.data.msg})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},rotate3d:function(){var t=this,a=wx.createAnimation({duration:300,timingFunction:"ease"});(t.animation_zan=a).rotate3d(0,1,0,180).step(),this.setData({animationData_zan:a.export()}),setTimeout((function(){a.rotate3d(0,1,0,0).step(),t.setData({animationData_zan:a.export()})}),100)},rotate3d_sc:function(){var t=this,a=wx.createAnimation({duration:350,timingFunction:"linear"});(t.animation_sc=a).rotate(360).step(),this.setData({animationData_sc:a.export()}),setTimeout((function(){t.setData({animationData_sc:a.export()})}),350)},handleChange:function(t){var a=t.detail;this.setData({current:a.key})},handleOpen5:function(){this.setData({del_mod:!0})},handleChange_h:function(t){var a=t.detail;this.setData({current_h:a.key}),"h1"==a.key&&(f="all"),"h2"==a.key&&(f="main"),"h3"==a.key&&(f="my"),this.hui_fu_page(1)},get_login_get:function(){var t=this;wx.login({success:function(a){var e=a.code;wx.getUserInfo({success:function(a){var i=a.userInfo,n=a.iv,u=a.encryptedData,r={code:e,avatarUrl:a.userInfo.avatarUrl,nickName:a.userInfo.nickName,gender:a.userInfo.gender,province:a.userInfo.province,city:a.userInfo.city};wx.request({url:s.globalData.url+"tp-base/api/login",method:"post",data:r,header:{"content-type":"application/json"},success:function(a){wx.setStorageSync("openId",a.data.openid),t.setData({openid:a.data.openid}),s.updateUserInfo(a,n,u);var e=new Object;e.wx_openid=a.data.openid,e.userInfo=i,e.uniacid=s.siteInfo.uniacid,e.iv=n,e.encryptedData=u,e.skey=a.data.session_key,o.POST(s.api_root+"Login/do_login",{params:e,success:function(e){if(s.globalData.token=e.data.token,s.globalData.openid=a.data.openid,0!=t.data.show){_=1,f="all";e=s.getCache("userinfo");t.setData({uid:e.uid,design:s.globalData.design,height:s.globalData.height,huifu_list:[]}),t.get_ad(),t.get_liwu_all(),t.get_article_info(),t.get_diy(),d.hide()}}})}})}})}})},onLoad:function(t){this.setData({id:t.id,info_type:t.type});var a=this;t.jid&&this.setData({jid:t.jid}),wx.getSystemInfo({success:function(t){a.setData({platform:t.platform})}});var e=this.selectComponent(".mp-emoji");this.emojiNames=e.getEmojiNames(),this.parseEmoji=e.parseEmoji},onShow:function(){var t=this;wx.getSetting({success:function(a){a.authSetting["scope.userInfo"]?(t.setData({showBtrue:!1}),t.get_login_get()):t.setData({showBtrue:!0})}})},zaiyici:function(){this.onShow()},get_diy:function(){var t=s.api_root+"User/get_diy",a=this,e=s.getCache("userinfo"),i=new Object;i.token=s.globalData.token,i.openid=s.globalData.openid,i.uid=e.uid,i.much_id=s.siteInfo.uniacid,i.version=s.version,o.POST(t,{params:i,success:function(t){a.setData({version:t.data.version,admin:t.data.admin})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},handleChange1:function(t){var a=t.detail.value,e=this.data.li_list[this.data.li_index];this.setData({li_number:a,li_sum:(e.tr_conch*a).toFixed(2)})},reward:function(){var t=this,a=s.getCache("userinfo"),e=new Object;e.token=s.globalData.token,e.openid=s.globalData.openid,e.num=this.data.li_number,e.uid=a.uid,e.user_id=this.data.info.user_id,e.much_id=s.siteInfo.uniacid,e.li_id=this.data.li_list[this.data.li_index].id;var i=s.api_root+"User/user_reward";o.POST(i,{params:e,success:function(a){"success"==a.data.status?(d({content:a.data.msg}),t.get_liwu_all()):d({content:a.data.msg})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},liwu_index:function(t){var a=t.currentTarget.dataset.k,e=(t.currentTarget.dataset.id,this.data.li_list[a]);this.setData({li_index:a,li_number:1,li_sum:e.tr_conch})},get_liwu_all:function(){var t=this,a=s.getCache("userinfo"),e=new Object;e.token=s.globalData.token,e.openid=s.globalData.openid,e.much_id=s.siteInfo.uniacid,e.uid=a.uid;var i=s.api_root+"User/get_liwu";o.POST(i,{params:e,success:function(a){"success"==a.data.status?t.setData({li_list:a.data.info,user_liwu:a.data.user_info}):t.setData({li_if:!0,li_msg:a.data.msg}),setTimeout((function(){t.setData({li_if:!1})}),3e3)},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},get_huifu_zan:function(t){var a=t.currentTarget.dataset.kkk,e=t.currentTarget.dataset.index,i=this,n=s.getCache("userinfo"),u=new Object;u.token=s.globalData.token,u.openid=s.globalData.openid,u.id=this.data.id,u.uid=n.uid,u.hui_id=a,u.much_id=s.siteInfo.uniacid;var r=s.api_root+"User/add_paper_prely";o.POST(r,{params:u,success:function(t){if("success"==t.data.status){wx.vibrateShort();var a=i.data.huifu_list;a[e].is_huifu_zan=0==a[e].is_huifu_zan,a[e].is_huifu_zan_count=0==a[e].is_huifu_zan?parseInt(a[e].is_huifu_zan_count)-1:parseInt(a[e].is_huifu_zan_count)+1,i.setData({huifu_list:a})}else d({content:t.data.msg})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},jubao:function(t){var a=t.kkk,e=t.id,i=this,n=wx.createAnimation({duration:150,timingFunction:"linear"});(i.animation=n).translateY(230).step(),i.setData({animationJbData:n.export(),jubao:!0,kkk:a,type_id:e,select:!1}),setTimeout((function(){n.translateY(0).step(),i.setData({animationJbData:n.export()})}),100)},no_jubao:function(){this.setData({jubao:!1,select:!0})},get_jubao_text:function(t){var a=t.detail.value;this.setData({jubao_text:a})},jubao_submit:function(t){var a=this.data.kkk,e=this,i=(t=s.getCache("userinfo"),new Object);i.token=s.globalData.token,i.openid=s.globalData.openid,i.id=0==this.data.type_id?this.data.id:this.data.type_id,i.uid=t.uid,i.tale_type=a,i.much_id=s.siteInfo.uniacid,i.content=e.data.jubao_text;var n=s.api_root+"User/add_paper_complaint";o.POST(n,{params:i,success:function(t){"success"==t.data.status?(d({content:t.data.msg}),e.setData({jubao:!1})):d({content:t.data.msg})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},add_zan:function(t){var a=t.currentTarget.dataset.kkk,e=s.getCache("userinfo"),i=new Object;i.token=s.globalData.token,i.openid=s.globalData.openid,i.id=this.data.id,i.uid=e.uid,i.much_id=s.siteInfo.uniacid,i.jid=this.data.jid,i.zan_type=1==this.data.info.is_info_zan?1:0,i.applaud_type=a;var u=s.api_root+"User/add_user_zan";console.log(this.data.jid),console.log(i.jid),wx.vibrateShort();var r=this.data.info;wx.vibrateShort();var c,l,h="info.is_info_zan",_="info.info_zan_count_this";0==r.is_info_zan?this.setData((n(c={},h,!0),n(c,_,r.info_zan_count_this+1),c)):this.setData((n(l={},h,!1),n(l,_,r.info_zan_count_this-1),l)),this.rotate3d(),o.POST(u,{params:i,success:function(t){"success"==t.data.status||d({content:t.data.msg}),t.data.num&&wx.showToast({title:"点赞成功，获得"+t.data.num+"积分",icon:"none",duration:2e3})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},add_sc:function(){var t=s.getCache("userinfo"),a=new Object;a.token=s.globalData.token,a.openid=s.globalData.openid,a.id=this.data.id,a.uid=t.uid,a.much_id=s.siteInfo.uniacid,a.sc_type=1==this.data.info.is_info_sc?1:0,wx.vibrateShort();var e,i,u=this.data.info,r="info.is_info_sc",c="info.info_sc_count_this";0==u.is_info_sc?this.setData((n(e={},r,!0),n(e,c,u.info_sc_count_this+1),e)):this.setData((n(i={},r,!1),n(i,c,u.info_sc_count_this-1),i)),this.rotate3d_sc();var l=s.api_root+"User/add_user_collect";o.POST(l,{params:a,success:function(t){"success"==t.data.status||d({content:t.data.msg})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},hid:function(t){this.setData({reply_and_hui:!1,huifu:!1,select:1,keyboardHeight:0}),this.hideAllPanel()},submit:function(){var t=this,a=s.getCache("userinfo");if(t.data.Submittrue)if("tab1"!=this.data.current||""!=this.data.text||0!=this.data.img_arr.length)if("tab2"!=this.data.current||""!=this.data.file){wx.showLoading({title:"回复中...",mask:!0}),t.setData({Submittrue:!1});var e=new Object;e.token=s.globalData.token,e.openid=s.globalData.openid,e.id=this.data.id,e.uid=a.uid,e.much_id=s.siteInfo.uniacid,e.reply_type="tab1"==this.data.current?0:1,e.text=this.data.text,e.file_ss=this.data.file_ss,e.img_arr=this.data.img_arr,""!=this.data.file?wx.uploadFile({url:s.api_root+"User/img_upload",filePath:t.data.file,name:"sngpic",formData:{token:s.globalData.token,openid:s.globalData.openid,much_id:s.siteInfo.uniacid},header:{"Content-Type":"multipart/form-data"},success:function(a){var i=JSON.parse(a.data);e.file=i.url,e.jid=t.data.jid,t.post(e)},fail:function(t){d({content:"上传错误！",type:"error"})}}):(e.file=this.data.file,e.jid=t.data.jid,t.post(e)),t.setData({text:"",comment:""})}else d({content:"语音内容不能为空"});else d({content:"回复内容不能为空"})},post:function(t){var a=s.api_root+"User/add_paper_reply",e=this;o.POST(a,{params:t,success:function(t){t.data.num&&wx.showToast({title:"回复成功，获得"+t.data.num+"积分",icon:"none",duration:2e3}),"success"==t.data.status?(e.setData({huifu:!1,file:"",img_arr:[],di_msg:!1,select:!0,img_botton:!0,emojiShow:!1,text:"",Submittrue:!0,keyboardHeight:0}),e.get_article_info(1)):d({content:t.data.msg}),wx.hideLoading()},fail:function(){e.setData({Submittrue:!0}),wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},ting_play:function(t){for(var a=this,e=this.data.huifu_list,i=0;i<e.length;i++)e[i].is_voice=!1;this.setData({huifu_list:e});var n=t.currentTarget.dataset.key;r.src=t.currentTarget.dataset.vo,r.play(),e[n].is_voice=!0,this.setData({huifu_list:e,huifu_list_index:n}),r.onEnded((function(t){e[n].is_voice=!1,a.setData({huifu_list:e})}))},ting_stop:function(t){r.stop();var a=t.currentTarget.dataset.key,e=this.data.huifu_list;e[a].is_voice=!1,this.setData({huifu_list:e})},get_article_info:function(){var t=this,a=0<arguments.length&&void 0!==arguments[0]?arguments[0]:0,i=s.api_root+"User/get_article_info",n=this,u=s.getCache("userinfo"),r=new Object;r.token=s.globalData.token,r.openid=s.globalData.openid,r.id=t.data.id,r.uid=u.uid,r.much_id=s.siteInfo.uniacid,r.version=s.version,o.POST(i,{params:r,success:function(i){var s="";if(i.data.info){s=i.data.info.realm_name?e.replaceSpecialChar(i.data.info.realm_name):"",i.data.info.study_content=t.parseEmoji(i.data.info.study_content),i.data.info.realm_name=s;for(var o=0;o<i.data.info.study_content.length;o++)i.data.info.study_content[o].content=i.data.info.study_content[o].content.replace(/\u0020/g,"&nbsp;")}i.data.info.num&&wx.showToast({title:"浏览成功，获得"+i.data.info.num+"积分",icon:"none",duration:2e3}),"success"==i.data.status?(n.setData({info:i.data.info}),0!=i.data.info.is_open&&1!=i.data.info.is_buy||wx.hideShareMenu(),n.hui_fu_page(a),n.get_liwu_ph()):(d({content:i.data.msg,duration:0}),setTimeout((function(){d.hide(),"该信息已被删除"==i.data.msg&&n._navback(),"请购买后再查看详情！"==i.data.msg&&n._navback()}),1500));var u=wx.getStorageSync("openId");t.data.info.openid!=u?t.setData({buxianshi:!1}):t.setData({buxianshi:!0})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},hui_fu_page:function(t){var a=this;1==t&&(_=1,a.setData({huifu_list:[]}));var e=s.api_root+"User/get_article_huifu",i=s.getCache("userinfo"),n=new Object;n.token=s.globalData.token,n.openid=s.globalData.openid,n.id=this.data.id,n.uid=i.uid,n.much_id=s.siteInfo.uniacid,n.page=_,n.show_type=f;var u=a.data.huifu_list;o.POST(e,{params:n,success:function(t){if("success"==t.data.status)if(0==t.data.huifu.length)a.setData({di_msg:!0});else{for(var e=0;e<t.data.huifu.length;e++){u.push(t.data.huifu[e]),t.data.huifu[e].reply_content=a.parseEmoji(t.data.huifu[e].reply_content);for(var i=0;i<t.data.huifu[e].huifu_huifu.length;i++)t.data.huifu[e].huifu_huifu[i].duplex_content=a.parseEmoji(t.data.huifu[e].huifu_huifu[i].duplex_content)}a.setData({huifu_list:t.data.huifu})}else d({content:t.data.msg})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},previewOneImage:function(){var t=this,a=(s.getCache("userinfo"),s.api_root+"User/img_upload");wx.chooseImage({count:1,sizeType:["original","compressed"],sourceType:["album","camera"],success:function(e){d({content:"上传中...",type:"loading"});var i=e.tempFilePaths;wx.uploadFile({url:a,filePath:i[0],name:"sngpic",formData:{token:s.globalData.token,openid:s.globalData.openid},header:{"Content-Type":"multipart/form-data"},success:function(a){var e=JSON.parse(a.data);"error"==e.status?d({content:e.msg}):(t.setData({img_arr:t.data.img_arr.concat(e.url),img_botton:!1}),d.hide())},fail:function(t){d({content:"上传错误！",type:"error"})}})}})},del_huifu:function(t){var a=t.id;this.setData({huifu_id:a,huifu_key:t.key,del_mod:!0})},clearOneImage:function(t){var a=t.target.dataset.index,e=this.data.img_arr;e.splice(a,1),this.setData({img_arr:e}),this.setData({img_botton:!0})},get_text:function(t){var a=t.detail.value;this.setData({text:a,isHuiFu:!1})},huifu:function(t){var a=this,e=wx.createAnimation({duration:150,timingFunction:"linear"});(a.animation=e).translateY(400).step(),a.setData({animationData:e.export(),huifu:!0,select:!1,current:"tab1"}),setTimeout((function(){e.translateY(0).step(),a.setData({animationData:e.export()})}),100)},no_huifu:function(){var t=wx.createAnimation({duration:5,timingFunction:"linear"});t.translateY(0).step(),this.setData({animationData:t.export(),huifu:!1,select:!0,reply_and_hui:!1,keyboardHeight:0})},previewImage:function(t){this.setData({show:!1});var a=t.target.dataset.src;wx.previewImage({current:a,urls:this.data.info.image_part})},previewHuiImage:function(t){this.setData({show:!1});var a=t.target.dataset.src,e=t.target.dataset.index;wx.previewImage({current:a,urls:this.data.huifu_list[e].image_part})},previewHuiAndImage:function(t){this.setData({show:!1});var a=t.target.dataset.src;wx.previewImage({current:a,urls:this.data.get_reply_and_info.image_part})},onReachBottom:function(){d({duration:0,content:"加载中",type:"loading",mask:!1}),_+=1,this.hui_fu_page(),d.hide()},play:function(t){var a=this,e=this.data.info;r.src=t.currentTarget.dataset.vo,r.play(),e.is_voice=!0,this.setData({info:e}),r.onEnded((function(t){e.is_voice=!1,a.setData({info:e})}))},stop:function(t){r.stop(),t.currentTarget.dataset.key;var a=this.data.info;a.is_voice=!1,this.setData({info:a})},touchStart:function(){d({duration:0,content:"正在录音",image:s.http_root+"/addons/yl_welore/web/static/wechat/yuyin.gif",mask:!1}),this.start()},touchEnd:function(){d.hide(),this.stop_hf()},start:function(){var t=this;t.setData({file_ss:0}),u.start(c),u.onStart((function(){h=setInterval((function(){var a=t.data.file_ss+1;60<=a&&t.touchEnd(),t.setData({file_ss:a})}),1e3)})),u.onError((function(t){}))},stop_hf:function(){var t=this,a=this;u.stop(),u.onStop((function(e){t.tempFilePath=e.tempFilePath,a.setData({file:e.tempFilePath}),clearInterval(h),h=""}))},play_hf:function(){r.autoplay=!0,r.src=this.data.file,r.play(),r.onPlay((function(){}))},hideModal:function(){this.setData({del_mod:!1,del_msg:!1,tz_del_msg:!1,select:!0,tz_jin_msg:!1})},is_qq_text:function(t){this.setData({is_qq_text:t.detail.value})},del_do:function(){var t=this,a=s.api_root+"User/del_article_huifu",e=s.getCache("userinfo"),i=new Object;i.token=s.globalData.token,i.openid=s.globalData.openid,i.uid=e.uid,i.much_id=s.siteInfo.uniacid,i.paper_id=this.data.info.id,i.id=this.data.huifu_id,i.is_qq_text=this.data.is_qq_text;var n=t.data.huifu_list;o.POST(a,{params:i,success:function(a){"success"==a.data.status?(n.splice(t.data.huifu_key,1),t.setData({del_mod:!1,visible1:!1,del_msg:!1,is_qq_text:"",select:!0,huifu_list:n})):t.setData({del_mod:!1}),d({content:a.data.msg})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},del_tz_do:function(){var t=this,a=s.api_root+"User/del_article",e=s.getCache("userinfo"),i=new Object;i.token=s.globalData.token,i.openid=s.globalData.openid,i.uid=e.uid,i.much_id=s.siteInfo.uniacid,i.paper_id=this.data.info.id,i.is_qq_text=this.data.is_qq_text,o.POST(a,{params:i,success:function(a){"success"==a.data.status?(t.setData({del_mod:!1,visible1:!1,tz_del_msg:!1,is_qq_text:""}),d({content:a.data.msg,duration:0}),setTimeout((function(){d.hide(),t._navback()}),1500)):(t.setData({del_mod:!1}),d({content:a.data.msg}));var e=getCurrentPages();if(e.length>1){var i=e[e.length-2];i.data.tory_list.splice(i.data.dataListindex,1)}},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},onShareAppMessage:function(t){s.globalData.forward;var a=s.api_root+"User/share",e=new Object,i=wx.getStorageSync("openId");return e.paper_id=this.data.info.id,e.much_id=s.siteInfo.uniacid,e.openid=i,e.jid=this.data.jid,e.token=s.globalData.token,o.POST(a,{params:e,success:function(t){t.data.num&&wx.showToast({title:"转发成功，获得"+t.data.num+"积分",icon:"none",duration:3e3})}}),{title:"分享",path:"/pages/packageA/showOff_article/index?id="+this.data.id+"&type="+this.data.info_type+"&jid="+this.data.jid,success:function(t){d({content:"转发成功"})},fail:function(t){d({content:"转发失败"})}}},_navback:function(){var t=getCurrentPages(),a=(t[t.length-1],t[t.length-2]);1!=t.length?(a.setData({show:!1}),wx.navigateBack()):this._backhome()},_backhome:function(){wx.switchTab({url:"/pages/index/index"})},pageScrollToBottom:function(){wx.createSelectorQuery().select("#page").boundingClientRect((function(t){wx.pageScrollTo({scrollTop:t.bottom})}))},showEmoji:function(){this.setData({functionShow:!1,emojiShow:this.data._keyboardShow||!this.data.emojiShow,keyboardHeight:0})},insertEmoji:function(t){var a=t.detail.emotionName,e=this.data,i=e.cursor,n=e.text,s=e.get_reply_and_text;if(e.isHuiFu){var o=s.slice(0,i)+a+s.slice(i);this.setData({get_reply_and_text:o})}else{var d=n.slice(0,i)+a+n.slice(i);this.setData({text:d})}this.setData({cursor:i+a.length})},deleteEmoji:function(){var t=this.data.cursor,a=this.data.text,e="",i=0,n=6,s=t-n;s<0&&(s=0,n=t);var o=a.slice(s,t),d=o.match(/\[([\u4e00-\u9fa5\w]+)\]$/g);if(d){var u=d[0],r=n-u.length;if(this.emojiNames.indexOf(u)>=0){var c=o.replace(u,"");e=a.slice(0,s)+c+a.slice(t),i=s+r}}else{var l=t-1;l<0&&(l=0),e=a.slice(0,l)+a.slice(t),i=l}this.setData({text:e,cursor:i})},onBlur:function(t){this.data._keyboardShow=!1,this.data.cursor=t.detail.cursor||0,this.setData({keyboardHeight:0})},isHuiFu:function(){this.data._keyboardShow=!0,this.setData({isHuiFu:!0}),this.hideAllPanel()},isHuiFuNo:function(){this.data._keyboardShow=!0,this.setData({isHuiFu:!1}),this.hideAllPanel()},hideAllPanel:function(){this.setData({functionShow:!1,emojiShow:!1})},onConfirm:function(){this.onsend()},onsend:function(){this.data.text;var t=this.parseEmoji(this.data.text);this.setData({parsedComment:t,text:""})},onkeyboardHeightChange:function(t){var a=t.detail.height;this.setData({keyboardHeight:a})},others:function(t){}});
},{isPage:true,isComponent:true,currentFile:'pages/packageA/article/index.js'});require("pages/packageA/article/index.js");$gwx0_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_3 || [];
function gz$gwx0_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showBtrue']])
Z([[2,'==='],[[7],[3,'showBtrue']],[1,false]])
Z([3,'dataListindex'])
Z([[7],[3,'tory_list']])
Z([3,'t_index'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'study_type']],[1,0]])
Z([3,'weui-cells weui-cells_after-title'])
Z([3,'margin-bottom:10rpx;'])
Z([3,'weui-cell'])
Z([3,'font-size:15px;'])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'gender']],[1,1]],[[2,'=='],[[6],[[7],[3,'item']],[3,'gender']],[1,0]]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'gender']],[1,2]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'check_qq']],[1,'da']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'check_qq']],[1,'xiao']])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'red']],[1,1]],[[2,'=='],[[7],[3,'version']],[1,0]]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'is_buy']],[1,1]],[[2,'=='],[[7],[3,'version']],[1,0]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'is_buy']],[1,1]],[[2,'=='],[[7],[3,'version']],[1,0]]],[[2,'=='],[[6],[[7],[3,'item']],[3,'purchase']],[1,0]]],[[2,'!='],[[6],[[7],[3,'item']],[3,'user_id']],[[7],[3,'uid']]]],[[2,'!='],[[7],[3,'this_da_qq']],[1,1]]],[[2,'!='],[[7],[3,'this_xiao_qq']],[1,1]]],[[2,'=='],[[7],[3,'admin']],[1,0]]])
Z([3,'purchase_paper'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[7],[3,'dataListindex']])
Z([[6],[[7],[3,'item']],[3,'buy_price']])
Z([3,'display:flex;flex-wrap:wrap;'])
Z([[6],[[7],[3,'item']],[3,'study_title']])
Z([3,'*this'])
Z([a,[3,'height:'],[[7],[3,'lineHeight']],[3,'px']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,2]])
Z([[6],[[7],[3,'item']],[3,'study_content']])
Z(z[23])
Z([a,z[24][1],z[24][2],z[24][3]])
Z(z[25])
Z(z[26])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'!='],[[6],[[7],[3,'item']],[3,'is_buy']],[1,1]],[[2,'=='],[[6],[[7],[3,'item']],[3,'purchase']],[1,1]]],[[2,'=='],[[6],[[7],[3,'item']],[3,'user_id']],[[7],[3,'uid']]]],[[2,'=='],[[7],[3,'this_da_qq']],[1,1]]],[[2,'=='],[[7],[3,'this_xiao_qq']],[1,1]]],[[2,'=='],[[7],[3,'admin']],[1,1]]])
Z([3,'indexs'])
Z(z[19])
Z([3,'none'])
Z([a,[3,'/pages/packageA/article/index?id\x3d'],z[18],[3,'\x26type\x3d0\x26jid\x3d'],[[7],[3,'jid']]])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'study_content']],[1,'']])
Z(z[21])
Z(z[22])
Z(z[23])
Z([a,z[24][1],z[24][2],z[24][3]])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[23])
Z([a,z[24][1],z[24][2],z[24][3]])
Z(z[25])
Z(z[26])
Z([3,'overflow:hidden'])
Z([3,'img_index'])
Z([3,'img'])
Z([[6],[[7],[3,'item']],[3,'image_part']])
Z([3,'img_list'])
Z([[2,'&&'],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'image_part']],[3,'length']],[1,1]],[[2,'!='],[[7],[3,'img']],[1,'']]])
Z(z[50])
Z(z[51])
Z(z[52])
Z(z[53])
Z([[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'image_part']],[3,'length']],[1,2]])
Z([3,'width:47%;float:left;text-align:center;padding-left:8px;'])
Z([[2,'=='],[[7],[3,'img_index']],[1,0]])
Z([[2,'=='],[[7],[3,'img_index']],[1,1]])
Z(z[50])
Z(z[51])
Z(z[52])
Z(z[53])
Z([[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'image_part']],[3,'length']],[1,3]])
Z(z[61])
Z(z[62])
Z([[2,'=='],[[7],[3,'img_index']],[1,2]])
Z(z[50])
Z(z[51])
Z(z[52])
Z(z[53])
Z([[2,'&&'],[[2,'>='],[[6],[[6],[[7],[3,'item']],[3,'image_part']],[3,'length']],[1,4]],[[2,'<'],[[6],[[6],[[7],[3,'item']],[3,'image_part']],[3,'length']],[1,9]]])
Z(z[61])
Z(z[62])
Z(z[70])
Z([[2,'=='],[[7],[3,'img_index']],[1,3]])
Z(z[50])
Z(z[51])
Z(z[52])
Z(z[53])
Z([[2,'>='],[[6],[[6],[[7],[3,'item']],[3,'image_part']],[3,'length']],[1,9]])
Z([[2,'!='],[[6],[[7],[3,'item']],[3,'address_name']],[1,null]])
Z([3,'weui-flex'])
Z([3,'padding-bottom:10px;padding-top:10px;'])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'topping_time']],[1,0]],[[2,'=='],[[7],[3,'actions_name']],[1,'按发帖时间']]])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'is_buy']],[1,1]],[1,''],[1,'add_zan']])
Z(z[18])
Z(z[19])
Z(z[35])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'is_info_zan']],[1,false]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'is_info_zan']],[1,true]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'study_type']],[1,2]])
Z(z[6])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[14])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z([a,z[24][1],z[24][2],z[24][3]])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[23])
Z([a,z[24][1],z[24][2],z[24][3]])
Z(z[25])
Z(z[26])
Z(z[32])
Z(z[33])
Z(z[19])
Z(z[35])
Z([a,z[36][1],z[18],[3,'\x26type\x3d2\x26jid\x3d'],z[36][4]])
Z(z[37])
Z(z[21])
Z(z[22])
Z(z[23])
Z([a,z[24][1],z[24][2],z[24][3]])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[23])
Z([a,z[24][1],z[24][2],z[24][3]])
Z(z[25])
Z(z[26])
Z(z[32])
Z(z[8])
Z([3,'overflow:hidden;width:91%;margin:0 auto;padding:0!important;'])
Z([[2,'!'],[[6],[[7],[3,'isVideo']],[[7],[3,'dataListindex']]]])
Z(z[139])
Z([[6],[[7],[3,'isVideo']],[[7],[3,'dataListindex']]])
Z(z[85])
Z(z[86])
Z(z[87])
Z(z[88])
Z(z[89])
Z(z[18])
Z(z[19])
Z(z[35])
Z([3,'padding-top:2px;'])
Z(z[93])
Z(z[94])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'tory_list']],[3,'length']],[1,0]],[[2,'=='],[[6],[[7],[3,'getInfo']],[3,'attention']],[1,0]]],[[2,'=='],[[6],[[7],[3,'top_list']],[3,'length']],[1,0]]],[[7],[3,'isOk']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'tory_list']],[3,'length']],[1,0]],[[2,'=='],[[6],[[7],[3,'getInfo']],[3,'attention']],[1,1]]],[[2,'=='],[[6],[[7],[3,'getInfo']],[3,'is_trailing']],[1,false]]],[[2,'=='],[[7],[3,'admin']],[1,0]]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'getInfo']],[3,'attention']],[1,1]],[[2,'=='],[[6],[[7],[3,'getInfo']],[3,'is_trailing']],[1,true]]])
Z([[2,'=='],[[7],[3,'version']],[1,0]])
Z([[7],[3,'animationM']])
Z([3,'nav_add'])
Z([3,'img-style'])
Z([3,'shipin'])
Z([[2,'&&'],[[2,'=='],[[6],[[6],[[7],[3,'diy']],[3,'user_vip']],[3,'video_member']],[1,1]],[[2,'=='],[[7],[3,'version']],[1,0]]])
Z([[2,'=='],[[6],[[7],[3,'getInfo']],[3,'attention']],[1,0]])
Z(z[156])
Z(z[157])
Z(z[158])
Z(z[159])
Z(z[160])
Z([3,'transform:translate(100px,-105px) rotateZ(360deg) !important;'])
Z(z[161])
Z([3,'toast'])
Z([[7],[3,'actions']])
Z([3,'handleCancel1'])
Z([3,'handleClickItem1'])
Z([[7],[3,'visible']])
Z([3,'deleteEmoji'])
Z([3,'insertEmoji'])
Z([3,'submit'])
Z([3,'mp-emoji'])
Z([[7],[3,'emojiSource']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_3=true;
var x=['./pages/packageA/circle_info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_3_1()
var oRG=_v()
_(r,oRG)
if(_oz(z,0,e,s,gg)){oRG.wxVkey=1
}
var lSG=_v()
_(r,lSG)
if(_oz(z,1,e,s,gg)){lSG.wxVkey=1
var aTG=_n('view')
var xYG=_v()
_(aTG,xYG)
var oZG=function(c2G,f1G,h3G,gg){
var c5G=_v()
_(h3G,c5G)
if(_oz(z,5,c2G,f1G,gg)){c5G.wxVkey=1
var l7G=_mz(z,'view',['class',6,'style',1],[],c2G,f1G,gg)
var bAH=_n('view')
_rz(z,bAH,'class',8,c2G,f1G,gg)
var oDH=_n('view')
_rz(z,oDH,'style',9,c2G,f1G,gg)
var fEH=_v()
_(oDH,fEH)
if(_oz(z,10,c2G,f1G,gg)){fEH.wxVkey=1
}
var cFH=_v()
_(oDH,cFH)
if(_oz(z,11,c2G,f1G,gg)){cFH.wxVkey=1
}
var hGH=_v()
_(oDH,hGH)
if(_oz(z,12,c2G,f1G,gg)){hGH.wxVkey=1
}
var oHH=_v()
_(oDH,oHH)
if(_oz(z,13,c2G,f1G,gg)){oHH.wxVkey=1
}
fEH.wxXCkey=1
cFH.wxXCkey=1
hGH.wxXCkey=1
oHH.wxXCkey=1
_(bAH,oDH)
var oBH=_v()
_(bAH,oBH)
if(_oz(z,14,c2G,f1G,gg)){oBH.wxVkey=1
}
var xCH=_v()
_(bAH,xCH)
if(_oz(z,15,c2G,f1G,gg)){xCH.wxVkey=1
}
oBH.wxXCkey=1
xCH.wxXCkey=1
_(l7G,bAH)
var a8G=_v()
_(l7G,a8G)
if(_oz(z,16,c2G,f1G,gg)){a8G.wxVkey=1
var cIH=_mz(z,'view',['bindtap',17,'data-id',1,'data-index',2,'data-money',3],[],c2G,f1G,gg)
var oJH=_n('view')
_rz(z,oJH,'style',21,c2G,f1G,gg)
var lKH=_v()
_(oJH,lKH)
var aLH=function(eNH,tMH,bOH,gg){
var xQH=_v()
_(bOH,xQH)
if(_oz(z,25,eNH,tMH,gg)){xQH.wxVkey=1
}
var oRH=_v()
_(bOH,oRH)
if(_oz(z,26,eNH,tMH,gg)){oRH.wxVkey=1
}
xQH.wxXCkey=1
oRH.wxXCkey=1
return bOH
}
lKH.wxXCkey=2
_2z(z,22,aLH,c2G,f1G,gg,lKH,'item','index','*this')
var fSH=_v()
_(oJH,fSH)
var cTH=function(oVH,hUH,cWH,gg){
var lYH=_v()
_(cWH,lYH)
if(_oz(z,30,oVH,hUH,gg)){lYH.wxVkey=1
}
var aZH=_v()
_(cWH,aZH)
if(_oz(z,31,oVH,hUH,gg)){aZH.wxVkey=1
}
lYH.wxXCkey=1
aZH.wxXCkey=1
return cWH
}
fSH.wxXCkey=2
_2z(z,27,cTH,c2G,f1G,gg,fSH,'item','index','*this')
_(cIH,oJH)
_(a8G,cIH)
}
var t9G=_v()
_(l7G,t9G)
if(_oz(z,32,c2G,f1G,gg)){t9G.wxVkey=1
var t1H=_mz(z,'navigator',['bindtap',33,'data-index',1,'hoverClass',2,'url',3],[],c2G,f1G,gg)
var e2H=_v()
_(t1H,e2H)
if(_oz(z,37,c2G,f1G,gg)){e2H.wxVkey=1
var b3H=_n('view')
_rz(z,b3H,'style',38,c2G,f1G,gg)
var o4H=_v()
_(b3H,o4H)
var x5H=function(f7H,o6H,c8H,gg){
var o0H=_v()
_(c8H,o0H)
if(_oz(z,42,f7H,o6H,gg)){o0H.wxVkey=1
}
var cAI=_v()
_(c8H,cAI)
if(_oz(z,43,f7H,o6H,gg)){cAI.wxVkey=1
}
o0H.wxXCkey=1
cAI.wxXCkey=1
return c8H
}
o4H.wxXCkey=2
_2z(z,39,x5H,c2G,f1G,gg,o4H,'item','index','*this')
var oBI=_v()
_(b3H,oBI)
var lCI=function(tEI,aDI,eFI,gg){
var oHI=_v()
_(eFI,oHI)
if(_oz(z,47,tEI,aDI,gg)){oHI.wxVkey=1
}
var xII=_v()
_(eFI,xII)
if(_oz(z,48,tEI,aDI,gg)){xII.wxVkey=1
}
oHI.wxXCkey=1
xII.wxXCkey=1
return eFI
}
oBI.wxXCkey=2
_2z(z,44,lCI,c2G,f1G,gg,oBI,'item','index','*this')
_(e2H,b3H)
}
var oJI=_n('view')
_rz(z,oJI,'style',49,c2G,f1G,gg)
var fKI=_v()
_(oJI,fKI)
var cLI=function(oNI,hMI,cOI,gg){
var lQI=_v()
_(cOI,lQI)
if(_oz(z,54,oNI,hMI,gg)){lQI.wxVkey=1
}
lQI.wxXCkey=1
return cOI
}
fKI.wxXCkey=2
_2z(z,52,cLI,c2G,f1G,gg,fKI,'img','img_index','img_list')
var aRI=_v()
_(oJI,aRI)
var tSI=function(bUI,eTI,oVI,gg){
var oXI=_v()
_(oVI,oXI)
if(_oz(z,59,bUI,eTI,gg)){oXI.wxVkey=1
var fYI=_n('view')
_rz(z,fYI,'style',60,bUI,eTI,gg)
var cZI=_v()
_(fYI,cZI)
if(_oz(z,61,bUI,eTI,gg)){cZI.wxVkey=1
}
var h1I=_v()
_(fYI,h1I)
if(_oz(z,62,bUI,eTI,gg)){h1I.wxVkey=1
}
cZI.wxXCkey=1
h1I.wxXCkey=1
_(oXI,fYI)
}
oXI.wxXCkey=1
return oVI
}
aRI.wxXCkey=2
_2z(z,57,tSI,c2G,f1G,gg,aRI,'img','img_index','img_list')
var o2I=_v()
_(oJI,o2I)
var c3I=function(l5I,o4I,a6I,gg){
var e8I=_v()
_(a6I,e8I)
if(_oz(z,67,l5I,o4I,gg)){e8I.wxVkey=1
var b9I=_v()
_(e8I,b9I)
if(_oz(z,68,l5I,o4I,gg)){b9I.wxVkey=1
}
var o0I=_v()
_(e8I,o0I)
if(_oz(z,69,l5I,o4I,gg)){o0I.wxVkey=1
}
var xAJ=_v()
_(e8I,xAJ)
if(_oz(z,70,l5I,o4I,gg)){xAJ.wxVkey=1
}
b9I.wxXCkey=1
o0I.wxXCkey=1
xAJ.wxXCkey=1
}
e8I.wxXCkey=1
return a6I
}
o2I.wxXCkey=2
_2z(z,65,c3I,c2G,f1G,gg,o2I,'img','img_index','img_list')
var oBJ=_v()
_(oJI,oBJ)
var fCJ=function(hEJ,cDJ,oFJ,gg){
var oHJ=_v()
_(oFJ,oHJ)
if(_oz(z,75,hEJ,cDJ,gg)){oHJ.wxVkey=1
var lIJ=_v()
_(oHJ,lIJ)
if(_oz(z,76,hEJ,cDJ,gg)){lIJ.wxVkey=1
}
var aJJ=_v()
_(oHJ,aJJ)
if(_oz(z,77,hEJ,cDJ,gg)){aJJ.wxVkey=1
}
var tKJ=_v()
_(oHJ,tKJ)
if(_oz(z,78,hEJ,cDJ,gg)){tKJ.wxVkey=1
}
var eLJ=_v()
_(oHJ,eLJ)
if(_oz(z,79,hEJ,cDJ,gg)){eLJ.wxVkey=1
}
lIJ.wxXCkey=1
aJJ.wxXCkey=1
tKJ.wxXCkey=1
eLJ.wxXCkey=1
}
oHJ.wxXCkey=1
return oFJ
}
oBJ.wxXCkey=2
_2z(z,73,fCJ,c2G,f1G,gg,oBJ,'img','img_index','img_list')
var bMJ=_v()
_(oJI,bMJ)
var oNJ=function(oPJ,xOJ,fQJ,gg){
var hSJ=_v()
_(fQJ,hSJ)
if(_oz(z,84,oPJ,xOJ,gg)){hSJ.wxVkey=1
}
hSJ.wxXCkey=1
return fQJ
}
bMJ.wxXCkey=2
_2z(z,82,oNJ,c2G,f1G,gg,bMJ,'img','img_index','img_list')
_(t1H,oJI)
e2H.wxXCkey=1
_(t9G,t1H)
}
var e0G=_v()
_(l7G,e0G)
if(_oz(z,85,c2G,f1G,gg)){e0G.wxVkey=1
}
var oTJ=_mz(z,'view',['class',86,'style',1],[],c2G,f1G,gg)
var cUJ=_v()
_(oTJ,cUJ)
if(_oz(z,88,c2G,f1G,gg)){cUJ.wxVkey=1
}
var oVJ=_mz(z,'button',['bindtap',89,'data-id',1,'data-key',2,'hoverClass',3],[],c2G,f1G,gg)
var lWJ=_v()
_(oVJ,lWJ)
if(_oz(z,93,c2G,f1G,gg)){lWJ.wxVkey=1
}
var aXJ=_v()
_(oVJ,aXJ)
if(_oz(z,94,c2G,f1G,gg)){aXJ.wxVkey=1
}
lWJ.wxXCkey=1
aXJ.wxXCkey=1
_(oTJ,oVJ)
cUJ.wxXCkey=1
_(l7G,oTJ)
a8G.wxXCkey=1
t9G.wxXCkey=1
e0G.wxXCkey=1
_(c5G,l7G)
}
var o6G=_v()
_(h3G,o6G)
if(_oz(z,95,c2G,f1G,gg)){o6G.wxVkey=1
var tYJ=_n('view')
_rz(z,tYJ,'class',96,c2G,f1G,gg)
var o4J=_n('view')
_rz(z,o4J,'class',97,c2G,f1G,gg)
var h7J=_n('view')
_rz(z,h7J,'style',98,c2G,f1G,gg)
var o8J=_v()
_(h7J,o8J)
if(_oz(z,99,c2G,f1G,gg)){o8J.wxVkey=1
}
var c9J=_v()
_(h7J,c9J)
if(_oz(z,100,c2G,f1G,gg)){c9J.wxVkey=1
}
o8J.wxXCkey=1
c9J.wxXCkey=1
_(o4J,h7J)
var f5J=_v()
_(o4J,f5J)
if(_oz(z,101,c2G,f1G,gg)){f5J.wxVkey=1
}
var c6J=_v()
_(o4J,c6J)
if(_oz(z,102,c2G,f1G,gg)){c6J.wxVkey=1
}
f5J.wxXCkey=1
c6J.wxXCkey=1
_(tYJ,o4J)
var eZJ=_v()
_(tYJ,eZJ)
if(_oz(z,103,c2G,f1G,gg)){eZJ.wxVkey=1
var o0J=_mz(z,'view',['bindtap',104,'data-id',1,'data-index',2,'data-money',3],[],c2G,f1G,gg)
var lAK=_n('view')
_rz(z,lAK,'style',108,c2G,f1G,gg)
var aBK=_v()
_(lAK,aBK)
var tCK=function(bEK,eDK,oFK,gg){
var oHK=_v()
_(oFK,oHK)
if(_oz(z,112,bEK,eDK,gg)){oHK.wxVkey=1
}
var fIK=_v()
_(oFK,fIK)
if(_oz(z,113,bEK,eDK,gg)){fIK.wxVkey=1
}
oHK.wxXCkey=1
fIK.wxXCkey=1
return oFK
}
aBK.wxXCkey=2
_2z(z,109,tCK,c2G,f1G,gg,aBK,'item','index','*this')
var cJK=_v()
_(lAK,cJK)
var hKK=function(cMK,oLK,oNK,gg){
var aPK=_v()
_(oNK,aPK)
if(_oz(z,117,cMK,oLK,gg)){aPK.wxVkey=1
}
var tQK=_v()
_(oNK,tQK)
if(_oz(z,118,cMK,oLK,gg)){tQK.wxVkey=1
}
aPK.wxXCkey=1
tQK.wxXCkey=1
return oNK
}
cJK.wxXCkey=2
_2z(z,114,hKK,c2G,f1G,gg,cJK,'item','index','*this')
_(o0J,lAK)
_(eZJ,o0J)
}
var b1J=_v()
_(tYJ,b1J)
if(_oz(z,119,c2G,f1G,gg)){b1J.wxVkey=1
var eRK=_mz(z,'navigator',['bindtap',120,'data-index',1,'hoverClass',2,'url',3],[],c2G,f1G,gg)
var bSK=_v()
_(eRK,bSK)
if(_oz(z,124,c2G,f1G,gg)){bSK.wxVkey=1
var oTK=_n('view')
_rz(z,oTK,'style',125,c2G,f1G,gg)
var xUK=_v()
_(oTK,xUK)
var oVK=function(cXK,fWK,hYK,gg){
var c1K=_v()
_(hYK,c1K)
if(_oz(z,129,cXK,fWK,gg)){c1K.wxVkey=1
}
var o2K=_v()
_(hYK,o2K)
if(_oz(z,130,cXK,fWK,gg)){o2K.wxVkey=1
}
c1K.wxXCkey=1
o2K.wxXCkey=1
return hYK
}
xUK.wxXCkey=2
_2z(z,126,oVK,c2G,f1G,gg,xUK,'item','index','*this')
var l3K=_v()
_(oTK,l3K)
var a4K=function(e6K,t5K,b7K,gg){
var x9K=_v()
_(b7K,x9K)
if(_oz(z,134,e6K,t5K,gg)){x9K.wxVkey=1
}
var o0K=_v()
_(b7K,o0K)
if(_oz(z,135,e6K,t5K,gg)){o0K.wxVkey=1
}
x9K.wxXCkey=1
o0K.wxXCkey=1
return b7K
}
l3K.wxXCkey=2
_2z(z,131,a4K,c2G,f1G,gg,l3K,'item','index','*this')
_(bSK,oTK)
}
bSK.wxXCkey=1
_(b1J,eRK)
}
var o2J=_v()
_(tYJ,o2J)
if(_oz(z,136,c2G,f1G,gg)){o2J.wxVkey=1
var fAL=_mz(z,'view',['class',137,'style',1],[],c2G,f1G,gg)
var cBL=_v()
_(fAL,cBL)
if(_oz(z,139,c2G,f1G,gg)){cBL.wxVkey=1
}
var hCL=_v()
_(fAL,hCL)
if(_oz(z,140,c2G,f1G,gg)){hCL.wxVkey=1
}
var oDL=_v()
_(fAL,oDL)
if(_oz(z,141,c2G,f1G,gg)){oDL.wxVkey=1
}
cBL.wxXCkey=1
hCL.wxXCkey=1
oDL.wxXCkey=1
_(o2J,fAL)
}
var x3J=_v()
_(tYJ,x3J)
if(_oz(z,142,c2G,f1G,gg)){x3J.wxVkey=1
}
var cEL=_mz(z,'view',['class',143,'style',1],[],c2G,f1G,gg)
var oFL=_v()
_(cEL,oFL)
if(_oz(z,145,c2G,f1G,gg)){oFL.wxVkey=1
}
var lGL=_mz(z,'button',['bindtap',146,'data-id',1,'data-key',2,'hoverClass',3,'style',4],[],c2G,f1G,gg)
var aHL=_v()
_(lGL,aHL)
if(_oz(z,151,c2G,f1G,gg)){aHL.wxVkey=1
}
var tIL=_v()
_(lGL,tIL)
if(_oz(z,152,c2G,f1G,gg)){tIL.wxVkey=1
}
aHL.wxXCkey=1
tIL.wxXCkey=1
_(cEL,lGL)
oFL.wxXCkey=1
_(tYJ,cEL)
eZJ.wxXCkey=1
b1J.wxXCkey=1
o2J.wxXCkey=1
x3J.wxXCkey=1
_(o6G,tYJ)
}
c5G.wxXCkey=1
o6G.wxXCkey=1
return h3G
}
xYG.wxXCkey=2
_2z(z,3,oZG,e,s,gg,xYG,'item','dataListindex','t_index')
var tUG=_v()
_(aTG,tUG)
if(_oz(z,153,e,s,gg)){tUG.wxVkey=1
}
var eVG=_v()
_(aTG,eVG)
if(_oz(z,154,e,s,gg)){eVG.wxVkey=1
}
var bWG=_v()
_(aTG,bWG)
if(_oz(z,155,e,s,gg)){bWG.wxVkey=1
var eJL=_v()
_(bWG,eJL)
if(_oz(z,156,e,s,gg)){eJL.wxVkey=1
var bKL=_mz(z,'view',['animation',157,'bindtap',1,'class',2,'data-k',3],[],e,s,gg)
var oLL=_v()
_(bKL,oLL)
if(_oz(z,161,e,s,gg)){oLL.wxVkey=1
}
oLL.wxXCkey=1
_(eJL,bKL)
}
eJL.wxXCkey=1
}
var oXG=_v()
_(aTG,oXG)
if(_oz(z,162,e,s,gg)){oXG.wxVkey=1
var xML=_v()
_(oXG,xML)
if(_oz(z,163,e,s,gg)){xML.wxVkey=1
var oNL=_mz(z,'view',['animation',164,'bindtap',1,'class',2,'data-k',3,'style',4],[],e,s,gg)
var fOL=_v()
_(oNL,fOL)
if(_oz(z,169,e,s,gg)){fOL.wxVkey=1
}
fOL.wxXCkey=1
_(xML,oNL)
}
xML.wxXCkey=1
}
var cPL=_n('i-toast')
_rz(z,cPL,'id',170,e,s,gg)
_(aTG,cPL)
var hQL=_mz(z,'i-action-sheet',['showCancel',-1,'actions',171,'bind:cancel',1,'bind:click',2,'visible',3],[],e,s,gg)
_(aTG,hQL)
tUG.wxXCkey=1
eVG.wxXCkey=1
bWG.wxXCkey=1
oXG.wxXCkey=1
_(lSG,aTG)
}
var oRL=_mz(z,'mp-emoji',['catchdelemoji',175,'catchinsertemoji',1,'catchsend',2,'class',3,'source',4],[],e,s,gg)
_(r,oRL)
oRG.wxXCkey=1
lSG.wxXCkey=1
lSG.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/packageA/circle_info/index.wxml'] = [$gwx0_XC_3, './pages/packageA/circle_info/index.wxml'];else __wxAppCode__['pages/packageA/circle_info/index.wxml'] = $gwx0_XC_3( './pages/packageA/circle_info/index.wxml' );
	;__wxRoute = "pages/packageA/circle_info/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/packageA/circle_info/index.js";define("pages/packageA/circle_info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t,a,e){return a in t?Object.defineProperty(t,a,{value:e,enumerable:!0,configurable:!0,writable:!0}):t[a]=e,t}var a=require("../../../utils/util"),e=getApp(),i=require("../../../utils/http"),n=require("../../../dist/base/index").$Toast,o=wx.createInnerAudioContext();Page({data:{uid:0,user_info:{},check_phone:!1,visible:!1,actions_name:"按发帖时间",actions:[{name:"按发帖时间",type:"fatie"},{name:"按最后回帖时间",type:"huifu"}],show:!0,isIpx:e.globalData.isIpx,title:"",getInfo:[],tory_list:[],huifu:!1,animationData:{},current:"tab1",isPopping:!1,animPlus:{},animCollect:{},animTranspond:{},animInput:{},animBack:{},page:1,top_list:[],load:!1,version:0,purchase_paper_mod:!1,top_list_style:{height:60,bottom:10},admin:0,showBtrue:!1,isVideo:[],isOk:!1,lineHeight:24,active:"1",dataListindex:"",dataListpage:"",jid:""},indexs:function(t){var a=t.currentTarget.dataset.index+"";this.setData({dataListindex:a,dataListpage:""!=a?Math.ceil((a-0+1)/15):""})},onLoad:function(t){var a,n=wx.getStorageSync("openId");wx.showLoading({title:"加载中"}),"undefined"!=t.jid&&""!=t.jid&&null!=t.jid&&this.setData({jid:t.jid}),e.globalData.openid=n,this.setData({height:e.globalData.height,design:e.globalData.design,id:t.id,page:1}),this.get_tory_info(),this.get_user_info(),this.get_placement_top(),0!=this.data.show&&(this.setData({page:1,tory_list:[]}),(a=e.getCache("order_actions_o"))?this.setData({actions_name:a.name}):((a=new Object).type="fatie",a.name="按发帖时间",e.setCache("order_actions_o",a)));t=e.api_root+"User/get_authority";i.POST(t,{params:{much_id:"2",openid:e.globalData.openid,token:e.globalData.token},success:function(t){e.globalData.copyright=t.data}});var o=this.selectComponent(".mp-emoji");this.emojiNames=o.getEmojiNames(),this.parseEmoji=o.parseEmoji},purchase_paper:function(t){var a=t.currentTarget.dataset.type,e=t.currentTarget.dataset.id;if(1!=this.data.this_da_qq&&1!=this.data.this_xiao_qq){var i=t.currentTarget.dataset.money,n=t.currentTarget.dataset.index;this.setData({money:i,money_id:e,purchase_paper_mod:!0,money_index:n})}else wx.navigateTo({url:"/pages/packageA/article/index?id="+e+"&type="+a})},get_user_info:function(){var t=e.api_root+"User/get_user_info",a=this,n=(e.getCache("userinfo"),new Object);n.token=e.globalData.token,n.openid=e.globalData.openid,i.POST(t,{params:n,success:function(t){"success"==t.data.status&&a.setData({user_info:t.data.info})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},handleCancel:function(t){t.currentTarget.dataset.user_id,this.data.actions1,this.data.info,this.setData({visible:!0})},handleCancel1:function(){this.setData({visible:!1})},handleClickItem1:function(t){var a=t.detail.index,i=this.data.actions[a];this.setData({visible:!1,order_time:i.type,actions_name:i.name});var n=new Object;n.type=i.type,n.name=i.name,e.setCache("order_actions_o",n);e.getCache("order_actions_o");this.add_trailing_list()},get_login_get:function(){var t=this;wx.login({success:function(a){var n=a.code;wx.getUserInfo({success:function(a){var o=a.userInfo,s=a.iv,d=a.encryptedData,r={code:n,avatarUrl:a.userInfo.avatarUrl,nickName:a.userInfo.nickName,gender:a.userInfo.gender,province:a.userInfo.province,city:a.userInfo.city};wx.request({url:e.globalData.url+"tp-base/api/login",method:"post",data:r,header:{"content-type":"application/json"},success:function(a){wx.setStorageSync("openId",a.data.openid),t.setData({openid:a.data.openid}),e.updateUserInfo(a,s,d);var n=new Object;n.wx_openid=a.data.openid,n.userInfo=o,n.uniacid=e.siteInfo.uniacid,n.iv=s,n.encryptedData=d,n.skey=a.data.session_key,i.POST(e.api_root+"Login/do_login",{params:n,success:function(i){e.globalData.token=i.data.token,e.globalData.openid=a.data.openid;i=e.getCache("userinfo");t.setData({isPopping:!1,copyright:e.globalData.copyright,uid:i.uid}),t.check_login(),t.takeback(),t.get_tory_info(),t.get_diy(),t.get_user_info(),t.get_qq_info(),t.add_trailing_list()}})}})}})}})},onShow:function(){var t=this;wx.getSetting({success:function(a){a.authSetting["scope.userInfo"]?(t.setData({showBtrue:!1}),t.get_login_get()):t.setData({showBtrue:!0})}})},zaiyici:function(){this.onShow()},get_qq_info:function(){var t=e.api_root+"User/get_qq_info",a=this,n=(e.getCache("userinfo"),new Object);n.token=e.globalData.token,n.openid=e.globalData.openid,n.much_id=e.siteInfo.uniacid,n.id=this.data.id,i.POST(t,{params:n,success:function(t){"success"==t.data.status&&a.setData({this_da_qq:t.data.info.this_da_qq,this_xiao_qq:t.data.info.this_xiao_qq})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},nav_add:function(t){this.setData({copyright:e.globalData.copyright});var a=t.currentTarget.dataset.k,i=this.data.diy;if(1!=this.data.copyright.force_phone_arbor||this.data.user_info.user_phone||0!=this.data.version){if("tuwen"==a&&wx.navigateTo({url:"/pages/packageA/add/index?type=0&fa_class="+this.data.getInfo.id+"&name="+this.data.getInfo.realm_name+"&sid="+this.data.getInfo.sid+"&jid="+this.data.jid}),"tuya"==a)if(1==i.user_vip.graffiti_member){if(1!=i.vip)return void n({content:"VIP专属"});wx.navigateTo({url:"/pages/packageA/canvas/index?type=0&fa_class="+this.data.getInfo.id+"&name="+this.data.getInfo.realm_name+"&sid="+this.data.getInfo.sid+"&jid="+this.data.jid})}else wx.navigateTo({url:"/pages/packageA/canvas/index?type=0&fa_class="+this.data.getInfo.id+"&name="+this.data.getInfo.realm_name+"&sid="+this.data.getInfo.sid+"&jid="+this.data.jid});if("yuyin"==a)if(1==i.user_vip.voice_member){if(1!=i.vip)return void n({content:"VIP专属"});wx.navigateTo({url:"/pages/packageA/add/index?type=1&fa_class="+this.data.getInfo.id+"&name="+this.data.getInfo.realm_name+"&jid="+this.data.jid})}else wx.navigateTo({url:"/pages/packageA/add/index?type=1&fa_class="+this.data.getInfo.id+"&name="+this.data.getInfo.realm_name+"&jid="+this.data.jid});if("shipin"==a)if(1==i.user_vip.video_member){if(1!=i.vip)return void n({content:"VIP专属"});wx.navigateTo({url:"/pages/packageA/add/index?type=2&fa_class="+this.data.getInfo.id+"&name="+this.data.getInfo.realm_name+"&sid="+this.data.getInfo.sid+"&jid="+this.data.jid})}else wx.navigateTo({url:"/pages/packageA/add/index?type=2&fa_class="+this.data.getInfo.id+"&name="+this.data.getInfo.realm_name+"&sid="+this.data.getInfo.sid+"&jid="+this.data.jid})}else this.setData({check_phone:!0})},get_diy:function(){var t=e.api_root+"User/get_diy",a=this,n=e.getCache("userinfo"),o=new Object;o.uid=n.uid,o.token=e.globalData.token,o.openid=e.globalData.openid,o.much_id=e.siteInfo.uniacid,o.version=e.version,i.POST(t,{params:o,success:function(t){a.setData({version:t.data.version,diy:t.data,add:t.data.pattern_data.release.list,admin:t.data.admin})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},get_placement_top:function(){var t=this,a=(e.getCache("userinfo"),new Object);a.token=e.globalData.token,a.openid=e.globalData.openid,a.much_id=e.siteInfo.uniacid,a.tory_id=this.data.id;var n=e.api_root+"User/get_placement_top";i.POST(n,{params:a,success:function(a){"success"==a.data.status&&t.setData({top_list:a.data.info,top_list_style:a.data.style})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},add_trailing_list:function(){wx.showLoading({title:"加载中"});var t=this,a=e.getCache("userinfo"),o=new Object;t.data.getInfo,o.token=e.globalData.token,o.openid=e.globalData.openid,o.uid=a.uid,o.much_id=e.siteInfo.uniacid,o.tory_id=this.data.id,o.index_page=this.data.page,o.version=e.version;var s=e.getCache("order_actions_o");o.order_time=s?s.type:this.data.order_time;var d=e.api_root+"User/get_index_list",r=t.data.tory_list;r=[];var c=[];t.data.dataListpage&&(o.index_page=t.data.dataListpage),i.POST(d,{params:o,success:function(a){if("success"==a.data.status){0==a.data.info.length&&t.setData({load:!0});for(var e=0;e<a.data.info.length;e++){r.push(a.data.info[e]),a.data.info[e].study_content=t.parseEmoji(a.data.info[e].study_content);for(var i=0;i<a.data.info[e].study_content.length;i++)a.data.info[e].study_content[i].content=a.data.info[e].study_content[i].content.replace(/\u0020/g,"&nbsp;");c.push(!1)}var o,s;if(""!=t.data.dataListpage){for(var d=t.data.tory_list,u=0;u<r.length;u++)if(t.data.tory_list[t.data.dataListindex].id===r[u].id){d[t.data.dataListindex].study_heat=r[u].study_heat,d[t.data.dataListindex].info_zan_count_this=r[u].info_zan_count_this,d[t.data.dataListindex].study_repount=r[u].study_repount;break}o=d,s=t.data.isVideo}else t.data.page>1?(o=t.data.tory_list.concat(r),s=t.data.isVideo.concat(c)):(o=r,s=c);t.setData({tory_list:o,isOk:!0,version:a.data.version,isVideo:s,dataListpage:""}),wx.hideLoading()}else n({content:a.data.msg})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},get_tory_info:function(){var t=this,n=e.getCache("userinfo"),o=new Object;o.token=e.globalData.token,o.openid=e.globalData.openid,o.id=this.data.id,o.uid=n.uid,o.much_id=e.siteInfo.uniacid;var s=e.api_root+"User/get_tory_info";i.POST(s,{params:o,success:function(e){var i="";""!=e.data.info&&(i=a.replaceSpecialChar(e.data.info.realm_name),e.data.info.realm_name=i),"success"==e.data.status&&t.setData({getInfo:e.data.info,title:e.data.info.realm_name}),t.setData({sid:t.data.id})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},plus:function(){var t=this;0==t.data.isPopping?(t.popp(),t.setData({isPopping:!0})):1==t.data.isPopping&&(t.takeback(),t.setData({isPopping:!1}))},popp:function(){var t=wx.createAnimation({duration:500,timingFunction:"ease-out"}),a=wx.createAnimation({duration:500,timingFunction:"ease-out"}),e=wx.createAnimation({duration:500,timingFunction:"ease-out"}),i=wx.createAnimation({duration:500,timingFunction:"ease-out"}),n=wx.createAnimation({duration:500,timingFunction:"ease-out"}),o=wx.createAnimation({duration:500,timingFunction:"ease-out"});t.rotateZ(225).step(),a.translate(90,-105).rotateZ(360).opacity(1).height("60px").width("60px").step(),e.translate(-10,-105).rotateZ(360).opacity(1).height("60px").width("60px").step(),i.translate(-110,-105).rotateZ(360).opacity(1).height("60px").width("60px").step(),0==this.data.version&&o.translate(180,-105).rotateZ(360).opacity(1).height("65px").width("65px").step(),n.backgroundColor("#F7F9FA").height(190).step(),this.setData({animPlus:t.export(),animCollect:a.export(),animTranspond:e.export(),animInput:i.export(),animationM:o.export(),animBack:n.export()})},takeback:function(){var t=wx.createAnimation({duration:500,timingFunction:"ease-out"}),a=wx.createAnimation({duration:500,timingFunction:"ease-out"}),e=wx.createAnimation({duration:500,timingFunction:"ease-out"}),i=wx.createAnimation({duration:500,timingFunction:"ease-out"}),n=wx.createAnimation({duration:500,timingFunction:"ease-out"}),o=wx.createAnimation({duration:500,timingFunction:"ease-out"});t.rotateZ(0).step(),a.translate(0,0).rotateZ(0).opacity(0).height("0rpx").width("0rpx").step(),e.translate(0,0).rotateZ(0).opacity(0).height("0rpx").width("0rpx").step(),i.translate(0,0).rotateZ(0).opacity(0).height("0rpx").width("0rpx").step(),o.translate(0,0).rotateZ(0).opacity(0).height("0rpx").width("0rpx").step(),n.backgroundColor("transparent").height(45).step(),this.setData({animPlus:t.export(),animCollect:a.export(),animTranspond:e.export(),animInput:i.export(),animationM:o.export(),animBack:n.export()})},play:function(t){for(var a=this,e=this.data.tory_list,i=0;i<e.length;i++)e[i].is_voice=!1;this.setData({tory_list:e});var n=t.currentTarget.dataset.key;o.src=t.currentTarget.dataset.vo,o.play(),e[n].is_voice=!0,this.setData({tory_list:e,tory_list_index:n}),o.onEnded((function(t){e[n].is_voice=!1,a.setData({tory_list:e})}))},add_zan:function(a){var o=a.currentTarget.dataset.id,s=a.currentTarget.dataset.key,d=e.getCache("userinfo"),r=this,c=new Object;c.token=e.globalData.token,c.openid=e.globalData.openid,c.id=o,c.uid=d.uid,c.much_id=e.siteInfo.uniacid,c.jid=r.data.jid,c.zan_type=1==this.data.tory_list[s].is_info_zan?1:0;var u,p,l=r.data.tory_list,h="tory_list["+s+"].is_info_zan",_="tory_list["+s+"].info_zan_count_this";wx.vibrateShort(),0==l[s].is_info_zan?this.setData((t(u={},h,!0),t(u,_,l[s].info_zan_count_this+1),u)):this.setData((t(p={},h,!1),t(p,_,l[s].info_zan_count_this-1),p)),r.rotate3d(s),c.applaud_type=0;var g=e.api_root+"User/add_user_zan";i.POST(g,{params:c,success:function(t){var a=r.data.tory_list;"success"==t.data.status?(a[s].info_zan_count=t.data.info_zan_count,r.setData({tory_list:a})):n({content:t.data.msg}),t.data.num&&wx.showToast({title:"点赞成功，获得"+t.data.num+"积分",icon:"none",duration:2e3})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},stop:function(t){o.stop();var a=t.currentTarget.dataset.key,e=this.data.tory_list;e[a].is_voice=!1,this.setData({tory_list:e})},previewImage:function(t){var a=t.target.dataset.src,e=t.target.dataset.id;wx.previewImage({current:a,urls:this.data.tory_list[e].image_part})},onPullDownRefresh:function(){setTimeout((function(){wx.hideNavigationBarLoading(),wx.stopPullDownRefresh()}),1500),this.setData({page:1,tory_list:[]}),this.add_trailing_list()},onReachBottom:function(){n({duration:0,content:"加载中",type:"loading",mask:!1}),this.setData({page:this.data.page+1}),this.add_trailing_list(),n.hide()},rotate3d_top:function(t){var a=this,e=a.data.top_list,i=wx.createAnimation({duration:300,timingFunction:"ease"});(a.animation_zan=i).rotate3d(0,1,0,180).step(),e[t].animationData_zan=i.export(),a.setData({top_list:e}),setTimeout((function(){var e=a.data.top_list;i.rotate3d(0,1,0,0).step(),e[t].animationData_zan=i.export(),a.setData({top_list:e})}),100)},rotate3d:function(t){var a=this,e=a.data.tory_list,i=wx.createAnimation({duration:300,timingFunction:"ease"});(a.animation_zan=i).rotate3d(0,1,0,180).step(),e[t].animationData_zan=i.export(),a.setData({tory_list:e}),setTimeout((function(){var e=a.data.tory_list;i.rotate3d(0,1,0,0).step(),e[t].animationData_zan=i.export(),a.setData({tory_list:e})}),100)},check_login:function(){var t="";wx.checkSession({success:function(){},fail:function(){wx.login({success:function(a){if(a.code){var o=e.api_root+"Login/index",s=new Object;s.code=a.code,s.much_id=e.siteInfo.uniacid,i.POST(o,{params:s,success:function(a){if(0==a.data.code){if(a.data.info.errcode)return n({content:"获取用户信息失败"}),!1;a.data.info.openid,t=a.data.info.session_key;var i=e.getCache("userinfo");i.sessionKey=t,e.setCache("userinfo",i)}}})}else n({content:"获取用户信息失败"})}})}})},onShareAppMessage:function(t){if("button"===t.from){var a=e.api_root+"User/share",n=new Object,o=wx.getStorageSync("openId");n.paper_id=t.target.dataset.id,n.much_id=e.siteInfo.uniacid,n.openid=o,n.jid=this.data.jid,n.token=e.globalData.token,i.POST(a,{params:n,success:function(t){t.data.num&&wx.showToast({title:"转发成功，获得"+t.data.num+"积分",icon:"none",duration:3e3})}})}return{title:this.data.getInfo.realm_name+"聊赛室",path:"/pages/packageA/article/index?id="+t.target.dataset.id+"&type="+t.target.dataset.type+"&jid="+this.data.jid,success:function(t){}}},bindImage:function(t){for(var a=t.currentTarget.dataset.index,e=this.data.isVideo,i=0;i<e.length;i++)i===a?e[a]=!0:e[i]=!1;this.setData({isVideo:e})},dj:function(t){this.data.tory_list[t.currentTarget.dataset.index].study_heat=Number(this.data.tory_list[t.currentTarget.dataset.index].study_heat)+1,this.setData({tory_list:this.data.tory_list});var a=e.api_root+"User/get_article_info",n=e.getCache("userinfo"),o=new Object;o.token=e.globalData.token,o.openid=e.globalData.openid,o.id=this.data.tory_list[t.currentTarget.dataset.index].id,o.uid=n.uid,o.much_id=e.siteInfo.uniacid,o.version=e.version,i.POST(a,{params:o,success:function(t){}})}});
},{isPage:true,isComponent:true,currentFile:'pages/packageA/circle_info/index.js'});require("pages/packageA/circle_info/index.js");$gwx0_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_4 || [];
function gz$gwx0_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showBtrue']])
Z([[2,'==='],[[7],[3,'showBtrue']],[1,false]])
Z([3,'dataListindex'])
Z([[7],[3,'tory_list']])
Z([3,'t_index'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'study_type']],[1,0]])
Z([3,'weui-cells weui-cells_after-title'])
Z([3,'margin-bottom:10rpx;'])
Z([3,'weui-cell'])
Z([3,'font-size:15px;'])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'gender']],[1,1]],[[2,'=='],[[6],[[7],[3,'item']],[3,'gender']],[1,0]]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'gender']],[1,2]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'check_qq']],[1,'da']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'check_qq']],[1,'xiao']])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'red']],[1,1]],[[2,'=='],[[7],[3,'version']],[1,0]]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'is_buy']],[1,1]],[[2,'=='],[[7],[3,'version']],[1,0]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'is_buy']],[1,1]],[[2,'=='],[[7],[3,'version']],[1,0]]],[[2,'=='],[[6],[[7],[3,'item']],[3,'purchase']],[1,0]]],[[2,'!='],[[6],[[7],[3,'item']],[3,'user_id']],[[7],[3,'uid']]]],[[2,'!='],[[7],[3,'this_da_qq']],[1,1]]],[[2,'!='],[[7],[3,'this_xiao_qq']],[1,1]]],[[2,'=='],[[7],[3,'admin']],[1,0]]])
Z([3,'purchase_paper'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[7],[3,'dataListindex']])
Z([[6],[[7],[3,'item']],[3,'buy_price']])
Z([3,'display:flex;flex-wrap:wrap;'])
Z([[6],[[7],[3,'item']],[3,'study_title']])
Z([3,'*this'])
Z([a,[3,'height:'],[[7],[3,'lineHeight']],[3,'px']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,2]])
Z([[6],[[7],[3,'item']],[3,'study_content']])
Z(z[23])
Z([a,z[24][1],z[24][2],z[24][3]])
Z(z[25])
Z(z[26])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'!='],[[6],[[7],[3,'item']],[3,'is_buy']],[1,1]],[[2,'=='],[[6],[[7],[3,'item']],[3,'purchase']],[1,1]]],[[2,'=='],[[6],[[7],[3,'item']],[3,'user_id']],[[7],[3,'uid']]]],[[2,'=='],[[7],[3,'this_da_qq']],[1,1]]],[[2,'=='],[[7],[3,'this_xiao_qq']],[1,1]]],[[2,'=='],[[7],[3,'admin']],[1,1]]])
Z([3,'indexs'])
Z(z[19])
Z([3,'none'])
Z([a,[3,'/pages/packageA/article/index?id\x3d'],z[18],[3,'\x26type\x3d0\x26jid\x3d'],[[7],[3,'jid']]])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'study_content']],[1,'']])
Z(z[21])
Z(z[22])
Z(z[23])
Z([a,z[24][1],z[24][2],z[24][3]])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[23])
Z([a,z[24][1],z[24][2],z[24][3]])
Z(z[25])
Z(z[26])
Z([3,'overflow:hidden'])
Z([3,'img_index'])
Z([3,'img'])
Z([[6],[[7],[3,'item']],[3,'image_part']])
Z([3,'img_list'])
Z([[2,'&&'],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'image_part']],[3,'length']],[1,1]],[[2,'!='],[[7],[3,'img']],[1,'']]])
Z(z[50])
Z(z[51])
Z(z[52])
Z(z[53])
Z([[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'image_part']],[3,'length']],[1,2]])
Z([3,'width:47%;float:left;text-align:center;padding-left:8px;'])
Z([[2,'=='],[[7],[3,'img_index']],[1,0]])
Z([[2,'=='],[[7],[3,'img_index']],[1,1]])
Z(z[50])
Z(z[51])
Z(z[52])
Z(z[53])
Z([[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'image_part']],[3,'length']],[1,3]])
Z(z[61])
Z(z[62])
Z([[2,'=='],[[7],[3,'img_index']],[1,2]])
Z(z[50])
Z(z[51])
Z(z[52])
Z(z[53])
Z([[2,'&&'],[[2,'>='],[[6],[[6],[[7],[3,'item']],[3,'image_part']],[3,'length']],[1,4]],[[2,'<'],[[6],[[6],[[7],[3,'item']],[3,'image_part']],[3,'length']],[1,9]]])
Z(z[61])
Z(z[62])
Z(z[70])
Z([[2,'=='],[[7],[3,'img_index']],[1,3]])
Z(z[50])
Z(z[51])
Z(z[52])
Z(z[53])
Z([[2,'>='],[[6],[[6],[[7],[3,'item']],[3,'image_part']],[3,'length']],[1,9]])
Z([[2,'!='],[[6],[[7],[3,'item']],[3,'address_name']],[1,null]])
Z([3,'weui-flex'])
Z([3,'padding-bottom:10px;padding-top:10px;'])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'topping_time']],[1,0]],[[2,'=='],[[7],[3,'actions_name']],[1,'按发帖时间']]])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'is_buy']],[1,1]],[1,''],[1,'add_zan']])
Z(z[18])
Z(z[19])
Z(z[35])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'is_info_zan']],[1,false]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'is_info_zan']],[1,true]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'study_type']],[1,2]])
Z(z[6])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[14])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z([a,z[24][1],z[24][2],z[24][3]])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[23])
Z([a,z[24][1],z[24][2],z[24][3]])
Z(z[25])
Z(z[26])
Z(z[32])
Z(z[33])
Z(z[19])
Z(z[35])
Z([a,z[36][1],z[18],[3,'\x26type\x3d2\x26jid\x3d'],z[36][4]])
Z(z[37])
Z(z[21])
Z(z[22])
Z(z[23])
Z([a,z[24][1],z[24][2],z[24][3]])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[23])
Z([a,z[24][1],z[24][2],z[24][3]])
Z(z[25])
Z(z[26])
Z(z[32])
Z(z[8])
Z([3,'overflow:hidden;width:91%;margin:0 auto;padding:0!important;'])
Z([[2,'!'],[[6],[[7],[3,'isVideo']],[[7],[3,'dataListindex']]]])
Z(z[139])
Z([[6],[[7],[3,'isVideo']],[[7],[3,'dataListindex']]])
Z(z[85])
Z(z[86])
Z(z[87])
Z(z[88])
Z(z[89])
Z(z[18])
Z(z[19])
Z(z[35])
Z([3,'padding-top:2px;'])
Z(z[93])
Z(z[94])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'tory_list']],[3,'length']],[1,0]],[[2,'=='],[[6],[[7],[3,'getInfo']],[3,'attention']],[1,0]]],[[2,'=='],[[6],[[7],[3,'top_list']],[3,'length']],[1,0]]],[[7],[3,'isOk']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'tory_list']],[3,'length']],[1,0]],[[2,'=='],[[6],[[7],[3,'getInfo']],[3,'attention']],[1,1]]],[[2,'=='],[[6],[[7],[3,'getInfo']],[3,'is_trailing']],[1,false]]],[[2,'=='],[[7],[3,'admin']],[1,0]]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'getInfo']],[3,'attention']],[1,1]],[[2,'=='],[[6],[[7],[3,'getInfo']],[3,'is_trailing']],[1,true]]])
Z([[2,'=='],[[7],[3,'version']],[1,0]])
Z([[7],[3,'animationM']])
Z([3,'nav_add'])
Z([3,'img-style'])
Z([3,'shipin'])
Z([[2,'&&'],[[2,'=='],[[6],[[6],[[7],[3,'diy']],[3,'user_vip']],[3,'video_member']],[1,1]],[[2,'=='],[[7],[3,'version']],[1,0]]])
Z([[2,'=='],[[6],[[7],[3,'getInfo']],[3,'attention']],[1,0]])
Z(z[156])
Z(z[157])
Z(z[158])
Z(z[159])
Z(z[160])
Z([3,'transform:translate(100px,-105px) rotateZ(360deg) !important;'])
Z(z[161])
Z([3,'toast'])
Z([[7],[3,'actions']])
Z([3,'handleCancel1'])
Z([3,'handleClickItem1'])
Z([[7],[3,'visible']])
Z([3,'deleteEmoji'])
Z([3,'insertEmoji'])
Z([3,'submit'])
Z([3,'mp-emoji'])
Z([[7],[3,'emojiSource']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_4=true;
var x=['./pages/packageA/clubActivecircle_info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_4_1()
var oTL=_v()
_(r,oTL)
if(_oz(z,0,e,s,gg)){oTL.wxVkey=1
}
var lUL=_v()
_(r,lUL)
if(_oz(z,1,e,s,gg)){lUL.wxVkey=1
var aVL=_n('view')
var x1L=_v()
_(aVL,x1L)
var o2L=function(c4L,f3L,h5L,gg){
var c7L=_v()
_(h5L,c7L)
if(_oz(z,5,c4L,f3L,gg)){c7L.wxVkey=1
var l9L=_mz(z,'view',['class',6,'style',1],[],c4L,f3L,gg)
var bCM=_n('view')
_rz(z,bCM,'class',8,c4L,f3L,gg)
var oFM=_n('view')
_rz(z,oFM,'style',9,c4L,f3L,gg)
var fGM=_v()
_(oFM,fGM)
if(_oz(z,10,c4L,f3L,gg)){fGM.wxVkey=1
}
var cHM=_v()
_(oFM,cHM)
if(_oz(z,11,c4L,f3L,gg)){cHM.wxVkey=1
}
var hIM=_v()
_(oFM,hIM)
if(_oz(z,12,c4L,f3L,gg)){hIM.wxVkey=1
}
var oJM=_v()
_(oFM,oJM)
if(_oz(z,13,c4L,f3L,gg)){oJM.wxVkey=1
}
fGM.wxXCkey=1
cHM.wxXCkey=1
hIM.wxXCkey=1
oJM.wxXCkey=1
_(bCM,oFM)
var oDM=_v()
_(bCM,oDM)
if(_oz(z,14,c4L,f3L,gg)){oDM.wxVkey=1
}
var xEM=_v()
_(bCM,xEM)
if(_oz(z,15,c4L,f3L,gg)){xEM.wxVkey=1
}
oDM.wxXCkey=1
xEM.wxXCkey=1
_(l9L,bCM)
var a0L=_v()
_(l9L,a0L)
if(_oz(z,16,c4L,f3L,gg)){a0L.wxVkey=1
var cKM=_mz(z,'view',['bindtap',17,'data-id',1,'data-index',2,'data-money',3],[],c4L,f3L,gg)
var oLM=_n('view')
_rz(z,oLM,'style',21,c4L,f3L,gg)
var lMM=_v()
_(oLM,lMM)
var aNM=function(ePM,tOM,bQM,gg){
var xSM=_v()
_(bQM,xSM)
if(_oz(z,25,ePM,tOM,gg)){xSM.wxVkey=1
}
var oTM=_v()
_(bQM,oTM)
if(_oz(z,26,ePM,tOM,gg)){oTM.wxVkey=1
}
xSM.wxXCkey=1
oTM.wxXCkey=1
return bQM
}
lMM.wxXCkey=2
_2z(z,22,aNM,c4L,f3L,gg,lMM,'item','index','*this')
var fUM=_v()
_(oLM,fUM)
var cVM=function(oXM,hWM,cYM,gg){
var l1M=_v()
_(cYM,l1M)
if(_oz(z,30,oXM,hWM,gg)){l1M.wxVkey=1
}
var a2M=_v()
_(cYM,a2M)
if(_oz(z,31,oXM,hWM,gg)){a2M.wxVkey=1
}
l1M.wxXCkey=1
a2M.wxXCkey=1
return cYM
}
fUM.wxXCkey=2
_2z(z,27,cVM,c4L,f3L,gg,fUM,'item','index','*this')
_(cKM,oLM)
_(a0L,cKM)
}
var tAM=_v()
_(l9L,tAM)
if(_oz(z,32,c4L,f3L,gg)){tAM.wxVkey=1
var t3M=_mz(z,'navigator',['bindtap',33,'data-index',1,'hoverClass',2,'url',3],[],c4L,f3L,gg)
var e4M=_v()
_(t3M,e4M)
if(_oz(z,37,c4L,f3L,gg)){e4M.wxVkey=1
var b5M=_n('view')
_rz(z,b5M,'style',38,c4L,f3L,gg)
var o6M=_v()
_(b5M,o6M)
var x7M=function(f9M,o8M,c0M,gg){
var oBN=_v()
_(c0M,oBN)
if(_oz(z,42,f9M,o8M,gg)){oBN.wxVkey=1
}
var cCN=_v()
_(c0M,cCN)
if(_oz(z,43,f9M,o8M,gg)){cCN.wxVkey=1
}
oBN.wxXCkey=1
cCN.wxXCkey=1
return c0M
}
o6M.wxXCkey=2
_2z(z,39,x7M,c4L,f3L,gg,o6M,'item','index','*this')
var oDN=_v()
_(b5M,oDN)
var lEN=function(tGN,aFN,eHN,gg){
var oJN=_v()
_(eHN,oJN)
if(_oz(z,47,tGN,aFN,gg)){oJN.wxVkey=1
}
var xKN=_v()
_(eHN,xKN)
if(_oz(z,48,tGN,aFN,gg)){xKN.wxVkey=1
}
oJN.wxXCkey=1
xKN.wxXCkey=1
return eHN
}
oDN.wxXCkey=2
_2z(z,44,lEN,c4L,f3L,gg,oDN,'item','index','*this')
_(e4M,b5M)
}
var oLN=_n('view')
_rz(z,oLN,'style',49,c4L,f3L,gg)
var fMN=_v()
_(oLN,fMN)
var cNN=function(oPN,hON,cQN,gg){
var lSN=_v()
_(cQN,lSN)
if(_oz(z,54,oPN,hON,gg)){lSN.wxVkey=1
}
lSN.wxXCkey=1
return cQN
}
fMN.wxXCkey=2
_2z(z,52,cNN,c4L,f3L,gg,fMN,'img','img_index','img_list')
var aTN=_v()
_(oLN,aTN)
var tUN=function(bWN,eVN,oXN,gg){
var oZN=_v()
_(oXN,oZN)
if(_oz(z,59,bWN,eVN,gg)){oZN.wxVkey=1
var f1N=_n('view')
_rz(z,f1N,'style',60,bWN,eVN,gg)
var c2N=_v()
_(f1N,c2N)
if(_oz(z,61,bWN,eVN,gg)){c2N.wxVkey=1
}
var h3N=_v()
_(f1N,h3N)
if(_oz(z,62,bWN,eVN,gg)){h3N.wxVkey=1
}
c2N.wxXCkey=1
h3N.wxXCkey=1
_(oZN,f1N)
}
oZN.wxXCkey=1
return oXN
}
aTN.wxXCkey=2
_2z(z,57,tUN,c4L,f3L,gg,aTN,'img','img_index','img_list')
var o4N=_v()
_(oLN,o4N)
var c5N=function(l7N,o6N,a8N,gg){
var e0N=_v()
_(a8N,e0N)
if(_oz(z,67,l7N,o6N,gg)){e0N.wxVkey=1
var bAO=_v()
_(e0N,bAO)
if(_oz(z,68,l7N,o6N,gg)){bAO.wxVkey=1
}
var oBO=_v()
_(e0N,oBO)
if(_oz(z,69,l7N,o6N,gg)){oBO.wxVkey=1
}
var xCO=_v()
_(e0N,xCO)
if(_oz(z,70,l7N,o6N,gg)){xCO.wxVkey=1
}
bAO.wxXCkey=1
oBO.wxXCkey=1
xCO.wxXCkey=1
}
e0N.wxXCkey=1
return a8N
}
o4N.wxXCkey=2
_2z(z,65,c5N,c4L,f3L,gg,o4N,'img','img_index','img_list')
var oDO=_v()
_(oLN,oDO)
var fEO=function(hGO,cFO,oHO,gg){
var oJO=_v()
_(oHO,oJO)
if(_oz(z,75,hGO,cFO,gg)){oJO.wxVkey=1
var lKO=_v()
_(oJO,lKO)
if(_oz(z,76,hGO,cFO,gg)){lKO.wxVkey=1
}
var aLO=_v()
_(oJO,aLO)
if(_oz(z,77,hGO,cFO,gg)){aLO.wxVkey=1
}
var tMO=_v()
_(oJO,tMO)
if(_oz(z,78,hGO,cFO,gg)){tMO.wxVkey=1
}
var eNO=_v()
_(oJO,eNO)
if(_oz(z,79,hGO,cFO,gg)){eNO.wxVkey=1
}
lKO.wxXCkey=1
aLO.wxXCkey=1
tMO.wxXCkey=1
eNO.wxXCkey=1
}
oJO.wxXCkey=1
return oHO
}
oDO.wxXCkey=2
_2z(z,73,fEO,c4L,f3L,gg,oDO,'img','img_index','img_list')
var bOO=_v()
_(oLN,bOO)
var oPO=function(oRO,xQO,fSO,gg){
var hUO=_v()
_(fSO,hUO)
if(_oz(z,84,oRO,xQO,gg)){hUO.wxVkey=1
}
hUO.wxXCkey=1
return fSO
}
bOO.wxXCkey=2
_2z(z,82,oPO,c4L,f3L,gg,bOO,'img','img_index','img_list')
_(t3M,oLN)
e4M.wxXCkey=1
_(tAM,t3M)
}
var eBM=_v()
_(l9L,eBM)
if(_oz(z,85,c4L,f3L,gg)){eBM.wxVkey=1
}
var oVO=_mz(z,'view',['class',86,'style',1],[],c4L,f3L,gg)
var cWO=_v()
_(oVO,cWO)
if(_oz(z,88,c4L,f3L,gg)){cWO.wxVkey=1
}
var oXO=_mz(z,'button',['bindtap',89,'data-id',1,'data-key',2,'hoverClass',3],[],c4L,f3L,gg)
var lYO=_v()
_(oXO,lYO)
if(_oz(z,93,c4L,f3L,gg)){lYO.wxVkey=1
}
var aZO=_v()
_(oXO,aZO)
if(_oz(z,94,c4L,f3L,gg)){aZO.wxVkey=1
}
lYO.wxXCkey=1
aZO.wxXCkey=1
_(oVO,oXO)
cWO.wxXCkey=1
_(l9L,oVO)
a0L.wxXCkey=1
tAM.wxXCkey=1
eBM.wxXCkey=1
_(c7L,l9L)
}
var o8L=_v()
_(h5L,o8L)
if(_oz(z,95,c4L,f3L,gg)){o8L.wxVkey=1
var t1O=_n('view')
_rz(z,t1O,'class',96,c4L,f3L,gg)
var o6O=_n('view')
_rz(z,o6O,'class',97,c4L,f3L,gg)
var h9O=_n('view')
_rz(z,h9O,'style',98,c4L,f3L,gg)
var o0O=_v()
_(h9O,o0O)
if(_oz(z,99,c4L,f3L,gg)){o0O.wxVkey=1
}
var cAP=_v()
_(h9O,cAP)
if(_oz(z,100,c4L,f3L,gg)){cAP.wxVkey=1
}
o0O.wxXCkey=1
cAP.wxXCkey=1
_(o6O,h9O)
var f7O=_v()
_(o6O,f7O)
if(_oz(z,101,c4L,f3L,gg)){f7O.wxVkey=1
}
var c8O=_v()
_(o6O,c8O)
if(_oz(z,102,c4L,f3L,gg)){c8O.wxVkey=1
}
f7O.wxXCkey=1
c8O.wxXCkey=1
_(t1O,o6O)
var e2O=_v()
_(t1O,e2O)
if(_oz(z,103,c4L,f3L,gg)){e2O.wxVkey=1
var oBP=_mz(z,'view',['bindtap',104,'data-id',1,'data-index',2,'data-money',3],[],c4L,f3L,gg)
var lCP=_n('view')
_rz(z,lCP,'style',108,c4L,f3L,gg)
var aDP=_v()
_(lCP,aDP)
var tEP=function(bGP,eFP,oHP,gg){
var oJP=_v()
_(oHP,oJP)
if(_oz(z,112,bGP,eFP,gg)){oJP.wxVkey=1
}
var fKP=_v()
_(oHP,fKP)
if(_oz(z,113,bGP,eFP,gg)){fKP.wxVkey=1
}
oJP.wxXCkey=1
fKP.wxXCkey=1
return oHP
}
aDP.wxXCkey=2
_2z(z,109,tEP,c4L,f3L,gg,aDP,'item','index','*this')
var cLP=_v()
_(lCP,cLP)
var hMP=function(cOP,oNP,oPP,gg){
var aRP=_v()
_(oPP,aRP)
if(_oz(z,117,cOP,oNP,gg)){aRP.wxVkey=1
}
var tSP=_v()
_(oPP,tSP)
if(_oz(z,118,cOP,oNP,gg)){tSP.wxVkey=1
}
aRP.wxXCkey=1
tSP.wxXCkey=1
return oPP
}
cLP.wxXCkey=2
_2z(z,114,hMP,c4L,f3L,gg,cLP,'item','index','*this')
_(oBP,lCP)
_(e2O,oBP)
}
var b3O=_v()
_(t1O,b3O)
if(_oz(z,119,c4L,f3L,gg)){b3O.wxVkey=1
var eTP=_mz(z,'navigator',['bindtap',120,'data-index',1,'hoverClass',2,'url',3],[],c4L,f3L,gg)
var bUP=_v()
_(eTP,bUP)
if(_oz(z,124,c4L,f3L,gg)){bUP.wxVkey=1
var oVP=_n('view')
_rz(z,oVP,'style',125,c4L,f3L,gg)
var xWP=_v()
_(oVP,xWP)
var oXP=function(cZP,fYP,h1P,gg){
var c3P=_v()
_(h1P,c3P)
if(_oz(z,129,cZP,fYP,gg)){c3P.wxVkey=1
}
var o4P=_v()
_(h1P,o4P)
if(_oz(z,130,cZP,fYP,gg)){o4P.wxVkey=1
}
c3P.wxXCkey=1
o4P.wxXCkey=1
return h1P
}
xWP.wxXCkey=2
_2z(z,126,oXP,c4L,f3L,gg,xWP,'item','index','*this')
var l5P=_v()
_(oVP,l5P)
var a6P=function(e8P,t7P,b9P,gg){
var xAQ=_v()
_(b9P,xAQ)
if(_oz(z,134,e8P,t7P,gg)){xAQ.wxVkey=1
}
var oBQ=_v()
_(b9P,oBQ)
if(_oz(z,135,e8P,t7P,gg)){oBQ.wxVkey=1
}
xAQ.wxXCkey=1
oBQ.wxXCkey=1
return b9P
}
l5P.wxXCkey=2
_2z(z,131,a6P,c4L,f3L,gg,l5P,'item','index','*this')
_(bUP,oVP)
}
bUP.wxXCkey=1
_(b3O,eTP)
}
var o4O=_v()
_(t1O,o4O)
if(_oz(z,136,c4L,f3L,gg)){o4O.wxVkey=1
var fCQ=_mz(z,'view',['class',137,'style',1],[],c4L,f3L,gg)
var cDQ=_v()
_(fCQ,cDQ)
if(_oz(z,139,c4L,f3L,gg)){cDQ.wxVkey=1
}
var hEQ=_v()
_(fCQ,hEQ)
if(_oz(z,140,c4L,f3L,gg)){hEQ.wxVkey=1
}
var oFQ=_v()
_(fCQ,oFQ)
if(_oz(z,141,c4L,f3L,gg)){oFQ.wxVkey=1
}
cDQ.wxXCkey=1
hEQ.wxXCkey=1
oFQ.wxXCkey=1
_(o4O,fCQ)
}
var x5O=_v()
_(t1O,x5O)
if(_oz(z,142,c4L,f3L,gg)){x5O.wxVkey=1
}
var cGQ=_mz(z,'view',['class',143,'style',1],[],c4L,f3L,gg)
var oHQ=_v()
_(cGQ,oHQ)
if(_oz(z,145,c4L,f3L,gg)){oHQ.wxVkey=1
}
var lIQ=_mz(z,'button',['bindtap',146,'data-id',1,'data-key',2,'hoverClass',3,'style',4],[],c4L,f3L,gg)
var aJQ=_v()
_(lIQ,aJQ)
if(_oz(z,151,c4L,f3L,gg)){aJQ.wxVkey=1
}
var tKQ=_v()
_(lIQ,tKQ)
if(_oz(z,152,c4L,f3L,gg)){tKQ.wxVkey=1
}
aJQ.wxXCkey=1
tKQ.wxXCkey=1
_(cGQ,lIQ)
oHQ.wxXCkey=1
_(t1O,cGQ)
e2O.wxXCkey=1
b3O.wxXCkey=1
o4O.wxXCkey=1
x5O.wxXCkey=1
_(o8L,t1O)
}
c7L.wxXCkey=1
o8L.wxXCkey=1
return h5L
}
x1L.wxXCkey=2
_2z(z,3,o2L,e,s,gg,x1L,'item','dataListindex','t_index')
var tWL=_v()
_(aVL,tWL)
if(_oz(z,153,e,s,gg)){tWL.wxVkey=1
}
var eXL=_v()
_(aVL,eXL)
if(_oz(z,154,e,s,gg)){eXL.wxVkey=1
}
var bYL=_v()
_(aVL,bYL)
if(_oz(z,155,e,s,gg)){bYL.wxVkey=1
var eLQ=_v()
_(bYL,eLQ)
if(_oz(z,156,e,s,gg)){eLQ.wxVkey=1
var bMQ=_mz(z,'view',['animation',157,'bindtap',1,'class',2,'data-k',3],[],e,s,gg)
var oNQ=_v()
_(bMQ,oNQ)
if(_oz(z,161,e,s,gg)){oNQ.wxVkey=1
}
oNQ.wxXCkey=1
_(eLQ,bMQ)
}
eLQ.wxXCkey=1
}
var oZL=_v()
_(aVL,oZL)
if(_oz(z,162,e,s,gg)){oZL.wxVkey=1
var xOQ=_v()
_(oZL,xOQ)
if(_oz(z,163,e,s,gg)){xOQ.wxVkey=1
var oPQ=_mz(z,'view',['animation',164,'bindtap',1,'class',2,'data-k',3,'style',4],[],e,s,gg)
var fQQ=_v()
_(oPQ,fQQ)
if(_oz(z,169,e,s,gg)){fQQ.wxVkey=1
}
fQQ.wxXCkey=1
_(xOQ,oPQ)
}
xOQ.wxXCkey=1
}
var cRQ=_n('i-toast')
_rz(z,cRQ,'id',170,e,s,gg)
_(aVL,cRQ)
var hSQ=_mz(z,'i-action-sheet',['showCancel',-1,'actions',171,'bind:cancel',1,'bind:click',2,'visible',3],[],e,s,gg)
_(aVL,hSQ)
tWL.wxXCkey=1
eXL.wxXCkey=1
bYL.wxXCkey=1
oZL.wxXCkey=1
_(lUL,aVL)
}
var oTQ=_mz(z,'mp-emoji',['catchdelemoji',175,'catchinsertemoji',1,'catchsend',2,'class',3,'source',4],[],e,s,gg)
_(r,oTQ)
oTL.wxXCkey=1
lUL.wxXCkey=1
lUL.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/packageA/clubActivecircle_info/index.wxml'] = [$gwx0_XC_4, './pages/packageA/clubActivecircle_info/index.wxml'];else __wxAppCode__['pages/packageA/clubActivecircle_info/index.wxml'] = $gwx0_XC_4( './pages/packageA/clubActivecircle_info/index.wxml' );
	;__wxRoute = "pages/packageA/clubActivecircle_info/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/packageA/clubActivecircle_info/index.js";define("pages/packageA/clubActivecircle_info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t,a,e){return a in t?Object.defineProperty(t,a,{value:e,enumerable:!0,configurable:!0,writable:!0}):t[a]=e,t}var a=require("../../../utils/util"),e=getApp(),i=require("../../../utils/http"),n=require("../../../dist/base/index").$Toast,o=wx.createInnerAudioContext();Page({data:{uid:0,user_info:{},check_phone:!1,visible:!1,actions_name:"按发帖时间",actions:[{name:"按发帖时间",type:"fatie"},{name:"按最后回帖时间",type:"huifu"}],show:!0,isIpx:e.globalData.isIpx,nvabarData:{showCapsule:1,height:2*e.globalData.height+20},title:"",getInfo:[],tory_list:[],huifu:!1,animationData:{},current:"tab1",set_guanzhu:"tab1",isPopping:!1,animPlus:{},animCollect:{},animTranspond:{},animInput:{},animBack:{},page:1,top_list:[],load:!1,guanzhu:!1,get_gz_text:"",get_gz_input:"",version:0,purchase_paper_mod:!1,pl_id:0,home_pl_text:"",top_list_style:{height:60,bottom:10},admin:0,isVideo:[],isOk:!1,lineHeight:24,dataListindex:"",dataListpage:"",jid:""},indexs:function(t){var a=t.currentTarget.dataset.index+"";this.setData({dataListindex:a,dataListpage:""!=a?Math.ceil((a-0+1)/15):""})},onLoad:function(t){var a;e.globalData.openid=t.openid,wx.showLoading({title:"加载中"}),"undefined"!=t.jid&&""!=t.jid&&null!=t.jid&&this.setData({jid:t.jid}),this.setData({height:e.globalData.height,design:e.globalData.design,id:t.id,page:1}),this.get_tory_info(),this.get_user_info(),this.get_placement_top(),0!=this.data.show&&(this.setData({page:1,tory_list:[]}),(a=e.getCache("order_actions_o"))?this.setData({actions_name:a.name}):((a=new Object).type="fatie",a.name="按发帖时间",e.setCache("order_actions_o",a)));t=e.api_root+"User/get_authority";i.POST(t,{params:{much_id:"2",openid:e.globalData.openid,token:e.globalData.token},success:function(t){e.globalData.copyright=t.data}});var n=this.selectComponent(".mp-emoji");this.emojiNames=n.getEmojiNames(),this.parseEmoji=n.parseEmoji},purchase_paper:function(t){var a=t.currentTarget.dataset.type,e=t.currentTarget.dataset.id;if(1!=this.data.this_da_qq&&1!=this.data.this_xiao_qq){var i=t.currentTarget.dataset.money,n=t.currentTarget.dataset.index;this.setData({money:i,money_id:e,purchase_paper_mod:!0,money_index:n})}else wx.navigateTo({url:"/pages/packageA/article/index?id="+e+"&type="+a})},do_paper_money:function(){var a=e.api_root+"User/do_paper_money",o=this,s=(e.getCache("userinfo"),new Object);s.token=e.globalData.token,s.openid=e.globalData.openid,s.much_id=e.siteInfo.uniacid,s.money_id=this.data.money_id,s.money=this.data.money,i.POST(a,{params:s,success:function(a){if("success"==a.data.status){var e;n({content:a.data.msg});var i="tory_list["+o.data.money_index+"].purchase";o.setData((t(e={},i,"1"),t(e,"purchase_paper_mod",!1),e))}else n({content:a.data.msg})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},getPhoneNumber:function(t){if("getPhoneNumber:ok"==t.detail.errMsg){var a=e.api_root+"User/get_user_phone",o=this,s=e.getCache("userinfo"),d=new Object;d.token=e.globalData.token,d.openid=e.globalData.openid,d.uid=s.uid,d.much_id=e.siteInfo.uniacid,d.encryptedData=t.detail.encryptedData,d.iv=t.detail.iv,d.sessionKey=s.sessionKey,i.POST(a,{params:d,success:function(t){n({content:t.data.msg}),o.setData({check_phone:!1}),o.get_user_info()},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})}},get_user_info:function(){var t=e.api_root+"User/get_user_info",a=this,n=(e.getCache("userinfo"),new Object);n.token=e.globalData.token,n.openid=e.globalData.openid,i.POST(t,{params:n,success:function(t){"success"==t.data.status&&a.setData({user_info:t.data.info})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},handleCancel:function(t){t.currentTarget.dataset.user_id,this.data.actions1,this.data.info,this.setData({visible:!0})},handleCancel1:function(){this.setData({visible:!1})},handleClickItem1:function(t){var a=t.detail.index,i=this.data.actions[a];this.setData({visible:!1,order_time:i.type,actions_name:i.name});var n=new Object;n.type=i.type,n.name=i.name,e.setCache("order_actions_o",n);e.getCache("order_actions_o");this.add_trailing_list()},home_pl_cai:function(t){this.setData({home_pl_text:t.detail.value})},do_user_pl:function(){if(""!=this.data.home_pl_text){wx.showLoading({title:"评论中...",mask:!0});var t=this,a=e.getCache("userinfo"),o=new Object;o.token=e.globalData.token,o.openid=e.globalData.openid,o.much_id=e.siteInfo.uniacid,o.uid=a.uid,o.text=this.data.home_pl_text,o.id=this.data.pl_id,o.reply_type=0;var s=e.api_root+"User/add_paper_reply";i.POST(s,{params:o,success:function(a){if("success"==a.data.status){n({content:a.data.msg}),t.hideModal();var e=t.data.tory_list;e[t.data.pl_key].study_repount=parseInt(e[t.data.pl_key].study_repount)+1,t.setData({tory_list:e}),wx.hideLoading()}else n({content:a.data.msg}),wx.hideLoading()},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})}else n({content:"内容不能为空！"})},preventTouchMove:function(){},handleChange:function(t){var a=t.detail;this.setData({current:a.key})},handleChange_gz:function(t){var a=t.detail;this.setData({set_guanzhu:a.key})},get_login_get:function(){var t=this;wx.login({success:function(a){var n=a.code;wx.getUserInfo({success:function(a){var o=a.userInfo,s=a.iv,d=a.encryptedData,r={code:n,avatarUrl:a.userInfo.avatarUrl,nickName:a.userInfo.nickName,gender:a.userInfo.gender,province:a.userInfo.province,city:a.userInfo.city};wx.request({url:e.globalData.url+"tp-base/api/login",method:"post",data:r,header:{"content-type":"application/json"},success:function(a){wx.setStorageSync("openId",a.data.openid),t.setData({openid:a.data.openid}),e.updateUserInfo(a,s,d);var n=new Object;n.wx_openid=a.data.openid,n.userInfo=o,n.uniacid=e.siteInfo.uniacid,n.iv=s,n.encryptedData=d,n.skey=a.data.session_key,i.POST(e.api_root+"Login/do_login",{params:n,success:function(i){e.globalData.token=i.data.token,e.globalData.openid=a.data.openid;i=e.getCache("userinfo");t.setData({isPopping:!1,copyright:e.globalData.copyright,uid:i.uid}),t.check_login(),t.takeback(),t.get_diy(),t.get_user_info(),t.get_qq_info(),t.add_trailing_list()}})}})}})}})},onShow:function(){var t=this;wx.getSetting({success:function(a){a.authSetting["scope.userInfo"]?(t.setData({showBtrue:!1}),t.get_login_get()):t.setData({showBtrue:!0})}})},zaiyici:function(){this.onShow()},get_qq_info:function(){var t=e.api_root+"User/get_qq_info",a=this,n=(e.getCache("userinfo"),new Object);n.token=e.globalData.token,n.openid=e.globalData.openid,n.much_id=e.siteInfo.uniacid,n.id=this.data.id,i.POST(t,{params:n,success:function(t){"success"==t.data.status&&a.setData({this_da_qq:t.data.info.this_da_qq,this_xiao_qq:t.data.info.this_xiao_qq})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},nav_add:function(t){this.setData({copyright:e.globalData.copyright});var a=t.currentTarget.dataset.k,i=this.data.diy;if(1!=this.data.copyright.force_phone_arbor||this.data.user_info.user_phone||0!=this.data.version){if("tuwen"==a&&wx.navigateTo({url:"/pages/packageA/add/index?type=0&fa_class="+this.data.getInfo.id+"&name="+this.data.getInfo.realm_name+"&sid="+this.data.getInfo.sid+"&jid="+this.data.jid}),"tuya"==a)if(1==i.user_vip.graffiti_member){if(1!=i.vip)return void n({content:"VIP专属"});wx.navigateTo({url:"/pages/packageA/canvas/index?type=0&fa_class="+this.data.getInfo.id+"&name="+this.data.getInfo.realm_name+"&sid="+this.data.getInfo.sid+"&jid="+this.data.jid})}else wx.navigateTo({url:"/pages/packageA/canvas/index?type=0&fa_class="+this.data.getInfo.id+"&name="+this.data.getInfo.realm_name+"&sid="+this.data.getInfo.sid+"&jid="+this.data.jid});if("yuyin"==a)if(1==i.user_vip.voice_member){if(1!=i.vip)return void n({content:"VIP专属"});wx.navigateTo({url:"/pages/packageA/add/index?type=1&fa_class="+this.data.getInfo.id+"&name="+this.data.getInfo.realm_name+"&jid="+this.data.jid})}else wx.navigateTo({url:"/pages/packageA/add/index?type=1&fa_class="+this.data.getInfo.id+"&name="+this.data.getInfo.realm_name+"&jid="+this.data.jid});if("shipin"==a)if(1==i.user_vip.video_member){if(1!=i.vip)return void n({content:"VIP专属"});wx.navigateTo({url:"/pages/packageA/add/index?type=2&fa_class="+this.data.getInfo.id+"&name="+this.data.getInfo.realm_name+"&sid="+this.data.getInfo.sid+"&jid="+this.data.jid})}else wx.navigateTo({url:"/pages/packageA/add/index?type=2&fa_class="+this.data.getInfo.id+"&name="+this.data.getInfo.realm_name+"&sid="+this.data.getInfo.sid+"&jid="+this.data.jid})}else this.setData({check_phone:!0})},get_diy:function(){var t=e.api_root+"User/get_diy",a=this,n=e.getCache("userinfo"),o=new Object;o.uid=n.uid,o.token=e.globalData.token,o.openid=e.globalData.openid,o.much_id=e.siteInfo.uniacid,o.version=e.version,i.POST(t,{params:o,success:function(t){"账户未授权!"==t.data.msg&&wx.navigateTo({url:"/pages/author/index?type=2&id="+a.data.id}),a.setData({version:t.data.version,diy:t.data,add:t.data.pattern_data.release.list,admin:t.data.admin})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},get_placement_top:function(){var t=this,a=(e.getCache("userinfo"),new Object);a.token=e.globalData.token,a.openid=e.globalData.openid,a.much_id=e.siteInfo.uniacid,a.tory_id=this.data.id;var n=e.api_root+"User/get_placement_top";i.POST(n,{params:a,success:function(a){"success"==a.data.status&&t.setData({top_list:a.data.info,top_list_style:a.data.style})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},add_trailing_list:function(){wx.showLoading({title:"加载中"});var t=this,a=e.getCache("userinfo"),n=new Object;t.data.getInfo,n.token=e.globalData.token,n.openid=e.globalData.openid,n.uid=a.uid,n.much_id=e.siteInfo.uniacid,n.tory_id=this.data.id,n.index_page=this.data.page,n.version=e.version;var o=e.getCache("order_actions_o");n.order_time=o?o.type:this.data.order_time;var s=e.api_root+"User/get_index_list",d=t.data.tory_list;d=[];var r=[];i.POST(s,{params:n,success:function(a){if("success"==a.data.status){0==a.data.info.length&&t.setData({load:!0});for(var e=0;e<a.data.info.length;e++){d.push(a.data.info[e]),a.data.info[e].study_content=t.parseEmoji(a.data.info[e].study_content);for(var i=0;i<a.data.info[e].study_content.length;i++)a.data.info[e].study_content[i].content=a.data.info[e].study_content[i].content.replace(/\u0020/g,"&nbsp;");r.push(!1)}var n,o;if(""!=t.data.dataListpage){for(var s=t.data.tory_list,c=0;c<d.length;c++)if(t.data.tory_list[t.data.dataListindex].id===d[c].id){s[t.data.dataListindex].study_heat=d[c].study_heat,s[t.data.dataListindex].info_zan_count_this=d[c].info_zan_count_this,s[t.data.dataListindex].study_repount=d[c].study_repount;break}n=s,o=t.data.isVideo}else t.data.page>1?(n=t.data.tory_list.concat(d),o=t.data.isVideo.concat(r)):(n=d,o=r);t.setData({tory_list:n,isOk:!0,version:a.data.version,isVideo:o,dataListpage:""}),wx.hideLoading()}},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},set_trailing:function(){this.setData({guanzhu:!0})},hideModal:function(){this.setData({guanzhu:!1,check_phone:!1,purchase_paper_mod:!1})},get_gz_text:function(t){this.setData({get_gz_text:t.detail.value})},get_gz_input:function(t){this.setData({get_gz_input:t.detail.value})},add_trailing:function(){var t=this,a=e.getCache("userinfo"),o=new Object,s=t.data.getInfo;if(o.token=e.globalData.token,o.openid=e.globalData.openid,o.uid=a.uid,o.much_id=e.siteInfo.uniacid,o.tory_id=this.data.id,o.is_trailing=1==s.is_trailing?1:0,o.trailing_type="tab1"==this.data.set_guanzhu?0:1,o.trailing_text="tab1"==this.data.set_guanzhu?this.data.get_gz_text:this.data.get_gz_input,1!=t.data.guanzhu||o.trailing_text){var d=e.api_root+"User/set_user_trailing";i.POST(d,{params:o,success:function(a){t.hideModal(),"success"==a.data.status&&(s.is_trailing=1!=s.is_trailing,t.setData({getInfo:s})),n({content:a.data.msg}),t.setData({get_gz_text:"",get_gz_input:""})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})}else n({content:"内容不能为空"})},get_tory_info:function(){var t=this,n=e.getCache("userinfo"),o=new Object;o.token=e.globalData.token,o.openid=e.globalData.openid,o.id=this.data.id,o.uid=n.uid,o.much_id=e.siteInfo.uniacid;var s=e.api_root+"User/get_tory_info";i.POST(s,{params:o,success:function(e){var i;i=a.replaceSpecialChar(e.data.info.realm_name),e.data.info.realm_name=i,"success"==e.data.status&&t.setData({getInfo:e.data.info,title:e.data.info.realm_name}),wx.setNavigationBarTitle({title:e.data.info.realm_name+"聊天"}),t.setData({sid:t.data.id})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},plus:function(){var t=this;0==t.data.isPopping?(t.popp(),t.setData({isPopping:!0})):1==t.data.isPopping&&(t.takeback(),t.setData({isPopping:!1}))},popp:function(){var t=wx.createAnimation({duration:500,timingFunction:"ease-out"}),a=wx.createAnimation({duration:500,timingFunction:"ease-out"}),e=wx.createAnimation({duration:500,timingFunction:"ease-out"}),i=wx.createAnimation({duration:500,timingFunction:"ease-out"}),n=wx.createAnimation({duration:500,timingFunction:"ease-out"}),o=wx.createAnimation({duration:500,timingFunction:"ease-out"});t.rotateZ(225).step(),a.translate(90,-105).rotateZ(360).opacity(1).height("60px").width("60px").step(),e.translate(-10,-105).rotateZ(360).opacity(1).height("60px").width("60px").step(),i.translate(-110,-105).rotateZ(360).opacity(1).height("60px").width("60px").step(),0==this.data.version&&o.translate(180,-105).rotateZ(360).opacity(1).height("65px").width("65px").step(),n.backgroundColor("#F7F9FA").height(190).step(),this.setData({animPlus:t.export(),animCollect:a.export(),animTranspond:e.export(),animInput:i.export(),animationM:o.export(),animBack:n.export()})},takeback:function(){var t=wx.createAnimation({duration:500,timingFunction:"ease-out"}),a=wx.createAnimation({duration:500,timingFunction:"ease-out"}),e=wx.createAnimation({duration:500,timingFunction:"ease-out"}),i=wx.createAnimation({duration:500,timingFunction:"ease-out"}),n=wx.createAnimation({duration:500,timingFunction:"ease-out"}),o=wx.createAnimation({duration:500,timingFunction:"ease-out"});t.rotateZ(0).step(),a.translate(0,0).rotateZ(0).opacity(0).height("0rpx").width("0rpx").step(),e.translate(0,0).rotateZ(0).opacity(0).height("0rpx").width("0rpx").step(),i.translate(0,0).rotateZ(0).opacity(0).height("0rpx").width("0rpx").step(),o.translate(0,0).rotateZ(0).opacity(0).height("0rpx").width("0rpx").step(),n.backgroundColor("transparent").height(45).step(),this.setData({animPlus:t.export(),animCollect:a.export(),animTranspond:e.export(),animInput:i.export(),animationM:o.export(),animBack:n.export()})},play:function(t){for(var a=this,e=this.data.tory_list,i=0;i<e.length;i++)e[i].is_voice=!1;this.setData({tory_list:e});var n=t.currentTarget.dataset.key;o.src=t.currentTarget.dataset.vo,o.play(),e[n].is_voice=!0,this.setData({tory_list:e,tory_list_index:n}),o.onEnded((function(t){e[n].is_voice=!1,a.setData({tory_list:e})}))},add_top_zan:function(t){var a=t.currentTarget.dataset.id,o=t.currentTarget.dataset.key,s=this,d=e.getCache("userinfo"),r=new Object;r.token=e.globalData.token,r.openid=e.globalData.openid,r.id=a,r.uid=d.uid,r.much_id=e.siteInfo.uniacid,r.jid=s.data.jid,r.zan_type=1==this.data.top_list[o].is_info_zan?1:0;var c=s.data.top_list;wx.vibrateShort(),0==c[o].is_info_zan?c[o].is_info_zan=!0:c[o].is_info_zan=!1,s.setData({top_list:c}),s.rotate3d_top(o),r.applaud_type=0;var u=e.api_root+"User/add_user_zan";i.POST(u,{params:r,success:function(t){var a=s.data.top_list;"success"==t.data.status?(a[o].info_zan_count=t.data.info_zan_count,s.setData({top_list:a})):n({content:t.data.msg}),"账户未授权!"==t.data.msg&&wx.navigateTo({url:"/pages/author/index?type=2&id="+s.data.sid})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},add_zan:function(a){var o=a.currentTarget.dataset.id,s=a.currentTarget.dataset.key,d=e.getCache("userinfo"),r=this,c=new Object;c.token=e.globalData.token,c.openid=e.globalData.openid,c.id=o,c.uid=d.uid,c.much_id=e.siteInfo.uniacid,c.jid=r.data.jid,c.zan_type=1==this.data.tory_list[s].is_info_zan?1:0;var u,l,p=r.data.tory_list,_="tory_list["+s+"].is_info_zan",h="tory_list["+s+"].info_zan_count_this";wx.vibrateShort(),0==p[s].is_info_zan?this.setData((t(u={},_,!0),t(u,h,p[s].info_zan_count_this+1),u)):this.setData((t(l={},_,!1),t(l,h,p[s].info_zan_count_this-1),l)),r.rotate3d(s),c.applaud_type=0;var g=e.api_root+"User/add_user_zan";i.POST(g,{params:c,success:function(t){var a=r.data.tory_list;"success"==t.data.status?(a[s].info_zan_count=t.data.info_zan_count,r.setData({tory_list:a})):n({content:t.data.msg}),t.data.num&&wx.showToast({title:"点赞成功，获得"+t.data.num+"积分",icon:"none",duration:2e3})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},stop:function(t){o.stop();var a=t.currentTarget.dataset.key,e=this.data.tory_list;e[a].is_voice=!1,this.setData({tory_list:e})},previewImage:function(t){var a=t.target.dataset.src,e=t.target.dataset.id;wx.previewImage({current:a,urls:this.data.tory_list[e].image_part})},onPullDownRefresh:function(){setTimeout((function(){wx.hideNavigationBarLoading(),wx.stopPullDownRefresh()}),1500),this.setData({page:1,tory_list:[]}),this.add_trailing_list()},onReachBottom:function(){this.setData({page:this.data.page+1}),this.add_trailing_list()},rotate3d_top:function(t){var a=this,e=a.data.top_list,i=wx.createAnimation({duration:300,timingFunction:"ease"});(a.animation_zan=i).rotate3d(0,1,0,180).step(),e[t].animationData_zan=i.export(),a.setData({top_list:e}),setTimeout((function(){var e=a.data.top_list;i.rotate3d(0,1,0,0).step(),e[t].animationData_zan=i.export(),a.setData({top_list:e})}),100)},rotate3d:function(t){var a=this,e=a.data.tory_list,i=wx.createAnimation({duration:300,timingFunction:"ease"});(a.animation_zan=i).rotate3d(0,1,0,180).step(),e[t].animationData_zan=i.export(),a.setData({tory_list:e}),setTimeout((function(){var e=a.data.tory_list;i.rotate3d(0,1,0,0).step(),e[t].animationData_zan=i.export(),a.setData({tory_list:e})}),100)},check_login:function(){var t="";wx.checkSession({success:function(){},fail:function(){wx.login({success:function(a){if(a.code){var o=e.api_root+"Login/index",s=new Object;s.code=a.code,s.much_id=e.siteInfo.uniacid,i.POST(o,{params:s,success:function(a){if(0==a.data.code){if(a.data.info.errcode)return n({content:"获取用户信息失败"}),!1;a.data.info.openid,t=a.data.info.session_key;var i=e.getCache("userinfo");i.sessionKey=t,e.setCache("userinfo",i)}}})}else n({content:"获取用户信息失败"})}})}})},_navback:function(){var t=getCurrentPages();t[t.length-1],t[t.length-2],1!=t.length?wx.navigateBack():this._backhome()},_backhome:function(){wx.reLaunch({url:"/pages/index/index"})},onShareAppMessage:function(t){if("button"===t.from){var a=e.api_root+"User/share",n=new Object,o=wx.getStorageSync("openId");n.paper_id=t.target.dataset.id,n.much_id=e.siteInfo.uniacid,n.openid=o,n.jid=this.data.jid,n.token=e.globalData.token,i.POST(a,{params:n,success:function(t){t.data.num&&wx.showToast({title:"转发成功，获得"+t.data.num+"积分",icon:"none",duration:3e3})}})}return{title:this.data.getInfo.realm_name+"活动聊天",path:"/pages/packageA/article/index?id="+t.target.dataset.id+"&type="+t.target.dataset.type+"&jid="+this.data.jid,success:function(t){}}},bindImage:function(t){for(var a=t.currentTarget.dataset.index,e=this.data.isVideo,i=0;i<e.length;i++)i===a?e[a]=!0:e[i]=!1;this.setData({isVideo:e})}});
},{isPage:true,isComponent:true,currentFile:'pages/packageA/clubActivecircle_info/index.js'});require("pages/packageA/clubActivecircle_info/index.js");$gwx0_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_5 || [];
function gz$gwx0_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showBtrue']])
Z([[2,'==='],[[7],[3,'showBtrue']],[1,false]])
Z([3,'dataListindex'])
Z([[7],[3,'tory_list']])
Z([3,'t_index'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'study_type']],[1,0]])
Z([3,'weui-cells weui-cells_after-title'])
Z([3,'margin-bottom:10rpx;'])
Z([3,'weui-cell'])
Z([3,'font-size:15px;'])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'gender']],[1,1]],[[2,'=='],[[6],[[7],[3,'item']],[3,'gender']],[1,0]]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'gender']],[1,2]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'check_qq']],[1,'da']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'check_qq']],[1,'xiao']])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'red']],[1,1]],[[2,'=='],[[7],[3,'version']],[1,0]]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'is_buy']],[1,1]],[[2,'=='],[[7],[3,'version']],[1,0]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'is_buy']],[1,1]],[[2,'=='],[[7],[3,'version']],[1,0]]],[[2,'=='],[[6],[[7],[3,'item']],[3,'purchase']],[1,0]]],[[2,'!='],[[6],[[7],[3,'item']],[3,'user_id']],[[7],[3,'uid']]]],[[2,'!='],[[7],[3,'this_da_qq']],[1,1]]],[[2,'!='],[[7],[3,'this_xiao_qq']],[1,1]]],[[2,'=='],[[7],[3,'admin']],[1,0]]])
Z([3,'purchase_paper'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[7],[3,'dataListindex']])
Z([[6],[[7],[3,'item']],[3,'buy_price']])
Z([3,'display:flex;flex-wrap:wrap;'])
Z([[6],[[7],[3,'item']],[3,'study_title']])
Z([3,'*this'])
Z([a,[3,'height:'],[[7],[3,'lineHeight']],[3,'px']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,2]])
Z([[6],[[7],[3,'item']],[3,'study_content']])
Z(z[23])
Z([a,z[24][1],z[24][2],z[24][3]])
Z(z[25])
Z(z[26])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'!='],[[6],[[7],[3,'item']],[3,'is_buy']],[1,1]],[[2,'=='],[[6],[[7],[3,'item']],[3,'purchase']],[1,1]]],[[2,'=='],[[6],[[7],[3,'item']],[3,'user_id']],[[7],[3,'uid']]]],[[2,'=='],[[7],[3,'this_da_qq']],[1,1]]],[[2,'=='],[[7],[3,'this_xiao_qq']],[1,1]]],[[2,'=='],[[7],[3,'admin']],[1,1]]])
Z([3,'indexs'])
Z(z[19])
Z([3,'none'])
Z([a,[3,'/pages/packageA/article/index?id\x3d'],z[18],[3,'\x26type\x3d0\x26jid\x3d'],[[7],[3,'id']]])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'study_content']],[1,'']])
Z(z[21])
Z(z[22])
Z(z[23])
Z([a,z[24][1],z[24][2],z[24][3]])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[23])
Z([a,z[24][1],z[24][2],z[24][3]])
Z(z[25])
Z(z[26])
Z([3,'overflow:hidden'])
Z([3,'img_index'])
Z([3,'img'])
Z([[6],[[7],[3,'item']],[3,'image_part']])
Z([3,'img_list'])
Z([[2,'&&'],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'image_part']],[3,'length']],[1,1]],[[2,'!='],[[7],[3,'img']],[1,'']]])
Z(z[50])
Z(z[51])
Z(z[52])
Z(z[53])
Z([[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'image_part']],[3,'length']],[1,2]])
Z([3,'width:47%;float:left;text-align:center;padding-left:8px;'])
Z([[2,'=='],[[7],[3,'img_index']],[1,0]])
Z([[2,'=='],[[7],[3,'img_index']],[1,1]])
Z(z[50])
Z(z[51])
Z(z[52])
Z(z[53])
Z([[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'image_part']],[3,'length']],[1,3]])
Z(z[61])
Z(z[62])
Z([[2,'=='],[[7],[3,'img_index']],[1,2]])
Z(z[50])
Z(z[51])
Z(z[52])
Z(z[53])
Z([[2,'&&'],[[2,'>='],[[6],[[6],[[7],[3,'item']],[3,'image_part']],[3,'length']],[1,4]],[[2,'<'],[[6],[[6],[[7],[3,'item']],[3,'image_part']],[3,'length']],[1,9]]])
Z(z[61])
Z(z[62])
Z(z[70])
Z([[2,'=='],[[7],[3,'img_index']],[1,3]])
Z(z[50])
Z(z[51])
Z(z[52])
Z(z[53])
Z([[2,'>='],[[6],[[6],[[7],[3,'item']],[3,'image_part']],[3,'length']],[1,9]])
Z([[2,'!='],[[6],[[7],[3,'item']],[3,'address_name']],[1,null]])
Z([3,'weui-flex'])
Z([3,'padding-bottom:10px;padding-top:10px;'])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'topping_time']],[1,0]],[[2,'=='],[[7],[3,'actions_name']],[1,'按发帖时间']]])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'is_buy']],[1,1]],[1,''],[1,'add_zan']])
Z(z[18])
Z(z[19])
Z(z[35])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'is_info_zan']],[1,false]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'is_info_zan']],[1,true]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'study_type']],[1,2]])
Z(z[6])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[14])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z([a,z[24][1],z[24][2],z[24][3]])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[23])
Z([a,z[24][1],z[24][2],z[24][3]])
Z(z[25])
Z(z[26])
Z(z[32])
Z(z[33])
Z(z[19])
Z(z[35])
Z([a,z[36][1],z[18],[3,'\x26type\x3d2\x26jid\x3d'],z[36][4]])
Z(z[37])
Z(z[21])
Z(z[22])
Z(z[23])
Z([a,z[24][1],z[24][2],z[24][3]])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[23])
Z([a,z[24][1],z[24][2],z[24][3]])
Z(z[25])
Z(z[26])
Z(z[32])
Z(z[8])
Z([3,'overflow:hidden;width:91%;margin:0 auto;padding:0!important;'])
Z([[2,'!'],[[6],[[7],[3,'isVideo']],[[7],[3,'dataListindex']]]])
Z(z[139])
Z([[6],[[7],[3,'isVideo']],[[7],[3,'dataListindex']]])
Z(z[85])
Z(z[86])
Z(z[87])
Z(z[88])
Z(z[89])
Z(z[18])
Z(z[19])
Z(z[35])
Z([3,'padding-top:2px;'])
Z(z[93])
Z(z[94])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'tory_list']],[3,'length']],[1,0]],[[2,'=='],[[6],[[7],[3,'getInfo']],[3,'attention']],[1,0]]],[[2,'=='],[[6],[[7],[3,'top_list']],[3,'length']],[1,0]]],[[7],[3,'isOk']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'tory_list']],[3,'length']],[1,0]],[[2,'=='],[[6],[[7],[3,'getInfo']],[3,'attention']],[1,1]]],[[2,'=='],[[6],[[7],[3,'getInfo']],[3,'is_trailing']],[1,false]]],[[2,'=='],[[7],[3,'admin']],[1,0]]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'getInfo']],[3,'attention']],[1,1]],[[2,'=='],[[6],[[7],[3,'getInfo']],[3,'is_trailing']],[1,true]]])
Z([[2,'=='],[[7],[3,'version']],[1,0]])
Z([[7],[3,'animationM']])
Z([3,'nav_add'])
Z([3,'img-style'])
Z([3,'shipin'])
Z([[2,'&&'],[[2,'=='],[[6],[[6],[[7],[3,'diy']],[3,'user_vip']],[3,'video_member']],[1,1]],[[2,'=='],[[7],[3,'version']],[1,0]]])
Z([[2,'=='],[[6],[[7],[3,'getInfo']],[3,'attention']],[1,0]])
Z(z[156])
Z(z[157])
Z(z[158])
Z(z[159])
Z(z[160])
Z([3,'transform:translate(100px,-105px) rotateZ(360deg) !important;'])
Z(z[161])
Z([3,'toast'])
Z([[7],[3,'actions']])
Z([3,'handleCancel1'])
Z([3,'handleClickItem1'])
Z([[7],[3,'visible']])
Z([3,'deleteEmoji'])
Z([3,'insertEmoji'])
Z([3,'submit'])
Z([3,'mp-emoji'])
Z([[7],[3,'emojiSource']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_5=true;
var x=['./pages/packageA/clubcircle_info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_5_1()
var oVQ=_v()
_(r,oVQ)
if(_oz(z,0,e,s,gg)){oVQ.wxVkey=1
}
var lWQ=_v()
_(r,lWQ)
if(_oz(z,1,e,s,gg)){lWQ.wxVkey=1
var aXQ=_n('view')
var x3Q=_v()
_(aXQ,x3Q)
var o4Q=function(c6Q,f5Q,h7Q,gg){
var c9Q=_v()
_(h7Q,c9Q)
if(_oz(z,5,c6Q,f5Q,gg)){c9Q.wxVkey=1
var lAR=_mz(z,'view',['class',6,'style',1],[],c6Q,f5Q,gg)
var bER=_n('view')
_rz(z,bER,'class',8,c6Q,f5Q,gg)
var oHR=_n('view')
_rz(z,oHR,'style',9,c6Q,f5Q,gg)
var fIR=_v()
_(oHR,fIR)
if(_oz(z,10,c6Q,f5Q,gg)){fIR.wxVkey=1
}
var cJR=_v()
_(oHR,cJR)
if(_oz(z,11,c6Q,f5Q,gg)){cJR.wxVkey=1
}
var hKR=_v()
_(oHR,hKR)
if(_oz(z,12,c6Q,f5Q,gg)){hKR.wxVkey=1
}
var oLR=_v()
_(oHR,oLR)
if(_oz(z,13,c6Q,f5Q,gg)){oLR.wxVkey=1
}
fIR.wxXCkey=1
cJR.wxXCkey=1
hKR.wxXCkey=1
oLR.wxXCkey=1
_(bER,oHR)
var oFR=_v()
_(bER,oFR)
if(_oz(z,14,c6Q,f5Q,gg)){oFR.wxVkey=1
}
var xGR=_v()
_(bER,xGR)
if(_oz(z,15,c6Q,f5Q,gg)){xGR.wxVkey=1
}
oFR.wxXCkey=1
xGR.wxXCkey=1
_(lAR,bER)
var aBR=_v()
_(lAR,aBR)
if(_oz(z,16,c6Q,f5Q,gg)){aBR.wxVkey=1
var cMR=_mz(z,'view',['bindtap',17,'data-id',1,'data-index',2,'data-money',3],[],c6Q,f5Q,gg)
var oNR=_n('view')
_rz(z,oNR,'style',21,c6Q,f5Q,gg)
var lOR=_v()
_(oNR,lOR)
var aPR=function(eRR,tQR,bSR,gg){
var xUR=_v()
_(bSR,xUR)
if(_oz(z,25,eRR,tQR,gg)){xUR.wxVkey=1
}
var oVR=_v()
_(bSR,oVR)
if(_oz(z,26,eRR,tQR,gg)){oVR.wxVkey=1
}
xUR.wxXCkey=1
oVR.wxXCkey=1
return bSR
}
lOR.wxXCkey=2
_2z(z,22,aPR,c6Q,f5Q,gg,lOR,'item','index','*this')
var fWR=_v()
_(oNR,fWR)
var cXR=function(oZR,hYR,c1R,gg){
var l3R=_v()
_(c1R,l3R)
if(_oz(z,30,oZR,hYR,gg)){l3R.wxVkey=1
}
var a4R=_v()
_(c1R,a4R)
if(_oz(z,31,oZR,hYR,gg)){a4R.wxVkey=1
}
l3R.wxXCkey=1
a4R.wxXCkey=1
return c1R
}
fWR.wxXCkey=2
_2z(z,27,cXR,c6Q,f5Q,gg,fWR,'item','index','*this')
_(cMR,oNR)
_(aBR,cMR)
}
var tCR=_v()
_(lAR,tCR)
if(_oz(z,32,c6Q,f5Q,gg)){tCR.wxVkey=1
var t5R=_mz(z,'navigator',['bindtap',33,'data-index',1,'hoverClass',2,'url',3],[],c6Q,f5Q,gg)
var e6R=_v()
_(t5R,e6R)
if(_oz(z,37,c6Q,f5Q,gg)){e6R.wxVkey=1
var b7R=_n('view')
_rz(z,b7R,'style',38,c6Q,f5Q,gg)
var o8R=_v()
_(b7R,o8R)
var x9R=function(fAS,o0R,cBS,gg){
var oDS=_v()
_(cBS,oDS)
if(_oz(z,42,fAS,o0R,gg)){oDS.wxVkey=1
}
var cES=_v()
_(cBS,cES)
if(_oz(z,43,fAS,o0R,gg)){cES.wxVkey=1
}
oDS.wxXCkey=1
cES.wxXCkey=1
return cBS
}
o8R.wxXCkey=2
_2z(z,39,x9R,c6Q,f5Q,gg,o8R,'item','index','*this')
var oFS=_v()
_(b7R,oFS)
var lGS=function(tIS,aHS,eJS,gg){
var oLS=_v()
_(eJS,oLS)
if(_oz(z,47,tIS,aHS,gg)){oLS.wxVkey=1
}
var xMS=_v()
_(eJS,xMS)
if(_oz(z,48,tIS,aHS,gg)){xMS.wxVkey=1
}
oLS.wxXCkey=1
xMS.wxXCkey=1
return eJS
}
oFS.wxXCkey=2
_2z(z,44,lGS,c6Q,f5Q,gg,oFS,'item','index','*this')
_(e6R,b7R)
}
var oNS=_n('view')
_rz(z,oNS,'style',49,c6Q,f5Q,gg)
var fOS=_v()
_(oNS,fOS)
var cPS=function(oRS,hQS,cSS,gg){
var lUS=_v()
_(cSS,lUS)
if(_oz(z,54,oRS,hQS,gg)){lUS.wxVkey=1
}
lUS.wxXCkey=1
return cSS
}
fOS.wxXCkey=2
_2z(z,52,cPS,c6Q,f5Q,gg,fOS,'img','img_index','img_list')
var aVS=_v()
_(oNS,aVS)
var tWS=function(bYS,eXS,oZS,gg){
var o2S=_v()
_(oZS,o2S)
if(_oz(z,59,bYS,eXS,gg)){o2S.wxVkey=1
var f3S=_n('view')
_rz(z,f3S,'style',60,bYS,eXS,gg)
var c4S=_v()
_(f3S,c4S)
if(_oz(z,61,bYS,eXS,gg)){c4S.wxVkey=1
}
var h5S=_v()
_(f3S,h5S)
if(_oz(z,62,bYS,eXS,gg)){h5S.wxVkey=1
}
c4S.wxXCkey=1
h5S.wxXCkey=1
_(o2S,f3S)
}
o2S.wxXCkey=1
return oZS
}
aVS.wxXCkey=2
_2z(z,57,tWS,c6Q,f5Q,gg,aVS,'img','img_index','img_list')
var o6S=_v()
_(oNS,o6S)
var c7S=function(l9S,o8S,a0S,gg){
var eBT=_v()
_(a0S,eBT)
if(_oz(z,67,l9S,o8S,gg)){eBT.wxVkey=1
var bCT=_v()
_(eBT,bCT)
if(_oz(z,68,l9S,o8S,gg)){bCT.wxVkey=1
}
var oDT=_v()
_(eBT,oDT)
if(_oz(z,69,l9S,o8S,gg)){oDT.wxVkey=1
}
var xET=_v()
_(eBT,xET)
if(_oz(z,70,l9S,o8S,gg)){xET.wxVkey=1
}
bCT.wxXCkey=1
oDT.wxXCkey=1
xET.wxXCkey=1
}
eBT.wxXCkey=1
return a0S
}
o6S.wxXCkey=2
_2z(z,65,c7S,c6Q,f5Q,gg,o6S,'img','img_index','img_list')
var oFT=_v()
_(oNS,oFT)
var fGT=function(hIT,cHT,oJT,gg){
var oLT=_v()
_(oJT,oLT)
if(_oz(z,75,hIT,cHT,gg)){oLT.wxVkey=1
var lMT=_v()
_(oLT,lMT)
if(_oz(z,76,hIT,cHT,gg)){lMT.wxVkey=1
}
var aNT=_v()
_(oLT,aNT)
if(_oz(z,77,hIT,cHT,gg)){aNT.wxVkey=1
}
var tOT=_v()
_(oLT,tOT)
if(_oz(z,78,hIT,cHT,gg)){tOT.wxVkey=1
}
var ePT=_v()
_(oLT,ePT)
if(_oz(z,79,hIT,cHT,gg)){ePT.wxVkey=1
}
lMT.wxXCkey=1
aNT.wxXCkey=1
tOT.wxXCkey=1
ePT.wxXCkey=1
}
oLT.wxXCkey=1
return oJT
}
oFT.wxXCkey=2
_2z(z,73,fGT,c6Q,f5Q,gg,oFT,'img','img_index','img_list')
var bQT=_v()
_(oNS,bQT)
var oRT=function(oTT,xST,fUT,gg){
var hWT=_v()
_(fUT,hWT)
if(_oz(z,84,oTT,xST,gg)){hWT.wxVkey=1
}
hWT.wxXCkey=1
return fUT
}
bQT.wxXCkey=2
_2z(z,82,oRT,c6Q,f5Q,gg,bQT,'img','img_index','img_list')
_(t5R,oNS)
e6R.wxXCkey=1
_(tCR,t5R)
}
var eDR=_v()
_(lAR,eDR)
if(_oz(z,85,c6Q,f5Q,gg)){eDR.wxVkey=1
}
var oXT=_mz(z,'view',['class',86,'style',1],[],c6Q,f5Q,gg)
var cYT=_v()
_(oXT,cYT)
if(_oz(z,88,c6Q,f5Q,gg)){cYT.wxVkey=1
}
var oZT=_mz(z,'button',['bindtap',89,'data-id',1,'data-key',2,'hoverClass',3],[],c6Q,f5Q,gg)
var l1T=_v()
_(oZT,l1T)
if(_oz(z,93,c6Q,f5Q,gg)){l1T.wxVkey=1
}
var a2T=_v()
_(oZT,a2T)
if(_oz(z,94,c6Q,f5Q,gg)){a2T.wxVkey=1
}
l1T.wxXCkey=1
a2T.wxXCkey=1
_(oXT,oZT)
cYT.wxXCkey=1
_(lAR,oXT)
aBR.wxXCkey=1
tCR.wxXCkey=1
eDR.wxXCkey=1
_(c9Q,lAR)
}
var o0Q=_v()
_(h7Q,o0Q)
if(_oz(z,95,c6Q,f5Q,gg)){o0Q.wxVkey=1
var t3T=_n('view')
_rz(z,t3T,'class',96,c6Q,f5Q,gg)
var o8T=_n('view')
_rz(z,o8T,'class',97,c6Q,f5Q,gg)
var hAU=_n('view')
_rz(z,hAU,'style',98,c6Q,f5Q,gg)
var oBU=_v()
_(hAU,oBU)
if(_oz(z,99,c6Q,f5Q,gg)){oBU.wxVkey=1
}
var cCU=_v()
_(hAU,cCU)
if(_oz(z,100,c6Q,f5Q,gg)){cCU.wxVkey=1
}
oBU.wxXCkey=1
cCU.wxXCkey=1
_(o8T,hAU)
var f9T=_v()
_(o8T,f9T)
if(_oz(z,101,c6Q,f5Q,gg)){f9T.wxVkey=1
}
var c0T=_v()
_(o8T,c0T)
if(_oz(z,102,c6Q,f5Q,gg)){c0T.wxVkey=1
}
f9T.wxXCkey=1
c0T.wxXCkey=1
_(t3T,o8T)
var e4T=_v()
_(t3T,e4T)
if(_oz(z,103,c6Q,f5Q,gg)){e4T.wxVkey=1
var oDU=_mz(z,'view',['bindtap',104,'data-id',1,'data-index',2,'data-money',3],[],c6Q,f5Q,gg)
var lEU=_n('view')
_rz(z,lEU,'style',108,c6Q,f5Q,gg)
var aFU=_v()
_(lEU,aFU)
var tGU=function(bIU,eHU,oJU,gg){
var oLU=_v()
_(oJU,oLU)
if(_oz(z,112,bIU,eHU,gg)){oLU.wxVkey=1
}
var fMU=_v()
_(oJU,fMU)
if(_oz(z,113,bIU,eHU,gg)){fMU.wxVkey=1
}
oLU.wxXCkey=1
fMU.wxXCkey=1
return oJU
}
aFU.wxXCkey=2
_2z(z,109,tGU,c6Q,f5Q,gg,aFU,'item','index','*this')
var cNU=_v()
_(lEU,cNU)
var hOU=function(cQU,oPU,oRU,gg){
var aTU=_v()
_(oRU,aTU)
if(_oz(z,117,cQU,oPU,gg)){aTU.wxVkey=1
}
var tUU=_v()
_(oRU,tUU)
if(_oz(z,118,cQU,oPU,gg)){tUU.wxVkey=1
}
aTU.wxXCkey=1
tUU.wxXCkey=1
return oRU
}
cNU.wxXCkey=2
_2z(z,114,hOU,c6Q,f5Q,gg,cNU,'item','index','*this')
_(oDU,lEU)
_(e4T,oDU)
}
var b5T=_v()
_(t3T,b5T)
if(_oz(z,119,c6Q,f5Q,gg)){b5T.wxVkey=1
var eVU=_mz(z,'navigator',['bindtap',120,'data-index',1,'hoverClass',2,'url',3],[],c6Q,f5Q,gg)
var bWU=_v()
_(eVU,bWU)
if(_oz(z,124,c6Q,f5Q,gg)){bWU.wxVkey=1
var oXU=_n('view')
_rz(z,oXU,'style',125,c6Q,f5Q,gg)
var xYU=_v()
_(oXU,xYU)
var oZU=function(c2U,f1U,h3U,gg){
var c5U=_v()
_(h3U,c5U)
if(_oz(z,129,c2U,f1U,gg)){c5U.wxVkey=1
}
var o6U=_v()
_(h3U,o6U)
if(_oz(z,130,c2U,f1U,gg)){o6U.wxVkey=1
}
c5U.wxXCkey=1
o6U.wxXCkey=1
return h3U
}
xYU.wxXCkey=2
_2z(z,126,oZU,c6Q,f5Q,gg,xYU,'item','index','*this')
var l7U=_v()
_(oXU,l7U)
var a8U=function(e0U,t9U,bAV,gg){
var xCV=_v()
_(bAV,xCV)
if(_oz(z,134,e0U,t9U,gg)){xCV.wxVkey=1
}
var oDV=_v()
_(bAV,oDV)
if(_oz(z,135,e0U,t9U,gg)){oDV.wxVkey=1
}
xCV.wxXCkey=1
oDV.wxXCkey=1
return bAV
}
l7U.wxXCkey=2
_2z(z,131,a8U,c6Q,f5Q,gg,l7U,'item','index','*this')
_(bWU,oXU)
}
bWU.wxXCkey=1
_(b5T,eVU)
}
var o6T=_v()
_(t3T,o6T)
if(_oz(z,136,c6Q,f5Q,gg)){o6T.wxVkey=1
var fEV=_mz(z,'view',['class',137,'style',1],[],c6Q,f5Q,gg)
var cFV=_v()
_(fEV,cFV)
if(_oz(z,139,c6Q,f5Q,gg)){cFV.wxVkey=1
}
var hGV=_v()
_(fEV,hGV)
if(_oz(z,140,c6Q,f5Q,gg)){hGV.wxVkey=1
}
var oHV=_v()
_(fEV,oHV)
if(_oz(z,141,c6Q,f5Q,gg)){oHV.wxVkey=1
}
cFV.wxXCkey=1
hGV.wxXCkey=1
oHV.wxXCkey=1
_(o6T,fEV)
}
var x7T=_v()
_(t3T,x7T)
if(_oz(z,142,c6Q,f5Q,gg)){x7T.wxVkey=1
}
var cIV=_mz(z,'view',['class',143,'style',1],[],c6Q,f5Q,gg)
var oJV=_v()
_(cIV,oJV)
if(_oz(z,145,c6Q,f5Q,gg)){oJV.wxVkey=1
}
var lKV=_mz(z,'button',['bindtap',146,'data-id',1,'data-key',2,'hoverClass',3,'style',4],[],c6Q,f5Q,gg)
var aLV=_v()
_(lKV,aLV)
if(_oz(z,151,c6Q,f5Q,gg)){aLV.wxVkey=1
}
var tMV=_v()
_(lKV,tMV)
if(_oz(z,152,c6Q,f5Q,gg)){tMV.wxVkey=1
}
aLV.wxXCkey=1
tMV.wxXCkey=1
_(cIV,lKV)
oJV.wxXCkey=1
_(t3T,cIV)
e4T.wxXCkey=1
b5T.wxXCkey=1
o6T.wxXCkey=1
x7T.wxXCkey=1
_(o0Q,t3T)
}
c9Q.wxXCkey=1
o0Q.wxXCkey=1
return h7Q
}
x3Q.wxXCkey=2
_2z(z,3,o4Q,e,s,gg,x3Q,'item','dataListindex','t_index')
var tYQ=_v()
_(aXQ,tYQ)
if(_oz(z,153,e,s,gg)){tYQ.wxVkey=1
}
var eZQ=_v()
_(aXQ,eZQ)
if(_oz(z,154,e,s,gg)){eZQ.wxVkey=1
}
var b1Q=_v()
_(aXQ,b1Q)
if(_oz(z,155,e,s,gg)){b1Q.wxVkey=1
var eNV=_v()
_(b1Q,eNV)
if(_oz(z,156,e,s,gg)){eNV.wxVkey=1
var bOV=_mz(z,'view',['animation',157,'bindtap',1,'class',2,'data-k',3],[],e,s,gg)
var oPV=_v()
_(bOV,oPV)
if(_oz(z,161,e,s,gg)){oPV.wxVkey=1
}
oPV.wxXCkey=1
_(eNV,bOV)
}
eNV.wxXCkey=1
}
var o2Q=_v()
_(aXQ,o2Q)
if(_oz(z,162,e,s,gg)){o2Q.wxVkey=1
var xQV=_v()
_(o2Q,xQV)
if(_oz(z,163,e,s,gg)){xQV.wxVkey=1
var oRV=_mz(z,'view',['animation',164,'bindtap',1,'class',2,'data-k',3,'style',4],[],e,s,gg)
var fSV=_v()
_(oRV,fSV)
if(_oz(z,169,e,s,gg)){fSV.wxVkey=1
}
fSV.wxXCkey=1
_(xQV,oRV)
}
xQV.wxXCkey=1
}
var cTV=_n('i-toast')
_rz(z,cTV,'id',170,e,s,gg)
_(aXQ,cTV)
var hUV=_mz(z,'i-action-sheet',['showCancel',-1,'actions',171,'bind:cancel',1,'bind:click',2,'visible',3],[],e,s,gg)
_(aXQ,hUV)
tYQ.wxXCkey=1
eZQ.wxXCkey=1
b1Q.wxXCkey=1
o2Q.wxXCkey=1
_(lWQ,aXQ)
}
var oVV=_mz(z,'mp-emoji',['catchdelemoji',175,'catchinsertemoji',1,'catchsend',2,'class',3,'source',4],[],e,s,gg)
_(r,oVV)
oVQ.wxXCkey=1
lWQ.wxXCkey=1
lWQ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/packageA/clubcircle_info/index.wxml'] = [$gwx0_XC_5, './pages/packageA/clubcircle_info/index.wxml'];else __wxAppCode__['pages/packageA/clubcircle_info/index.wxml'] = $gwx0_XC_5( './pages/packageA/clubcircle_info/index.wxml' );
	;__wxRoute = "pages/packageA/clubcircle_info/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/packageA/clubcircle_info/index.js";define("pages/packageA/clubcircle_info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t,a,e){return a in t?Object.defineProperty(t,a,{value:e,enumerable:!0,configurable:!0,writable:!0}):t[a]=e,t}var a=getApp(),e=require("../../../utils/http"),i=require("../../../dist/base/index").$Toast,n=wx.createInnerAudioContext(),o=require("../../../utils/util");Page({data:{uid:0,user_info:{},check_phone:!1,visible:!1,actions_name:"按发帖时间",actions:[{name:"按发帖时间",type:"fatie"},{name:"按最后回帖时间",type:"huifu"}],show:!0,isIpx:a.globalData.isIpx,nvabarData:{showCapsule:1,height:2*a.globalData.height+20},title:"",getInfo:[],tory_list:[],huifu:!1,animationData:{},current:"tab1",set_guanzhu:"tab1",isPopping:!1,animPlus:{},animCollect:{},animTranspond:{},animInput:{},animBack:{},page:1,top_list:[],load:!1,guanzhu:!1,get_gz_text:"",get_gz_input:"",version:0,purchase_paper_mod:!1,pl_id:0,home_pl_text:"",top_list_style:{height:60,bottom:10},admin:0,showBtrue:!1,isVideo:[],isOk:!1,lineHeight:24,dataListindex:"",dataListpage:""},indexs:function(t){var a=t.currentTarget.dataset.index+"";this.setData({dataListindex:a,dataListpage:""!=a?Math.ceil((a-0+1)/15):""})},onLoad:function(t){var i;wx.showLoading({title:"加载中"}),a.globalData.openid=t.openid,this.setData({height:a.globalData.height,design:a.globalData.design,id:t.id,page:1}),this.get_tory_info(),this.get_user_info(),this.get_placement_top(),0!=this.data.show&&(this.setData({page:1,tory_list:[]}),(i=a.getCache("order_actions_o"))?this.setData({actions_name:i.name}):((i=new Object).type="fatie",i.name="按发帖时间",a.setCache("order_actions_o",i)));t=a.api_root+"User/get_authority";e.POST(t,{params:{much_id:"2",openid:a.globalData.openid,token:a.globalData.token},success:function(t){a.globalData.copyright=t.data}});var n=this.selectComponent(".mp-emoji");this.emojiNames=n.getEmojiNames(),this.parseEmoji=n.parseEmoji},purchase_paper:function(t){var a=t.currentTarget.dataset.type,e=t.currentTarget.dataset.id;if(1!=this.data.this_da_qq&&1!=this.data.this_xiao_qq){var i=t.currentTarget.dataset.money,n=t.currentTarget.dataset.index;this.setData({money:i,money_id:e,purchase_paper_mod:!0,money_index:n})}else wx.navigateTo({url:"/pages/packageA/article/index?id="+e+"&type="+a})},do_paper_money:function(){var n=a.api_root+"User/do_paper_money",o=this,s=(a.getCache("userinfo"),new Object);s.token=a.globalData.token,s.openid=a.globalData.openid,s.much_id=a.siteInfo.uniacid,s.money_id=this.data.money_id,s.money=this.data.money,e.POST(n,{params:s,success:function(a){if("success"==a.data.status){var e;i({content:a.data.msg});var n="tory_list["+o.data.money_index+"].purchase";o.setData((t(e={},n,"1"),t(e,"purchase_paper_mod",!1),e))}else i({content:a.data.msg})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},getPhoneNumber:function(t){if("getPhoneNumber:ok"==t.detail.errMsg){var n=a.api_root+"User/get_user_phone",o=this,s=a.getCache("userinfo"),d=new Object;d.token=a.globalData.token,d.openid=a.globalData.openid,d.uid=s.uid,d.much_id=a.siteInfo.uniacid,d.encryptedData=t.detail.encryptedData,d.iv=t.detail.iv,d.sessionKey=s.sessionKey,e.POST(n,{params:d,success:function(t){i({content:t.data.msg}),o.setData({check_phone:!1}),o.get_user_info()},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})}},get_user_info:function(){var t=a.api_root+"User/get_user_info",i=this,n=(a.getCache("userinfo"),new Object);n.token=a.globalData.token,n.openid=a.globalData.openid,e.POST(t,{params:n,success:function(t){"success"==t.data.status&&i.setData({user_info:t.data.info})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},handleCancel:function(t){t.currentTarget.dataset.user_id,this.data.actions1,this.data.info,this.setData({visible:!0})},handleCancel1:function(){this.setData({visible:!1})},handleClickItem1:function(t){var e=t.detail.index,i=this.data.actions[e];this.setData({visible:!1,order_time:i.type,actions_name:i.name});var n=new Object;n.type=i.type,n.name=i.name,a.setCache("order_actions_o",n);a.getCache("order_actions_o");this.add_trailing_list()},home_pl_cai:function(t){this.setData({home_pl_text:t.detail.value})},do_user_pl:function(){if(""!=this.data.home_pl_text){wx.showLoading({title:"评论中...",mask:!0});var t=this,n=a.getCache("userinfo"),o=new Object;o.token=a.globalData.token,o.openid=a.globalData.openid,o.much_id=a.siteInfo.uniacid,o.uid=n.uid,o.text=this.data.home_pl_text,o.id=this.data.pl_id,o.reply_type=0;var s=a.api_root+"User/add_paper_reply";e.POST(s,{params:o,success:function(a){if("success"==a.data.status){i({content:a.data.msg}),t.hideModal();var e=t.data.tory_list;e[t.data.pl_key].study_repount=parseInt(e[t.data.pl_key].study_repount)+1,t.setData({tory_list:e}),wx.hideLoading()}else i({content:a.data.msg}),wx.hideLoading()},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})}else i({content:"内容不能为空！"})},preventTouchMove:function(){},handleChange:function(t){var a=t.detail;this.setData({current:a.key})},handleChange_gz:function(t){var a=t.detail;this.setData({set_guanzhu:a.key})},get_login_get:function(){var t=this;wx.login({success:function(i){var n=i.code;wx.getUserInfo({success:function(i){var o=i.userInfo,s=i.iv,d=i.encryptedData,r={code:n,avatarUrl:i.userInfo.avatarUrl,nickName:i.userInfo.nickName,gender:i.userInfo.gender,province:i.userInfo.province,city:i.userInfo.city};wx.request({url:a.globalData.url+"tp-base/api/login",method:"post",data:r,header:{"content-type":"application/json"},success:function(i){wx.setStorageSync("openId",i.data.openid),t.setData({openid:i.data.openid}),a.updateUserInfo(i,s,d);var n=new Object;n.wx_openid=i.data.openid,n.userInfo=o,n.uniacid=a.siteInfo.uniacid,n.iv=s,n.encryptedData=d,n.skey=i.data.session_key,e.POST(a.api_root+"Login/do_login",{params:n,success:function(e){a.globalData.token=e.data.token,a.globalData.openid=i.data.openid;e=a.getCache("userinfo");t.setData({isPopping:!1,copyright:a.globalData.copyright,uid:e.uid}),t.check_login(),t.takeback(),t.get_diy(),t.get_user_info(),t.get_qq_info(),t.add_trailing_list()}})}})}})}})},onShow:function(){var t=this;wx.getSetting({success:function(a){a.authSetting["scope.userInfo"]?(t.setData({showBtrue:!1}),t.get_login_get()):t.setData({showBtrue:!0})}})},zaiyici:function(){this.onShow()},get_qq_info:function(){var t=a.api_root+"User/get_qq_info",i=this,n=(a.getCache("userinfo"),new Object);n.token=a.globalData.token,n.openid=a.globalData.openid,n.much_id=a.siteInfo.uniacid,n.id=this.data.id,e.POST(t,{params:n,success:function(t){"success"==t.data.status&&i.setData({this_da_qq:t.data.info.this_da_qq,this_xiao_qq:t.data.info.this_xiao_qq})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},nav_add:function(t){this.setData({copyright:a.globalData.copyright});var e=t.currentTarget.dataset.k,n=this.data.diy;if(1!=this.data.copyright.force_phone_arbor||this.data.user_info.user_phone||0!=this.data.version){if("tuwen"==e&&wx.navigateTo({url:"/pages/packageA/add/index?type=0&fa_class="+this.data.getInfo.id+"&name="+this.data.getInfo.realm_name+"&sid="+this.data.getInfo.sid+"&jid="+this.data.id}),"tuya"==e)if(1==n.user_vip.graffiti_member){if(1!=n.vip)return void i({content:"VIP专属"});wx.navigateTo({url:"/pages/packageA/canvas/index?type=0&fa_class="+this.data.getInfo.id+"&name="+this.data.getInfo.realm_name+"&sid="+this.data.getInfo.sid+"&jid="+this.data.id})}else wx.navigateTo({url:"/pages/packageA/canvas/index?type=0&fa_class="+this.data.getInfo.id+"&name="+this.data.getInfo.realm_name+"&sid="+this.data.getInfo.sid+"&jid="+this.data.id});if("yuyin"==e)if(1==n.user_vip.voice_member){if(1!=n.vip)return void i({content:"VIP专属"});wx.navigateTo({url:"/pages/packageA/add/index?type=1&fa_class="+this.data.getInfo.id+"&name="+this.data.getInfo.realm_name+"&jid="+this.data.id})}else wx.navigateTo({url:"/pages/packageA/add/index?type=1&fa_class="+this.data.getInfo.id+"&name="+this.data.getInfo.realm_name+"&jid="+this.data.id});if("shipin"==e)if(1==n.user_vip.video_member){if(1!=n.vip)return void i({content:"VIP专属"});wx.navigateTo({url:"/pages/packageA/add/index?type=2&fa_class="+this.data.getInfo.id+"&name="+this.data.getInfo.realm_name+"&sid="+this.data.getInfo.sid+"&jid="+this.data.id})}else wx.navigateTo({url:"/pages/packageA/add/index?type=2&fa_class="+this.data.getInfo.id+"&name="+this.data.getInfo.realm_name+"&sid="+this.data.getInfo.sid+"&jid="+this.data.id})}else this.setData({check_phone:!0})},get_diy:function(){var t=a.api_root+"User/get_diy",i=this,n=a.getCache("userinfo"),o=new Object;o.uid=n.uid,o.token=a.globalData.token,o.openid=a.globalData.openid,o.much_id=a.siteInfo.uniacid,o.version=a.version,e.POST(t,{params:o,success:function(t){"账户未授权!"==t.data.msg&&wx.navigateTo({url:"/pages/author/index?type=2&id="+i.data.id}),i.setData({version:t.data.version,diy:t.data,add:t.data.pattern_data.release.list,admin:t.data.admin})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},get_placement_top:function(){var t=this,i=(a.getCache("userinfo"),new Object);i.token=a.globalData.token,i.openid=a.globalData.openid,i.much_id=a.siteInfo.uniacid,i.tory_id=this.data.id;var n=a.api_root+"User/get_placement_top";e.POST(n,{params:i,success:function(a){"success"==a.data.status&&t.setData({top_list:a.data.info,top_list_style:a.data.style})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},add_trailing_list:function(){wx.showLoading({title:"加载中"});var t=this,i=a.getCache("userinfo"),n=new Object;t.data.getInfo,n.token=a.globalData.token,n.openid=a.globalData.openid,n.uid=i.uid,n.much_id=a.siteInfo.uniacid,n.tory_id=this.data.id,n.index_page=this.data.page,n.version=a.version;var o=a.getCache("order_actions_o");n.order_time=o?o.type:this.data.order_time;var s=a.api_root+"User/get_index_list",d=t.data.tory_list;d=[];var r=[];e.POST(s,{params:n,success:function(a){if("success"==a.data.status){0==a.data.info.length&&t.setData({load:!0});for(var e=0;e<a.data.info.length;e++){d.push(a.data.info[e]),a.data.info[e].study_content=t.parseEmoji(a.data.info[e].study_content);for(var i=0;i<a.data.info[e].study_content.length;i++)a.data.info[e].study_content[i].content=a.data.info[e].study_content[i].content.replace(/\u0020/g,"&nbsp;");r.push(!1)}var n,o;if(""!=t.data.dataListpage){for(var s=t.data.tory_list,c=0;c<d.length;c++)if(t.data.tory_list[t.data.dataListindex].id===d[c].id){s[t.data.dataListindex].study_heat=d[c].study_heat,s[t.data.dataListindex].info_zan_count_this=d[c].info_zan_count_this,s[t.data.dataListindex].study_repount=d[c].study_repount;break}n=s,o=t.data.isVideo}else t.data.page>1?(n=t.data.tory_list.concat(d),o=t.data.isVideo.concat(r)):(n=d,o=r);t.setData({tory_list:n,isOk:!0,version:a.data.version,isVideo:o,dataListpage:""}),wx.hideLoading()}},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},set_trailing:function(){this.setData({guanzhu:!0})},hideModal:function(){this.setData({guanzhu:!1,check_phone:!1,purchase_paper_mod:!1})},get_gz_text:function(t){this.setData({get_gz_text:t.detail.value})},get_gz_input:function(t){this.setData({get_gz_input:t.detail.value})},add_trailing:function(){var t=this,n=a.getCache("userinfo"),o=new Object,s=t.data.getInfo;if(o.token=a.globalData.token,o.openid=a.globalData.openid,o.uid=n.uid,o.much_id=a.siteInfo.uniacid,o.tory_id=this.data.id,o.is_trailing=1==s.is_trailing?1:0,o.trailing_type="tab1"==this.data.set_guanzhu?0:1,o.trailing_text="tab1"==this.data.set_guanzhu?this.data.get_gz_text:this.data.get_gz_input,1!=t.data.guanzhu||o.trailing_text){var d=a.api_root+"User/set_user_trailing";e.POST(d,{params:o,success:function(a){t.hideModal(),"success"==a.data.status&&(s.is_trailing=1!=s.is_trailing,t.setData({getInfo:s})),i({content:a.data.msg}),t.setData({get_gz_text:"",get_gz_input:""})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})}else i({content:"内容不能为空"})},get_tory_info:function(){var t=this,i=a.getCache("userinfo"),n=new Object;n.token=a.globalData.token,n.openid=a.globalData.openid,n.id=this.data.id,n.uid=i.uid,n.much_id=a.siteInfo.uniacid;var s=a.api_root+"User/get_tory_info";e.POST(s,{params:n,success:function(a){var e;e=o.replaceSpecialChar(a.data.info.realm_name),a.data.info.realm_name=e,"success"==a.data.status&&t.setData({getInfo:a.data.info,title:a.data.info.realm_name}),wx.setNavigationBarTitle({title:a.data.info.realm_name+"聊天"}),t.setData({sid:t.data.id})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},plus:function(){var t=this;0==t.data.isPopping?(t.popp(),t.setData({isPopping:!0})):1==t.data.isPopping&&(t.takeback(),t.setData({isPopping:!1}))},popp:function(){var t=wx.createAnimation({duration:500,timingFunction:"ease-out"}),a=wx.createAnimation({duration:500,timingFunction:"ease-out"}),e=wx.createAnimation({duration:500,timingFunction:"ease-out"}),i=wx.createAnimation({duration:500,timingFunction:"ease-out"}),n=wx.createAnimation({duration:500,timingFunction:"ease-out"}),o=wx.createAnimation({duration:500,timingFunction:"ease-out"});t.rotateZ(225).step(),a.translate(90,-105).rotateZ(360).opacity(1).height("60px").width("60px").step(),e.translate(-10,-105).rotateZ(360).opacity(1).height("60px").width("60px").step(),i.translate(-110,-105).rotateZ(360).opacity(1).height("60px").width("60px").step(),0==this.data.version&&o.translate(180,-105).rotateZ(360).opacity(1).height("65px").width("65px").step(),n.backgroundColor("#F7F9FA").height(190).step(),this.setData({animPlus:t.export(),animCollect:a.export(),animTranspond:e.export(),animInput:i.export(),animationM:o.export(),animBack:n.export()})},takeback:function(){var t=wx.createAnimation({duration:500,timingFunction:"ease-out"}),a=wx.createAnimation({duration:500,timingFunction:"ease-out"}),e=wx.createAnimation({duration:500,timingFunction:"ease-out"}),i=wx.createAnimation({duration:500,timingFunction:"ease-out"}),n=wx.createAnimation({duration:500,timingFunction:"ease-out"}),o=wx.createAnimation({duration:500,timingFunction:"ease-out"});t.rotateZ(0).step(),a.translate(0,0).rotateZ(0).opacity(0).height("0rpx").width("0rpx").step(),e.translate(0,0).rotateZ(0).opacity(0).height("0rpx").width("0rpx").step(),i.translate(0,0).rotateZ(0).opacity(0).height("0rpx").width("0rpx").step(),o.translate(0,0).rotateZ(0).opacity(0).height("0rpx").width("0rpx").step(),n.backgroundColor("transparent").height(45).step(),this.setData({animPlus:t.export(),animCollect:a.export(),animTranspond:e.export(),animInput:i.export(),animationM:o.export(),animBack:n.export()})},play:function(t){for(var a=this,e=this.data.tory_list,i=0;i<e.length;i++)e[i].is_voice=!1;this.setData({tory_list:e});var o=t.currentTarget.dataset.key;n.src=t.currentTarget.dataset.vo,n.play(),e[o].is_voice=!0,this.setData({tory_list:e,tory_list_index:o}),n.onEnded((function(t){e[o].is_voice=!1,a.setData({tory_list:e})}))},add_top_zan:function(t){var n=t.currentTarget.dataset.id,o=t.currentTarget.dataset.key,s=this,d=a.getCache("userinfo"),r=new Object;r.token=a.globalData.token,r.openid=a.globalData.openid,r.id=n,r.uid=d.uid,r.much_id=a.siteInfo.uniacid,r.jid=s.data.id,r.zan_type=1==this.data.top_list[o].is_info_zan?1:0;var c=s.data.top_list;wx.vibrateShort(),0==c[o].is_info_zan?c[o].is_info_zan=!0:c[o].is_info_zan=!1,s.setData({top_list:c}),s.rotate3d_top(o),r.applaud_type=0;var u=a.api_root+"User/add_user_zan";e.POST(u,{params:r,success:function(t){var a=s.data.top_list;"success"==t.data.status?(a[o].info_zan_count=t.data.info_zan_count,s.setData({top_list:a})):i({content:t.data.msg}),"账户未授权!"==t.data.msg&&wx.navigateTo({url:"/pages/author/index?type=2&id="+s.data.sid})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},add_zan:function(n){var o=n.currentTarget.dataset.id,s=n.currentTarget.dataset.key,d=a.getCache("userinfo"),r=this,c=new Object;c.token=a.globalData.token,c.openid=a.globalData.openid,c.id=o,c.uid=d.uid,c.much_id=a.siteInfo.uniacid,c.jid=r.data.id,c.zan_type=1==this.data.tory_list[s].is_info_zan?1:0;var u,l,p=r.data.tory_list,_="tory_list["+s+"].is_info_zan",h="tory_list["+s+"].info_zan_count_this";wx.vibrateShort(),0==p[s].is_info_zan?this.setData((t(u={},_,!0),t(u,h,p[s].info_zan_count_this+1),u)):this.setData((t(l={},_,!1),t(l,h,p[s].info_zan_count_this-1),l)),r.rotate3d(s),c.applaud_type=0;var g=a.api_root+"User/add_user_zan";e.POST(g,{params:c,success:function(t){var a=r.data.tory_list;"success"==t.data.status?(a[s].info_zan_count=t.data.info_zan_count,r.setData({tory_list:a})):i({content:t.data.msg}),t.data.num&&wx.showToast({title:"点赞成功，获得"+t.data.num+"积分",icon:"none",duration:2e3})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},stop:function(t){n.stop();var a=t.currentTarget.dataset.key,e=this.data.tory_list;e[a].is_voice=!1,this.setData({tory_list:e})},previewImage:function(t){var a=t.target.dataset.src,e=t.target.dataset.id;wx.previewImage({current:a,urls:this.data.tory_list[e].image_part})},onPullDownRefresh:function(){setTimeout((function(){wx.hideNavigationBarLoading(),wx.stopPullDownRefresh()}),1500),this.setData({page:1,tory_list:[]}),this.add_trailing_list()},onReachBottom:function(){this.setData({page:this.data.page+1}),this.add_trailing_list()},rotate3d_top:function(t){var a=this,e=a.data.top_list,i=wx.createAnimation({duration:300,timingFunction:"ease"});(a.animation_zan=i).rotate3d(0,1,0,180).step(),e[t].animationData_zan=i.export(),a.setData({top_list:e}),setTimeout((function(){var e=a.data.top_list;i.rotate3d(0,1,0,0).step(),e[t].animationData_zan=i.export(),a.setData({top_list:e})}),100)},rotate3d:function(t){var a=this,e=a.data.tory_list,i=wx.createAnimation({duration:300,timingFunction:"ease"});(a.animation_zan=i).rotate3d(0,1,0,180).step(),e[t].animationData_zan=i.export(),a.setData({tory_list:e}),setTimeout((function(){var e=a.data.tory_list;i.rotate3d(0,1,0,0).step(),e[t].animationData_zan=i.export(),a.setData({tory_list:e})}),100)},check_login:function(){var t="";wx.checkSession({success:function(){},fail:function(){wx.login({success:function(n){if(n.code){var o=a.api_root+"Login/index",s=new Object;s.code=n.code,s.much_id=a.siteInfo.uniacid,e.POST(o,{params:s,success:function(e){if(0==e.data.code){if(e.data.info.errcode)return i({content:"获取用户信息失败"}),!1;e.data.info.openid,t=e.data.info.session_key;var n=a.getCache("userinfo");n.sessionKey=t,a.setCache("userinfo",n)}}})}else i({content:"获取用户信息失败"})}})}})},_navback:function(){var t=getCurrentPages();t[t.length-1],t[t.length-2],1!=t.length?wx.navigateBack():this._backhome()},_backhome:function(){wx.reLaunch({url:"/pages/index/index"})},onShareAppMessage:function(t){if("button"===t.from){var i=a.api_root+"User/share",n=new Object,o=wx.getStorageSync("openId");n.paper_id=t.target.dataset.id,n.much_id=a.siteInfo.uniacid,n.openid=o,n.jid=this.data.id,n.token=a.globalData.token,e.POST(i,{params:n,success:function(t){t.data.num&&wx.showToast({title:"转发成功，获得"+t.data.num+"积分",icon:"none",duration:3e3})}})}return{title:this.data.getInfo.realm_name+"聊天",path:"/pages/packageA/article/index?id="+t.target.dataset.id+"&type="+t.target.dataset.type+"&jid="+this.data.id,success:function(t){}}},bindImage:function(t){for(var a=t.currentTarget.dataset.index,e=this.data.isVideo,i=0;i<e.length;i++)i===a?e[a]=!0:e[i]=!1;this.setData({isVideo:e})}});
},{isPage:true,isComponent:true,currentFile:'pages/packageA/clubcircle_info/index.js'});require("pages/packageA/clubcircle_info/index.js");$gwx0_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_6 || [];
function gz$gwx0_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showBtrue']])
Z([[2,'==='],[[7],[3,'showBtrue']],[1,false]])
Z([3,'dataListindex'])
Z([[7],[3,'tory_list']])
Z([3,'t_index'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'study_type']],[1,0]])
Z([3,'weui-cells weui-cells_after-title'])
Z([3,'margin-bottom:10rpx;'])
Z([3,'weui-cell'])
Z([3,'font-size:15px;'])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'gender']],[1,1]],[[2,'=='],[[6],[[7],[3,'item']],[3,'gender']],[1,0]]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'gender']],[1,2]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'red']],[1,1]],[[2,'=='],[[7],[3,'version']],[1,0]]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'is_buy']],[1,1]],[[2,'=='],[[7],[3,'version']],[1,0]]])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'!='],[[6],[[7],[3,'item']],[3,'is_buy']],[1,1]],[[2,'=='],[[6],[[7],[3,'item']],[3,'purchase']],[1,1]]],[[2,'=='],[[6],[[7],[3,'item']],[3,'user_id']],[[7],[3,'uid']]]],[[2,'=='],[[7],[3,'this_da_qq']],[1,1]]],[[2,'=='],[[7],[3,'this_xiao_qq']],[1,1]]],[[2,'=='],[[7],[3,'admin']],[1,1]]])
Z([3,'indexs'])
Z([[7],[3,'dataListindex']])
Z([3,'none'])
Z([a,[3,'/pages/packageA/showOff_article/index?id\x3d'],[[6],[[7],[3,'item']],[3,'id']],[3,'\x26type\x3d0']])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'study_content']],[1,'']])
Z([3,'display:flex;flex-wrap:wrap;'])
Z([[6],[[7],[3,'item']],[3,'study_title']])
Z([3,'*this'])
Z([a,[3,'height:'],[[7],[3,'lineHeight']],[3,'px']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,2]])
Z([[6],[[7],[3,'item']],[3,'study_content']])
Z(z[22])
Z([a,z[23][1],z[23][2],z[23][3]])
Z(z[24])
Z(z[25])
Z([3,'overflow:hidden'])
Z([3,'img_index'])
Z([3,'img'])
Z([[6],[[7],[3,'item']],[3,'image_part']])
Z([3,'img_list'])
Z([[2,'&&'],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'image_part']],[3,'length']],[1,1]],[[2,'!='],[[7],[3,'img']],[1,'']]])
Z(z[32])
Z(z[33])
Z(z[34])
Z(z[35])
Z([[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'image_part']],[3,'length']],[1,2]])
Z([3,'width:47%;float:left;text-align:center;padding-left:8px;'])
Z([[2,'=='],[[7],[3,'img_index']],[1,0]])
Z([[2,'=='],[[7],[3,'img_index']],[1,1]])
Z(z[32])
Z(z[33])
Z(z[34])
Z(z[35])
Z([[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'image_part']],[3,'length']],[1,3]])
Z(z[43])
Z(z[44])
Z([[2,'=='],[[7],[3,'img_index']],[1,2]])
Z(z[32])
Z(z[33])
Z(z[34])
Z(z[35])
Z([[2,'&&'],[[2,'>='],[[6],[[6],[[7],[3,'item']],[3,'image_part']],[3,'length']],[1,4]],[[2,'<'],[[6],[[6],[[7],[3,'item']],[3,'image_part']],[3,'length']],[1,9]]])
Z(z[43])
Z(z[44])
Z(z[52])
Z([[2,'=='],[[7],[3,'img_index']],[1,3]])
Z(z[32])
Z(z[33])
Z(z[34])
Z(z[35])
Z([[2,'>='],[[6],[[6],[[7],[3,'item']],[3,'image_part']],[3,'length']],[1,9]])
Z([[2,'!='],[[6],[[7],[3,'item']],[3,'address_name']],[1,null]])
Z([3,'weui-flex'])
Z([3,'padding-bottom:10px;padding-top:10px;'])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'topping_time']],[1,0]],[[2,'=='],[[7],[3,'actions_name']],[1,'按发帖时间']]])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'is_buy']],[1,1]],[1,''],[1,'add_zan']])
Z(z[18][2])
Z(z[16])
Z(z[17])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'is_info_zan']],[1,false]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'is_info_zan']],[1,true]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'study_type']],[1,2]])
Z(z[6])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[14])
Z(z[15])
Z(z[16])
Z(z[17])
Z([a,z[18][1],z[18][2],[3,'\x26type\x3d2']])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z([a,z[23][1],z[23][2],z[23][3]])
Z(z[24])
Z(z[25])
Z(z[26])
Z(z[22])
Z([a,z[23][1],z[23][2],z[23][3]])
Z(z[24])
Z(z[25])
Z(z[14])
Z(z[8])
Z([3,'overflow:hidden;width:91%;margin:0 auto;position:relative;'])
Z([[2,'!'],[[6],[[7],[3,'isVideo']],[[7],[3,'dataListindex']]]])
Z(z[105])
Z([[6],[[7],[3,'isVideo']],[[7],[3,'dataListindex']]])
Z(z[67])
Z(z[68])
Z(z[69])
Z(z[70])
Z(z[71])
Z(z[18][2])
Z(z[16])
Z(z[17])
Z([3,'padding-top:2px;'])
Z(z[75])
Z(z[76])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'getInfo']],[3,'attention']],[1,1]],[[2,'=='],[[6],[[7],[3,'getInfo']],[3,'is_trailing']],[1,true]]])
Z([[2,'=='],[[7],[3,'version']],[1,0]])
Z(z[120])
Z([3,'toast'])
Z([[7],[3,'actions']])
Z([3,'handleCancel1'])
Z([3,'handleClickItem1'])
Z([[7],[3,'visible']])
Z([3,'deleteEmoji'])
Z([3,'insertEmoji'])
Z([3,'submit'])
Z([3,'mp-emoji'])
Z([[7],[3,'emojiSource']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_6=true;
var x=['./pages/packageA/showOff/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_6_1()
var oXV=_v()
_(r,oXV)
if(_oz(z,0,e,s,gg)){oXV.wxVkey=1
}
var lYV=_v()
_(r,lYV)
if(_oz(z,1,e,s,gg)){lYV.wxVkey=1
var aZV=_n('view')
var b3V=_v()
_(aZV,b3V)
var o4V=function(o6V,x5V,f7V,gg){
var h9V=_v()
_(f7V,h9V)
if(_oz(z,5,o6V,x5V,gg)){h9V.wxVkey=1
var cAW=_mz(z,'view',['class',6,'style',1],[],o6V,x5V,gg)
var aDW=_n('view')
_rz(z,aDW,'class',8,o6V,x5V,gg)
var bGW=_n('view')
_rz(z,bGW,'style',9,o6V,x5V,gg)
var oHW=_v()
_(bGW,oHW)
if(_oz(z,10,o6V,x5V,gg)){oHW.wxVkey=1
}
var xIW=_v()
_(bGW,xIW)
if(_oz(z,11,o6V,x5V,gg)){xIW.wxVkey=1
}
oHW.wxXCkey=1
xIW.wxXCkey=1
_(aDW,bGW)
var tEW=_v()
_(aDW,tEW)
if(_oz(z,12,o6V,x5V,gg)){tEW.wxVkey=1
}
var eFW=_v()
_(aDW,eFW)
if(_oz(z,13,o6V,x5V,gg)){eFW.wxVkey=1
}
tEW.wxXCkey=1
eFW.wxXCkey=1
_(cAW,aDW)
var oBW=_v()
_(cAW,oBW)
if(_oz(z,14,o6V,x5V,gg)){oBW.wxVkey=1
var oJW=_mz(z,'navigator',['bindtap',15,'data-index',1,'hoverClass',2,'url',3],[],o6V,x5V,gg)
var fKW=_v()
_(oJW,fKW)
if(_oz(z,19,o6V,x5V,gg)){fKW.wxVkey=1
var cLW=_n('view')
_rz(z,cLW,'style',20,o6V,x5V,gg)
var hMW=_v()
_(cLW,hMW)
var oNW=function(oPW,cOW,lQW,gg){
var tSW=_v()
_(lQW,tSW)
if(_oz(z,24,oPW,cOW,gg)){tSW.wxVkey=1
}
var eTW=_v()
_(lQW,eTW)
if(_oz(z,25,oPW,cOW,gg)){eTW.wxVkey=1
}
tSW.wxXCkey=1
eTW.wxXCkey=1
return lQW
}
hMW.wxXCkey=2
_2z(z,21,oNW,o6V,x5V,gg,hMW,'item','index','*this')
var bUW=_v()
_(cLW,bUW)
var oVW=function(oXW,xWW,fYW,gg){
var h1W=_v()
_(fYW,h1W)
if(_oz(z,29,oXW,xWW,gg)){h1W.wxVkey=1
}
var o2W=_v()
_(fYW,o2W)
if(_oz(z,30,oXW,xWW,gg)){o2W.wxVkey=1
}
h1W.wxXCkey=1
o2W.wxXCkey=1
return fYW
}
bUW.wxXCkey=2
_2z(z,26,oVW,o6V,x5V,gg,bUW,'item','index','*this')
_(fKW,cLW)
}
var c3W=_n('view')
_rz(z,c3W,'style',31,o6V,x5V,gg)
var o4W=_v()
_(c3W,o4W)
var l5W=function(t7W,a6W,e8W,gg){
var o0W=_v()
_(e8W,o0W)
if(_oz(z,36,t7W,a6W,gg)){o0W.wxVkey=1
}
o0W.wxXCkey=1
return e8W
}
o4W.wxXCkey=2
_2z(z,34,l5W,o6V,x5V,gg,o4W,'img','img_index','img_list')
var xAX=_v()
_(c3W,xAX)
var oBX=function(cDX,fCX,hEX,gg){
var cGX=_v()
_(hEX,cGX)
if(_oz(z,41,cDX,fCX,gg)){cGX.wxVkey=1
var oHX=_n('view')
_rz(z,oHX,'style',42,cDX,fCX,gg)
var lIX=_v()
_(oHX,lIX)
if(_oz(z,43,cDX,fCX,gg)){lIX.wxVkey=1
}
var aJX=_v()
_(oHX,aJX)
if(_oz(z,44,cDX,fCX,gg)){aJX.wxVkey=1
}
lIX.wxXCkey=1
aJX.wxXCkey=1
_(cGX,oHX)
}
cGX.wxXCkey=1
return hEX
}
xAX.wxXCkey=2
_2z(z,39,oBX,o6V,x5V,gg,xAX,'img','img_index','img_list')
var tKX=_v()
_(c3W,tKX)
var eLX=function(oNX,bMX,xOX,gg){
var fQX=_v()
_(xOX,fQX)
if(_oz(z,49,oNX,bMX,gg)){fQX.wxVkey=1
var cRX=_v()
_(fQX,cRX)
if(_oz(z,50,oNX,bMX,gg)){cRX.wxVkey=1
}
var hSX=_v()
_(fQX,hSX)
if(_oz(z,51,oNX,bMX,gg)){hSX.wxVkey=1
}
var oTX=_v()
_(fQX,oTX)
if(_oz(z,52,oNX,bMX,gg)){oTX.wxVkey=1
}
cRX.wxXCkey=1
hSX.wxXCkey=1
oTX.wxXCkey=1
}
fQX.wxXCkey=1
return xOX
}
tKX.wxXCkey=2
_2z(z,47,eLX,o6V,x5V,gg,tKX,'img','img_index','img_list')
var cUX=_v()
_(c3W,cUX)
var oVX=function(aXX,lWX,tYX,gg){
var b1X=_v()
_(tYX,b1X)
if(_oz(z,57,aXX,lWX,gg)){b1X.wxVkey=1
var o2X=_v()
_(b1X,o2X)
if(_oz(z,58,aXX,lWX,gg)){o2X.wxVkey=1
}
var x3X=_v()
_(b1X,x3X)
if(_oz(z,59,aXX,lWX,gg)){x3X.wxVkey=1
}
var o4X=_v()
_(b1X,o4X)
if(_oz(z,60,aXX,lWX,gg)){o4X.wxVkey=1
}
var f5X=_v()
_(b1X,f5X)
if(_oz(z,61,aXX,lWX,gg)){f5X.wxVkey=1
}
o2X.wxXCkey=1
x3X.wxXCkey=1
o4X.wxXCkey=1
f5X.wxXCkey=1
}
b1X.wxXCkey=1
return tYX
}
cUX.wxXCkey=2
_2z(z,55,oVX,o6V,x5V,gg,cUX,'img','img_index','img_list')
var c6X=_v()
_(c3W,c6X)
var h7X=function(c9X,o8X,o0X,gg){
var aBY=_v()
_(o0X,aBY)
if(_oz(z,66,c9X,o8X,gg)){aBY.wxVkey=1
}
aBY.wxXCkey=1
return o0X
}
c6X.wxXCkey=2
_2z(z,64,h7X,o6V,x5V,gg,c6X,'img','img_index','img_list')
_(oJW,c3W)
fKW.wxXCkey=1
_(oBW,oJW)
}
var lCW=_v()
_(cAW,lCW)
if(_oz(z,67,o6V,x5V,gg)){lCW.wxVkey=1
}
var tCY=_mz(z,'view',['class',68,'style',1],[],o6V,x5V,gg)
var eDY=_v()
_(tCY,eDY)
if(_oz(z,70,o6V,x5V,gg)){eDY.wxVkey=1
}
var bEY=_mz(z,'button',['bindtap',71,'data-id',1,'data-key',2,'hoverClass',3],[],o6V,x5V,gg)
var oFY=_v()
_(bEY,oFY)
if(_oz(z,75,o6V,x5V,gg)){oFY.wxVkey=1
}
var xGY=_v()
_(bEY,xGY)
if(_oz(z,76,o6V,x5V,gg)){xGY.wxVkey=1
}
oFY.wxXCkey=1
xGY.wxXCkey=1
_(tCY,bEY)
eDY.wxXCkey=1
_(cAW,tCY)
oBW.wxXCkey=1
lCW.wxXCkey=1
_(h9V,cAW)
}
var o0V=_v()
_(f7V,o0V)
if(_oz(z,77,o6V,x5V,gg)){o0V.wxVkey=1
var oHY=_n('view')
_rz(z,oHY,'class',78,o6V,x5V,gg)
var oLY=_n('view')
_rz(z,oLY,'class',79,o6V,x5V,gg)
var lOY=_n('view')
_rz(z,lOY,'style',80,o6V,x5V,gg)
var aPY=_v()
_(lOY,aPY)
if(_oz(z,81,o6V,x5V,gg)){aPY.wxVkey=1
}
var tQY=_v()
_(lOY,tQY)
if(_oz(z,82,o6V,x5V,gg)){tQY.wxVkey=1
}
aPY.wxXCkey=1
tQY.wxXCkey=1
_(oLY,lOY)
var cMY=_v()
_(oLY,cMY)
if(_oz(z,83,o6V,x5V,gg)){cMY.wxVkey=1
}
var oNY=_v()
_(oLY,oNY)
if(_oz(z,84,o6V,x5V,gg)){oNY.wxVkey=1
}
cMY.wxXCkey=1
oNY.wxXCkey=1
_(oHY,oLY)
var fIY=_v()
_(oHY,fIY)
if(_oz(z,85,o6V,x5V,gg)){fIY.wxVkey=1
var eRY=_mz(z,'navigator',['bindtap',86,'data-index',1,'hoverClass',2,'url',3],[],o6V,x5V,gg)
var bSY=_v()
_(eRY,bSY)
if(_oz(z,90,o6V,x5V,gg)){bSY.wxVkey=1
var oTY=_n('view')
_rz(z,oTY,'style',91,o6V,x5V,gg)
var xUY=_v()
_(oTY,xUY)
var oVY=function(cXY,fWY,hYY,gg){
var c1Y=_v()
_(hYY,c1Y)
if(_oz(z,95,cXY,fWY,gg)){c1Y.wxVkey=1
}
var o2Y=_v()
_(hYY,o2Y)
if(_oz(z,96,cXY,fWY,gg)){o2Y.wxVkey=1
}
c1Y.wxXCkey=1
o2Y.wxXCkey=1
return hYY
}
xUY.wxXCkey=2
_2z(z,92,oVY,o6V,x5V,gg,xUY,'item','index','*this')
var l3Y=_v()
_(oTY,l3Y)
var a4Y=function(e6Y,t5Y,b7Y,gg){
var x9Y=_v()
_(b7Y,x9Y)
if(_oz(z,100,e6Y,t5Y,gg)){x9Y.wxVkey=1
}
var o0Y=_v()
_(b7Y,o0Y)
if(_oz(z,101,e6Y,t5Y,gg)){o0Y.wxVkey=1
}
x9Y.wxXCkey=1
o0Y.wxXCkey=1
return b7Y
}
l3Y.wxXCkey=2
_2z(z,97,a4Y,o6V,x5V,gg,l3Y,'item','index','*this')
_(bSY,oTY)
}
bSY.wxXCkey=1
_(fIY,eRY)
}
var cJY=_v()
_(oHY,cJY)
if(_oz(z,102,o6V,x5V,gg)){cJY.wxVkey=1
var fAZ=_mz(z,'view',['class',103,'style',1],[],o6V,x5V,gg)
var cBZ=_v()
_(fAZ,cBZ)
if(_oz(z,105,o6V,x5V,gg)){cBZ.wxVkey=1
}
var hCZ=_v()
_(fAZ,hCZ)
if(_oz(z,106,o6V,x5V,gg)){hCZ.wxVkey=1
}
var oDZ=_v()
_(fAZ,oDZ)
if(_oz(z,107,o6V,x5V,gg)){oDZ.wxVkey=1
}
cBZ.wxXCkey=1
hCZ.wxXCkey=1
oDZ.wxXCkey=1
_(cJY,fAZ)
}
var hKY=_v()
_(oHY,hKY)
if(_oz(z,108,o6V,x5V,gg)){hKY.wxVkey=1
}
var cEZ=_mz(z,'view',['class',109,'style',1],[],o6V,x5V,gg)
var oFZ=_v()
_(cEZ,oFZ)
if(_oz(z,111,o6V,x5V,gg)){oFZ.wxVkey=1
}
var lGZ=_mz(z,'button',['bindtap',112,'data-id',1,'data-key',2,'hoverClass',3,'style',4],[],o6V,x5V,gg)
var aHZ=_v()
_(lGZ,aHZ)
if(_oz(z,117,o6V,x5V,gg)){aHZ.wxVkey=1
}
var tIZ=_v()
_(lGZ,tIZ)
if(_oz(z,118,o6V,x5V,gg)){tIZ.wxVkey=1
}
aHZ.wxXCkey=1
tIZ.wxXCkey=1
_(cEZ,lGZ)
oFZ.wxXCkey=1
_(oHY,cEZ)
fIY.wxXCkey=1
cJY.wxXCkey=1
hKY.wxXCkey=1
_(o0V,oHY)
}
h9V.wxXCkey=1
o0V.wxXCkey=1
return f7V
}
b3V.wxXCkey=2
_2z(z,3,o4V,e,s,gg,b3V,'item','dataListindex','t_index')
var t1V=_v()
_(aZV,t1V)
if(_oz(z,119,e,s,gg)){t1V.wxVkey=1
var eJZ=_v()
_(t1V,eJZ)
if(_oz(z,120,e,s,gg)){eJZ.wxVkey=1
}
eJZ.wxXCkey=1
}
var e2V=_v()
_(aZV,e2V)
if(_oz(z,121,e,s,gg)){e2V.wxVkey=1
}
var bKZ=_n('i-toast')
_rz(z,bKZ,'id',122,e,s,gg)
_(aZV,bKZ)
var oLZ=_mz(z,'i-action-sheet',['showCancel',-1,'actions',123,'bind:cancel',1,'bind:click',2,'visible',3],[],e,s,gg)
_(aZV,oLZ)
t1V.wxXCkey=1
e2V.wxXCkey=1
_(lYV,aZV)
}
var xMZ=_mz(z,'mp-emoji',['catchdelemoji',127,'catchinsertemoji',1,'catchsend',2,'class',3,'source',4],[],e,s,gg)
_(r,xMZ)
oXV.wxXCkey=1
lYV.wxXCkey=1
lYV.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/packageA/showOff/index.wxml'] = [$gwx0_XC_6, './pages/packageA/showOff/index.wxml'];else __wxAppCode__['pages/packageA/showOff/index.wxml'] = $gwx0_XC_6( './pages/packageA/showOff/index.wxml' );
	;__wxRoute = "pages/packageA/showOff/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/packageA/showOff/index.js";define("pages/packageA/showOff/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t,a,e){return a in t?Object.defineProperty(t,a,{value:e,enumerable:!0,configurable:!0,writable:!0}):t[a]=e,t}var a=getApp(),e=require("../../../utils/http"),i=require("../../../dist/base/index").$Toast,n=wx.createInnerAudioContext();Page({data:{uid:0,user_info:{},visible:!1,actions_name:"按发帖时间",actions:[{name:"按发帖时间",type:"fatie"},{name:"按最后回帖时间",type:"huifu"}],show:!0,isIpx:a.globalData.isIpx,title:"",getInfo:[],tory_list:[],huifu:!1,animationData:{},current:"tab1",isPopping:!1,animPlus:{},animCollect:{},animTranspond:{},animInput:{},animBack:{},page:1,top_list:[],load:!1,version:0,admin:0,openid:"",showBtrue:!1,isVideo:[],lineHeight:24,active:"1",tg:"1",dataListindex:"",dataListpage:""},guanzhu:function(t){var i=this,n=wx.getStorageSync("openId"),o=a.api_root+"User/checkoutgz";e.POST(o,{params:{user_id:t.currentTarget.dataset.id,much_id:a.siteInfo.uniacid,openid:n,token:a.globalData.token},success:function(t){i.setData({page:1,tory_list:[]}),"1"===i.data.tg?i.add_trailing_list():i.add_guanzhu_list()}})},quxiao:function(t){var i=this,n=wx.getStorageSync("openId"),o=a.api_root+"User/checkoutqgz";e.POST(o,{params:{user_id:t.currentTarget.dataset.id,much_id:a.siteInfo.uniacid,openid:n,token:a.globalData.token},success:function(t){i.setData({page:1,tory_list:[]}),"1"===i.data.tg?i.add_trailing_list():i.add_guanzhu_list()}})},nav:function(t){this.setData({active:t.currentTarget.dataset.active}),"1"===this.data.active?(this.setData({page:1,tg:"1"}),this.add_trailing_list()):"2"===this.data.active&&(this.setData({page:1,tg:"2"}),this.add_guanzhu_list())},add_guanzhu_list:function(){wx.showLoading({title:"加载中"});var t=this,i=a.getCache("userinfo"),n=new Object;t.data.getInfo,n.token=a.globalData.token,n.openid=a.globalData.openid,n.uid=i.uid,n.much_id=a.siteInfo.uniacid,n.index_page=t.data.page,n.version=a.version,n.is_guanzhu=1;var o=a.getCache("order_actions_o");n.order_time=o?o.type:t.data.order_time;var s=a.globalData.url+"tp-base/api/User/get_index_listall",d=t.data.tory_list;d=[];var r=[];e.GET(s,{params:n,success:function(a){if("success"==a.data.status){0==a.data.info.length&&t.setData({load:!0});for(var e=0;e<a.data.info.length;e++){d.push(a.data.info[e]),a.data.info[e].study_content=t.parseEmoji(a.data.info[e].study_content);for(var i=0;i<a.data.info[e].study_content.length;i++)a.data.info[e].study_content[i].content=a.data.info[e].study_content[i].content.replace(/\u0020/g,"&nbsp;");r.push(!1)}var n,o;t.data.page>1?(n=t.data.tory_list.concat(d),o=t.data.isVideo.concat(r)):(n=d,o=r),t.setData({tory_list:n,version:a.data.version,isVideo:o}),wx.hideLoading()}},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},onLoad:function(t){var i;this.setData({height:a.globalData.height,design:a.globalData.design,id:t.id,page:1}),0!=this.data.show&&(this.setData({page:1,tory_list:[]}),(i=a.getCache("order_actions_o"))?this.setData({actions_name:i.name}):((i=new Object).type="fatie",i.name="按发帖时间",a.setCache("order_actions_o",i)));t=a.api_root+"User/get_authority";e.POST(t,{params:{much_id:"2",openid:a.globalData.openid,token:a.globalData.token},success:function(t){a.globalData.copyright=t.data}});var n=this.selectComponent(".mp-emoji");this.emojiNames=n.getEmojiNames(),this.parseEmoji=n.parseEmoji},get_user_info:function(){var t=a.api_root+"User/get_user_info",i=this,n=(a.getCache("userinfo"),new Object);n.token=a.globalData.token,n.openid=a.globalData.openid,e.POST(t,{params:n,success:function(t){"success"==t.data.status&&i.setData({user_info:t.data.info})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},handleCancel:function(t){t.currentTarget.dataset.user_id,this.data.actions1,this.data.info,this.setData({visible:!0})},handleCancel1:function(){this.setData({visible:!1})},handleClickItem1:function(t){var e=t.detail.index,i=this.data.actions[e];this.setData({visible:!1,order_time:i.type,actions_name:i.name});var n=new Object;n.type=i.type,n.name=i.name,a.setCache("order_actions_o",n);a.getCache("order_actions_o");this.add_trailing_list()},get_login_get:function(){var t=this;wx.login({success:function(i){var n=i.code;wx.getUserInfo({success:function(i){var o=i.userInfo,s=i.iv,d=i.encryptedData,r={code:n,avatarUrl:i.userInfo.avatarUrl,nickName:i.userInfo.nickName,gender:i.userInfo.gender,province:i.userInfo.province,city:i.userInfo.city};wx.request({url:a.globalData.url+"tp-base/api/login",method:"post",data:r,header:{"content-type":"application/json"},success:function(i){wx.setStorageSync("openId",i.data.openid),t.setData({openid:i.data.openid}),a.updateUserInfo(i,s,d);var n=new Object;n.wx_openid=i.data.openid,n.userInfo=o,n.uniacid=a.siteInfo.uniacid,n.iv=s,n.encryptedData=d,n.skey=i.data.session_key,e.POST(a.api_root+"Login/do_login",{params:n,success:function(e){a.globalData.token=e.data.token,a.globalData.openid=i.data.openid;e=a.getCache("userinfo");t.setData({isPopping:!1,copyright:a.globalData.copyright,uid:e.uid}),t.check_login(),t.takeback(),t.get_diy(),t.get_user_info(),t.get_qq_info(),"1"===t.data.tg?t.add_trailing_list():t.add_guanzhu_list()}})}})}})}})},onShow:function(){var t=this;wx.getSetting({success:function(a){a.authSetting["scope.userInfo"]?(t.setData({showBtrue:!1}),t.get_login_get()):t.setData({showBtrue:!0})}})},indexs:function(t){var a=t.currentTarget.dataset.index+"";this.setData({dataListindex:a,dataListpage:""!=a?Math.ceil((a-0+1)/15):""})},zaiyici:function(){this.onShow()},get_qq_info:function(){var t=a.api_root+"User/get_qq_info",i=this,n=(a.getCache("userinfo"),new Object);n.token=a.globalData.token,n.openid=a.globalData.openid,n.much_id=a.siteInfo.uniacid,n.id=this.data.id,e.POST(t,{params:n,success:function(t){"success"==t.data.status&&i.setData({this_da_qq:t.data.info.this_da_qq,this_xiao_qq:t.data.info.this_xiao_qq})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},nav_add:function(t){this.setData({copyright:a.globalData.copyright});var e=t.currentTarget.dataset.k,n=this.data.diy;if(1!=this.data.copyright.force_phone_arbor||this.data.user_info.user_phone||0!=this.data.version){if("tuwen"==e&&wx.navigateTo({url:"/pages/packageA/addShowOff/index?type=0&fa_class="+this.data.getInfo.id+"&name=&sid="+this.data.getInfo.sid}),"tuya"==e)if(1==n.user_vip.graffiti_member){if(1!=n.vip)return void i({content:"VIP专属"});wx.navigateTo({url:"/pages/packageA/canvas/index?type=0&fa_class="+this.data.getInfo.id+"&name=&sid="+this.data.getInfo.sid})}else wx.navigateTo({url:"/pages/packageA/canvas/index?type=0&fa_class="+this.data.getInfo.id+"&name=&sid="+this.data.getInfo.sid});if("yuyin"==e)if(1==n.user_vip.voice_member){if(1!=n.vip)return void i({content:"VIP专属"});wx.navigateTo({url:"/pages/packageA/addShowOff/index?type=1&fa_class="+this.data.getInfo.id+"&name="})}else wx.navigateTo({url:"/pages/packageA/addShowOff/index?type=1&fa_class="+this.data.getInfo.id+"&name="});if("shipin"==e)if(1==n.user_vip.video_member){if(1!=n.vip)return void i({content:"VIP专属"});wx.navigateTo({url:"/pages/packageA/addShowOff/index?type=2&fa_class="+this.data.getInfo.id+"&name=&sid="+this.data.getInfo.sid})}else wx.navigateTo({url:"/pages/packageA/addShowOff/index?type=2&fa_class="+this.data.getInfo.id+"&name=&sid="+this.data.getInfo.sid})}},get_diy:function(){var t=a.api_root+"User/get_diy",i=this,n=a.getCache("userinfo"),o=new Object;o.uid=n.uid,o.token=a.globalData.token,o.openid=a.globalData.openid,o.much_id=a.siteInfo.uniacid,o.version=a.version,e.POST(t,{params:o,success:function(t){i.setData({version:t.data.version,diy:t.data,add:t.data.pattern_data.release.list,admin:t.data.admin})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},add_trailing_list:function(){wx.showLoading({title:"加载中"});var t=this,i=a.getCache("userinfo"),n=new Object;t.data.getInfo,n.token=a.globalData.token,n.openid=a.globalData.openid,n.uid=i.uid,n.much_id=a.siteInfo.uniacid,n.index_page=t.data.page,n.version=a.version;var o=a.getCache("order_actions_o");n.order_time=o?o.type:t.data.order_time;var s=a.globalData.url+"tp-base/api/User/get_index_listall",d=t.data.tory_list;d=[];var r=[];t.data.dataListpage&&(n.index_page=t.data.dataListpage),e.GET(s,{params:n,success:function(a){if("success"==a.data.status){0==a.data.info.length&&t.setData({load:!0});for(var e=0;e<a.data.info.length;e++){d.push(a.data.info[e]),a.data.info[e].study_content=t.parseEmoji(a.data.info[e].study_content);for(var i=0;i<a.data.info[e].study_content.length;i++)a.data.info[e].study_content[i].content=a.data.info[e].study_content[i].content.replace(/\u0020/g,"&nbsp;");r.push(!1)}var n,o;if(""!=t.data.dataListpage){for(var s=t.data.tory_list,c=0;c<d.length;c++)if(t.data.tory_list[t.data.dataListindex].id===d[c].id){s[t.data.dataListindex].study_heat=d[c].study_heat,s[t.data.dataListindex].info_zan_count_this=d[c].info_zan_count_this,s[t.data.dataListindex].study_repount=d[c].study_repount;break}n=s,o=t.data.isVideo}else t.data.page>1?(n=t.data.tory_list.concat(d),o=t.data.isVideo.concat(r)):(n=d,o=r);t.setData({tory_list:n,version:a.data.version,isVideo:o,dataListpage:""}),wx.hideLoading()}},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},plus:function(){var t=this;0==t.data.isPopping?(t.popp(),t.setData({isPopping:!0})):1==t.data.isPopping&&(t.takeback(),t.setData({isPopping:!1}))},popp:function(){var t=wx.createAnimation({duration:500,timingFunction:"ease-out"}),a=wx.createAnimation({duration:500,timingFunction:"ease-out"}),e=wx.createAnimation({duration:500,timingFunction:"ease-out"}),i=wx.createAnimation({duration:500,timingFunction:"ease-out"}),n=wx.createAnimation({duration:500,timingFunction:"ease-out"}),o=wx.createAnimation({duration:500,timingFunction:"ease-out"});t.rotateZ(225).step(),a.translate(90,-105).rotateZ(360).opacity(1).height("60px").width("60px").step(),e.translate(-10,-105).rotateZ(360).opacity(1).height("60px").width("60px").step(),i.translate(-110,-105).rotateZ(360).opacity(1).height("60px").width("60px").step(),0==this.data.version&&o.translate(180,-105).rotateZ(360).opacity(1).height("65px").width("65px").step(),n.backgroundColor("#F7F9FA").height(190).step(),this.setData({animPlus:t.export(),animCollect:a.export(),animTranspond:e.export(),animInput:i.export(),animationM:o.export(),animBack:n.export()})},takeback:function(){var t=wx.createAnimation({duration:500,timingFunction:"ease-out"}),a=wx.createAnimation({duration:500,timingFunction:"ease-out"}),e=wx.createAnimation({duration:500,timingFunction:"ease-out"}),i=wx.createAnimation({duration:500,timingFunction:"ease-out"}),n=wx.createAnimation({duration:500,timingFunction:"ease-out"}),o=wx.createAnimation({duration:500,timingFunction:"ease-out"});t.rotateZ(0).step(),a.translate(0,0).rotateZ(0).opacity(0).height("0rpx").width("0rpx").step(),e.translate(0,0).rotateZ(0).opacity(0).height("0rpx").width("0rpx").step(),i.translate(0,0).rotateZ(0).opacity(0).height("0rpx").width("0rpx").step(),o.translate(0,0).rotateZ(0).opacity(0).height("0rpx").width("0rpx").step(),n.backgroundColor("transparent").height(45).step(),this.setData({animPlus:t.export(),animCollect:a.export(),animTranspond:e.export(),animInput:i.export(),animationM:o.export(),animBack:n.export()})},play:function(t){for(var a=this,e=this.data.tory_list,i=0;i<e.length;i++)e[i].is_voice=!1;this.setData({tory_list:e});var o=t.currentTarget.dataset.key;n.src=t.currentTarget.dataset.vo,n.play(),e[o].is_voice=!0,this.setData({tory_list:e,tory_list_index:o}),n.onEnded((function(t){e[o].is_voice=!1,a.setData({tory_list:e})}))},add_zan:function(i){var n=i.currentTarget.dataset.id,o=i.currentTarget.dataset.key,s=a.getCache("userinfo"),d=this,r=new Object;r.token=a.globalData.token,r.openid=a.globalData.openid,r.id=n,r.uid=s.uid,r.much_id=a.siteInfo.uniacid,r.zan_type=1==this.data.tory_list[o].is_info_zan?1:0;var c,u,p=d.data.tory_list,g="tory_list["+o+"].is_info_zan",l="tory_list["+o+"].info_zan_count_this";wx.vibrateShort(),0==p[o].is_info_zan?this.setData((t(c={},g,!0),t(c,l,p[o].info_zan_count_this+1),c)):this.setData((t(u={},g,!1),t(u,l,p[o].info_zan_count_this-1),u)),d.rotate3d(o),r.applaud_type=0;var h=a.api_root+"User/add_user_zan";e.POST(h,{params:r,success:function(t){var a=d.data.tory_list;"success"==t.data.status&&(a[o].info_zan_count=t.data.info_zan_count,d.setData({tory_list:a})),t.data.num&&wx.showToast({title:"点赞成功，获得"+t.data.num+"积分",icon:"none",duration:2e3})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},stop:function(t){n.stop();var a=t.currentTarget.dataset.key,e=this.data.tory_list;e[a].is_voice=!1,this.setData({tory_list:e})},previewImage:function(t){var a=t.target.dataset.src,e=t.target.dataset.id;wx.previewImage({current:a,urls:this.data.tory_list[e].image_part})},onPullDownRefresh:function(){setTimeout((function(){wx.hideNavigationBarLoading(),wx.stopPullDownRefresh()}),1500),this.setData({page:1,tory_list:[]}),"1"===this.data.tg?this.add_trailing_list():this.add_guanzhu_list()},onReachBottom:function(){this.setData({page:this.data.page+1}),"1"===this.data.tg?this.add_trailing_list():this.add_guanzhu_list()},rotate3d_top:function(t){var a=this,e=a.data.top_list,i=wx.createAnimation({duration:300,timingFunction:"ease"});(a.animation_zan=i).rotate3d(0,1,0,180).step(),e[t].animationData_zan=i.export(),a.setData({top_list:e}),setTimeout((function(){var e=a.data.top_list;i.rotate3d(0,1,0,0).step(),e[t].animationData_zan=i.export(),a.setData({top_list:e})}),100)},rotate3d:function(t){var a=this,e=a.data.tory_list,i=wx.createAnimation({duration:300,timingFunction:"ease"});(a.animation_zan=i).rotate3d(0,1,0,180).step(),e[t].animationData_zan=i.export(),a.setData({tory_list:e}),setTimeout((function(){var e=a.data.tory_list;i.rotate3d(0,1,0,0).step(),e[t].animationData_zan=i.export(),a.setData({tory_list:e})}),100)},check_login:function(){var t="";wx.checkSession({success:function(){},fail:function(){wx.login({success:function(n){if(n.code){var o=a.api_root+"Login/index",s=new Object;s.code=n.code,s.much_id=a.siteInfo.uniacid,e.POST(o,{params:s,success:function(e){if(0==e.data.code){if(e.data.info.errcode)return i({content:"获取用户信息失败"}),!1;e.data.info.openid,t=e.data.info.session_key;var n=a.getCache("userinfo");n.sessionKey=t,a.setCache("userinfo",n)}}})}else i({content:"获取用户信息失败"})}})}})},onShareAppMessage:function(t){if("button"===t.from){var i=a.api_root+"User/share",n=new Object,o=wx.getStorageSync("openId");n.paper_id=t.target.dataset.id,n.much_id=a.siteInfo.uniacid,n.openid=o,n.token=a.globalData.token,e.POST(i,{params:n,success:function(t){t.data.num&&wx.showToast({title:"转发成功，获得"+t.data.num+"积分",icon:"none",duration:3e3})}})}return{title:"秀一秀分享",path:"/pages/packageA/showOff_article/index?id="+t.target.dataset.id+"&type="+t.target.dataset.type}},bindImage:function(t){for(var a=t.currentTarget.dataset.index,e=this.data.isVideo,i=0;i<e.length;i++)i===a?e[a]=!0:e[i]=!1;this.setData({isVideo:e})},dj:function(t){this.data.tory_list[t.currentTarget.dataset.index].study_heat=Number(this.data.tory_list[t.currentTarget.dataset.index].study_heat)+1,this.setData({tory_list:this.data.tory_list});var i=a.api_root+"User/get_article_info",n=a.getCache("userinfo"),o=new Object;o.token=a.globalData.token,o.openid=a.globalData.openid,o.id=this.data.tory_list[t.currentTarget.dataset.index].id,o.uid=n.uid,o.much_id=a.siteInfo.uniacid,o.version=a.version,e.POST(i,{params:o,success:function(t){}})}});
},{isPage:true,isComponent:true,currentFile:'pages/packageA/showOff/index.js'});require("pages/packageA/showOff/index.js");$gwx0_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_7 || [];
function gz$gwx0_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showBtrue']])
Z([[2,'==='],[[7],[3,'showBtrue']],[1,false]])
Z([3,'hid'])
Z([3,'page'])
Z([3,'weui-cell'])
Z([3,'padding:0px 15px;'])
Z([3,'weui-cell__bd'])
Z([3,'font-size:15px;'])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'info']],[3,'gender']],[1,1]],[[2,'=='],[[6],[[7],[3,'info']],[3,'gender']],[1,0]]])
Z([[2,'=='],[[6],[[7],[3,'info']],[3,'gender']],[1,2]])
Z([[2,'!=='],[[6],[[7],[3,'info']],[3,'realm_name']],[1,null]])
Z([[7],[3,'buxianshi']])
Z([3,'margin:10rpx 35rpx 0rpx 35rpx;word-break:break-all;font-size:14px;'])
Z([[6],[[7],[3,'info']],[3,'study_content']])
Z([3,'*this'])
Z([[2,'!=='],[[6],[[7],[3,'info']],[3,'study_content']],[1,'']])
Z([a,[3,'height:'],[[7],[3,'lineHeight']],[3,'px']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,2]])
Z([[2,'=='],[[7],[3,'info_type']],[1,2]])
Z([3,'dataListindex'])
Z([3,'img'])
Z([[6],[[7],[3,'info']],[3,'image_part']])
Z([3,'img_index'])
Z([[2,'&&'],[[2,'!='],[[7],[3,'info_type']],[1,2]],[[2,'!='],[[7],[3,'img']],[1,'']]])
Z([[2,'!='],[[6],[[7],[3,'info']],[3,'address_name']],[1,null]])
Z([3,'add_zan'])
Z([3,'0'])
Z([3,'none'])
Z([[2,'=='],[[6],[[7],[3,'info']],[3,'is_info_zan']],[1,false]])
Z([[2,'=='],[[6],[[7],[3,'info']],[3,'is_info_zan']],[1,true]])
Z([3,'handleChange_h'])
Z([3,'#000000'])
Z([[7],[3,'current_h']])
Z([3,'yes_pos'])
Z([3,'h1'])
Z([3,'全部回复'])
Z([3,'h2'])
Z([3,'只看楼主'])
Z([3,'h3'])
Z([3,'我的回复'])
Z([3,'padding-bottom:3em;margin:0 30rpx;min-height:1400rpx;'])
Z([[2,'=='],[[6],[[7],[3,'ad_info']],[3,'adsper']],[1,1]])
Z([3,'hui_list_index'])
Z([3,'hui'])
Z([[7],[3,'huifu_list']])
Z([3,'hui_index'])
Z(z[4])
Z([3,'margin-top:10px;'])
Z([3,''])
Z(z[6])
Z([3,'font-size:14px;'])
Z([[2,'=='],[[6],[[7],[3,'hui']],[3,'is_paper_user']],[[6],[[7],[3,'hui']],[3,'user_id']]])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'hui']],[3,'gender']],[1,1]],[[2,'=='],[[6],[[7],[3,'hui']],[3,'gender']],[1,0]]])
Z([[2,'=='],[[6],[[7],[3,'hui']],[3,'gender']],[1,2]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'check_qq']],[1,'da']])
Z([[2,'=='],[[6],[[7],[3,'hui']],[3,'is_qq']],[1,'xiao']])
Z([[2,'=='],[[6],[[7],[3,'hui']],[3,'is_huifu_zan']],[1,false]])
Z([3,'get_huifu_zan'])
Z([[7],[3,'hui_list_index']])
Z([[6],[[7],[3,'hui']],[3,'id']])
Z([3,'zan_style'])
Z([3,'25'])
Z([3,'praise'])
Z([[2,'=='],[[6],[[7],[3,'hui']],[3,'is_huifu_zan']],[1,true]])
Z(z[58])
Z([3,'#E5635E'])
Z(z[59])
Z(z[60])
Z(z[61])
Z(z[62])
Z([3,'praise_fill'])
Z([[2,'=='],[[6],[[7],[3,'hui']],[3,'reply_type']],[1,0]])
Z([3,'margin:0rpx 35rpx 0rpx 100rpx;position:relative;'])
Z([[6],[[7],[3,'hui']],[3,'reply_content']])
Z(z[14])
Z([a,z[16][1],z[16][2],z[16][3]])
Z(z[17])
Z(z[18])
Z([[6],[[6],[[7],[3,'hui']],[3,'image_part']],[1,0]])
Z([[2,'>'],[[6],[[6],[[7],[3,'hui']],[3,'huifu_huifu']],[3,'length']],[1,0]])
Z([3,'hhh'])
Z([[6],[[7],[3,'hui']],[3,'huifu_huifu']])
Z([3,'hhh_key'])
Z([[6],[[7],[3,'hhh']],[3,'duplex_content']])
Z(z[14])
Z([a,z[16][1],z[16][2],z[16][3]])
Z(z[17])
Z(z[18])
Z([[2,'&&'],[[2,'!='],[[6],[[7],[3,'hui']],[3,'is_red_hui']],[1,0]],[[2,'=='],[[7],[3,'version']],[1,0]]])
Z([[2,'=='],[[6],[[7],[3,'hui']],[3,'reply_type']],[1,1]])
Z([3,'margin:0px 17px 0px 50px;'])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'hui']],[3,'is_voice']],[1,false]],[1,'ting_play'],[1,'ting_stop']])
Z(z[59])
Z([[6],[[7],[3,'hui']],[3,'reply_voice']])
Z([3,'margin-left:10px;background-color:#0099FF;color:#fff;height:40px;border-radius:25px;width:60%;'])
Z([[2,'=='],[[6],[[7],[3,'hui']],[3,'is_voice']],[1,false]])
Z([[2,'=='],[[6],[[7],[3,'hui']],[3,'is_voice']],[1,true]])
Z(z[80])
Z(z[81])
Z(z[82])
Z(z[83])
Z(z[84])
Z(z[14])
Z([a,z[16][1],z[16][2],z[16][3]])
Z(z[17])
Z(z[18])
Z([[2,'>'],[[6],[[7],[3,'huifu_list']],[3,'length']],[1,0]])
Z([1,false])
Z([3,'没有更多了'])
Z([[7],[3,'select']])
Z([3,'deleteEmoji'])
Z([3,'insertEmoji'])
Z([3,'submit'])
Z([3,'mp-emoji'])
Z([[7],[3,'emojiSource']])
Z([[7],[3,'reply_and_hui']])
Z([[7],[3,'animationData']])
Z([3,'hanchen'])
Z([3,'ture'])
Z([3,'width:100%;height:550px;background-color:#ffffff;position:fixed;bottom:0px;border-top-left-radius:20rpx;border-top-right-radius:20rpx;z-index:10000;'])
Z([3,'margin:0 30rpx'])
Z([3,'margin:0rpx 35rpx 10px 100rpx;'])
Z([[6],[[6],[[7],[3,'hui']],[3,'get_reply_and_info']],[3,'reply_content']])
Z(z[14])
Z([a,z[16][1],z[16][2],z[16][3]])
Z(z[17])
Z(z[18])
Z([[6],[[6],[[7],[3,'get_reply_and_info']],[3,'image_part']],[1,0]])
Z([3,'page_get_reply'])
Z([3,'height:300px;'])
Z([[7],[3,'get_reply_and_list']])
Z([3,'r_key'])
Z([3,'margin:0rpx 35rpx 0rpx 100rpx;'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'reply_user_id']],[1,0]])
Z([[6],[[7],[3,'item']],[3,'duplex_content']])
Z(z[14])
Z([a,z[16][1],z[16][2],z[16][3]])
Z(z[17])
Z(z[18])
Z([[2,'!='],[[6],[[7],[3,'item']],[3,'reply_user_id']],[1,0]])
Z(z[84])
Z(z[14])
Z([a,z[16][1],z[16][2],z[16][3]])
Z(z[17])
Z(z[18])
Z([[7],[3,'di_get_reply']])
Z(z[111])
Z(z[112])
Z([3,'onsend'])
Z(z[114])
Z(z[115])
Z([[7],[3,'jubao']])
Z(z[116])
Z([[7],[3,'del_mod']])
Z(z[154])
Z([[7],[3,'del_msg']])
Z(z[156])
Z([[7],[3,'tz_del_msg']])
Z(z[158])
Z([[7],[3,'tz_jin_msg']])
Z(z[160])
Z([[7],[3,'set_img_quan']])
Z(z[162])
Z(z[162])
Z([[7],[3,'zhuanfa']])
Z([[7],[3,'actions']])
Z([3,'handleCancel1'])
Z([3,'handleClickItem1'])
Z([[7],[3,'visible']])
Z([[7],[3,'actions1']])
Z(z[167])
Z([3,'handleClickItem2'])
Z([[7],[3,'visible1']])
Z([[7],[3,'actions2']])
Z(z[167])
Z([3,'banned_user'])
Z([[7],[3,'visible2']])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_7=true;
var x=['./pages/packageA/showOff_article/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_7_1()
var fOZ=_v()
_(r,fOZ)
if(_oz(z,0,e,s,gg)){fOZ.wxVkey=1
}
var cPZ=_v()
_(r,cPZ)
if(_oz(z,1,e,s,gg)){cPZ.wxVkey=1
var hQZ=_n('view')
var oRZ=_mz(z,'view',['catchtap',2,'id',1],[],e,s,gg)
var l9Z=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var tA1=_n('view')
_rz(z,tA1,'class',6,e,s,gg)
var bC1=_n('view')
_rz(z,bC1,'style',7,e,s,gg)
var oD1=_v()
_(bC1,oD1)
if(_oz(z,8,e,s,gg)){oD1.wxVkey=1
}
var xE1=_v()
_(bC1,xE1)
if(_oz(z,9,e,s,gg)){xE1.wxVkey=1
}
oD1.wxXCkey=1
xE1.wxXCkey=1
_(tA1,bC1)
var eB1=_v()
_(tA1,eB1)
if(_oz(z,10,e,s,gg)){eB1.wxVkey=1
}
eB1.wxXCkey=1
_(l9Z,tA1)
var a0Z=_v()
_(l9Z,a0Z)
if(_oz(z,11,e,s,gg)){a0Z.wxVkey=1
}
a0Z.wxXCkey=1
_(oRZ,l9Z)
var oF1=_n('view')
_rz(z,oF1,'style',12,e,s,gg)
var cH1=_v()
_(oF1,cH1)
var hI1=function(cK1,oJ1,oL1,gg){
var aN1=_v()
_(oL1,aN1)
if(_oz(z,15,cK1,oJ1,gg)){aN1.wxVkey=1
var tO1=_v()
_(aN1,tO1)
if(_oz(z,17,cK1,oJ1,gg)){tO1.wxVkey=1
}
var eP1=_v()
_(aN1,eP1)
if(_oz(z,18,cK1,oJ1,gg)){eP1.wxVkey=1
}
tO1.wxXCkey=1
eP1.wxXCkey=1
}
aN1.wxXCkey=1
return oL1
}
cH1.wxXCkey=2
_2z(z,13,hI1,e,s,gg,cH1,'item','index','*this')
var fG1=_v()
_(oF1,fG1)
if(_oz(z,19,e,s,gg)){fG1.wxVkey=1
}
var bQ1=_v()
_(oF1,bQ1)
var oR1=function(oT1,xS1,fU1,gg){
var hW1=_v()
_(fU1,hW1)
if(_oz(z,24,oT1,xS1,gg)){hW1.wxVkey=1
}
hW1.wxXCkey=1
return fU1
}
bQ1.wxXCkey=2
_2z(z,22,oR1,e,s,gg,bQ1,'img','dataListindex','img_index')
fG1.wxXCkey=1
_(oRZ,oF1)
var cSZ=_v()
_(oRZ,cSZ)
if(_oz(z,25,e,s,gg)){cSZ.wxVkey=1
}
var oX1=_mz(z,'button',['catchtap',26,'data-kkk',1,'hoverClass',2],[],e,s,gg)
var cY1=_v()
_(oX1,cY1)
if(_oz(z,29,e,s,gg)){cY1.wxVkey=1
}
var oZ1=_v()
_(oX1,oZ1)
if(_oz(z,30,e,s,gg)){oZ1.wxVkey=1
}
cY1.wxXCkey=1
oZ1.wxXCkey=1
_(oRZ,oX1)
var l11=_mz(z,'i-tabs',['bindchange',31,'color',1,'current',2,'iClass',3],[],e,s,gg)
var a21=_mz(z,'i-tab',['key',35,'title',1],[],e,s,gg)
_(l11,a21)
var t31=_mz(z,'i-tab',['key',37,'title',1],[],e,s,gg)
_(l11,t31)
var e41=_mz(z,'i-tab',['key',39,'title',1],[],e,s,gg)
_(l11,e41)
_(oRZ,l11)
var b51=_n('view')
_rz(z,b51,'style',41,e,s,gg)
var o61=_v()
_(b51,o61)
if(_oz(z,42,e,s,gg)){o61.wxVkey=1
}
var o81=_v()
_(b51,o81)
var f91=function(hA2,c01,oB2,gg){
var aF2=_mz(z,'view',['class',47,'style',1],[],hA2,c01,gg)
var bI2=_mz(z,'view',['catchtap',49,'class',1],[],hA2,c01,gg)
var oJ2=_n('view')
_rz(z,oJ2,'style',51,hA2,c01,gg)
var xK2=_v()
_(oJ2,xK2)
if(_oz(z,52,hA2,c01,gg)){xK2.wxVkey=1
}
var oL2=_v()
_(oJ2,oL2)
if(_oz(z,53,hA2,c01,gg)){oL2.wxVkey=1
}
var fM2=_v()
_(oJ2,fM2)
if(_oz(z,54,hA2,c01,gg)){fM2.wxVkey=1
}
var cN2=_v()
_(oJ2,cN2)
if(_oz(z,55,hA2,c01,gg)){cN2.wxVkey=1
}
var hO2=_v()
_(oJ2,hO2)
if(_oz(z,56,hA2,c01,gg)){hO2.wxVkey=1
}
xK2.wxXCkey=1
oL2.wxXCkey=1
fM2.wxXCkey=1
cN2.wxXCkey=1
hO2.wxXCkey=1
_(bI2,oJ2)
_(aF2,bI2)
var tG2=_v()
_(aF2,tG2)
if(_oz(z,57,hA2,c01,gg)){tG2.wxVkey=1
var oP2=_mz(z,'i-icon',['catchtap',58,'data-index',1,'data-kkk',2,'iClass',3,'size',4,'type',5],[],hA2,c01,gg)
_(tG2,oP2)
}
var eH2=_v()
_(aF2,eH2)
if(_oz(z,64,hA2,c01,gg)){eH2.wxVkey=1
var cQ2=_mz(z,'i-icon',['catchtap',65,'color',1,'data-index',2,'data-kkk',3,'iClass',4,'size',5,'type',6],[],hA2,c01,gg)
_(eH2,cQ2)
}
tG2.wxXCkey=1
tG2.wxXCkey=3
eH2.wxXCkey=1
eH2.wxXCkey=3
_(oB2,aF2)
var oD2=_v()
_(oB2,oD2)
if(_oz(z,72,hA2,c01,gg)){oD2.wxVkey=1
var oR2=_n('view')
_rz(z,oR2,'style',73,hA2,c01,gg)
var eV2=_v()
_(oR2,eV2)
var bW2=function(xY2,oX2,oZ2,gg){
var c22=_v()
_(oZ2,c22)
if(_oz(z,77,xY2,oX2,gg)){c22.wxVkey=1
}
var h32=_v()
_(oZ2,h32)
if(_oz(z,78,xY2,oX2,gg)){h32.wxVkey=1
}
c22.wxXCkey=1
h32.wxXCkey=1
return oZ2
}
eV2.wxXCkey=2
_2z(z,74,bW2,hA2,c01,gg,eV2,'item','index','*this')
var lS2=_v()
_(oR2,lS2)
if(_oz(z,79,hA2,c01,gg)){lS2.wxVkey=1
}
var aT2=_v()
_(oR2,aT2)
if(_oz(z,80,hA2,c01,gg)){aT2.wxVkey=1
var o42=_v()
_(aT2,o42)
var c52=function(l72,o62,a82,gg){
var e02=_v()
_(a82,e02)
var bA3=function(xC3,oB3,oD3,gg){
var cF3=_v()
_(oD3,cF3)
if(_oz(z,87,xC3,oB3,gg)){cF3.wxVkey=1
}
var hG3=_v()
_(oD3,hG3)
if(_oz(z,88,xC3,oB3,gg)){hG3.wxVkey=1
}
cF3.wxXCkey=1
hG3.wxXCkey=1
return oD3
}
e02.wxXCkey=2
_2z(z,84,bA3,l72,o62,gg,e02,'item','index','*this')
return a82
}
o42.wxXCkey=2
_2z(z,82,c52,hA2,c01,gg,o42,'hhh','index','hhh_key')
}
var tU2=_v()
_(oR2,tU2)
if(_oz(z,89,hA2,c01,gg)){tU2.wxVkey=1
}
lS2.wxXCkey=1
aT2.wxXCkey=1
tU2.wxXCkey=1
_(oD2,oR2)
}
var lE2=_v()
_(oB2,lE2)
if(_oz(z,90,hA2,c01,gg)){lE2.wxVkey=1
var oH3=_n('view')
_rz(z,oH3,'style',91,hA2,c01,gg)
var oJ3=_mz(z,'view',['catchtap',92,'data-key',1,'data-vo',2,'style',3],[],hA2,c01,gg)
var lK3=_v()
_(oJ3,lK3)
if(_oz(z,96,hA2,c01,gg)){lK3.wxVkey=1
}
var aL3=_v()
_(oJ3,aL3)
if(_oz(z,97,hA2,c01,gg)){aL3.wxVkey=1
}
lK3.wxXCkey=1
aL3.wxXCkey=1
_(oH3,oJ3)
var cI3=_v()
_(oH3,cI3)
if(_oz(z,98,hA2,c01,gg)){cI3.wxVkey=1
var tM3=_v()
_(cI3,tM3)
var eN3=function(oP3,bO3,xQ3,gg){
var fS3=_v()
_(xQ3,fS3)
var cT3=function(oV3,hU3,cW3,gg){
var lY3=_v()
_(cW3,lY3)
if(_oz(z,105,oV3,hU3,gg)){lY3.wxVkey=1
}
var aZ3=_v()
_(cW3,aZ3)
if(_oz(z,106,oV3,hU3,gg)){aZ3.wxVkey=1
}
lY3.wxXCkey=1
aZ3.wxXCkey=1
return cW3
}
fS3.wxXCkey=2
_2z(z,102,cT3,oP3,bO3,gg,fS3,'item','index','*this')
return xQ3
}
tM3.wxXCkey=2
_2z(z,100,eN3,hA2,c01,gg,tM3,'hhh','index','hhh_key')
}
cI3.wxXCkey=1
_(lE2,oH3)
}
oD2.wxXCkey=1
lE2.wxXCkey=1
return oB2
}
o81.wxXCkey=4
_2z(z,45,f91,e,s,gg,o81,'hui','hui_list_index','hui_index')
var x71=_v()
_(b51,x71)
if(_oz(z,107,e,s,gg)){x71.wxVkey=1
var t13=_mz(z,'i-load-more',['loading',108,'tip',1],[],e,s,gg)
_(x71,t13)
}
o61.wxXCkey=1
x71.wxXCkey=1
x71.wxXCkey=3
_(oRZ,b51)
var oTZ=_v()
_(oRZ,oTZ)
if(_oz(z,110,e,s,gg)){oTZ.wxVkey=1
var e23=_mz(z,'mp-emoji',['catchdelemoji',111,'catchinsertemoji',1,'catchsend',2,'class',3,'source',4],[],e,s,gg)
_(oTZ,e23)
}
var lUZ=_v()
_(oRZ,lUZ)
if(_oz(z,116,e,s,gg)){lUZ.wxVkey=1
var b33=_mz(z,'view',['animation',117,'catchtap',1,'catchtouchmove',2,'style',3],[],e,s,gg)
var o43=_n('view')
_rz(z,o43,'style',121,e,s,gg)
var x53=_n('view')
_rz(z,x53,'style',122,e,s,gg)
var f73=_v()
_(x53,f73)
var c83=function(o03,h93,cA4,gg){
var lC4=_v()
_(cA4,lC4)
if(_oz(z,126,o03,h93,gg)){lC4.wxVkey=1
}
var aD4=_v()
_(cA4,aD4)
if(_oz(z,127,o03,h93,gg)){aD4.wxVkey=1
}
lC4.wxXCkey=1
aD4.wxXCkey=1
return cA4
}
f73.wxXCkey=2
_2z(z,123,c83,e,s,gg,f73,'item','index','*this')
var o63=_v()
_(x53,o63)
if(_oz(z,128,e,s,gg)){o63.wxVkey=1
}
o63.wxXCkey=1
_(o43,x53)
var tE4=_mz(z,'scroll-view',['scrollY',-1,'bindscrolltolower',129,'style',1],[],e,s,gg)
var bG4=_v()
_(tE4,bG4)
var oH4=function(oJ4,xI4,fK4,gg){
var hM4=_n('view')
_rz(z,hM4,'style',133,oJ4,xI4,gg)
var oN4=_v()
_(hM4,oN4)
if(_oz(z,134,oJ4,xI4,gg)){oN4.wxVkey=1
var oP4=_v()
_(oN4,oP4)
var lQ4=function(tS4,aR4,eT4,gg){
var oV4=_v()
_(eT4,oV4)
if(_oz(z,138,tS4,aR4,gg)){oV4.wxVkey=1
}
var xW4=_v()
_(eT4,xW4)
if(_oz(z,139,tS4,aR4,gg)){xW4.wxVkey=1
}
oV4.wxXCkey=1
xW4.wxXCkey=1
return eT4
}
oP4.wxXCkey=2
_2z(z,135,lQ4,oJ4,xI4,gg,oP4,'item','index','*this')
}
var cO4=_v()
_(hM4,cO4)
if(_oz(z,140,oJ4,xI4,gg)){cO4.wxVkey=1
var oX4=_v()
_(cO4,oX4)
var fY4=function(h14,cZ4,o24,gg){
var o44=_v()
_(o24,o44)
if(_oz(z,144,h14,cZ4,gg)){o44.wxVkey=1
}
var l54=_v()
_(o24,l54)
if(_oz(z,145,h14,cZ4,gg)){l54.wxVkey=1
}
o44.wxXCkey=1
l54.wxXCkey=1
return o24
}
oX4.wxXCkey=2
_2z(z,141,fY4,oJ4,xI4,gg,oX4,'item','index','*this')
}
oN4.wxXCkey=1
cO4.wxXCkey=1
_(fK4,hM4)
return fK4
}
bG4.wxXCkey=2
_2z(z,131,oH4,e,s,gg,bG4,'item','index','r_key')
var eF4=_v()
_(tE4,eF4)
if(_oz(z,146,e,s,gg)){eF4.wxVkey=1
}
eF4.wxXCkey=1
_(o43,tE4)
_(b33,o43)
var a64=_mz(z,'mp-emoji',['binddelemoji',147,'bindinsertemoji',1,'bindsend',2,'class',3,'source',4],[],e,s,gg)
_(b33,a64)
_(lUZ,b33)
}
var aVZ=_v()
_(oRZ,aVZ)
if(_oz(z,152,e,s,gg)){aVZ.wxVkey=1
}
var tWZ=_v()
_(oRZ,tWZ)
if(_oz(z,153,e,s,gg)){tWZ.wxVkey=1
}
var eXZ=_v()
_(oRZ,eXZ)
if(_oz(z,154,e,s,gg)){eXZ.wxVkey=1
}
var bYZ=_v()
_(oRZ,bYZ)
if(_oz(z,155,e,s,gg)){bYZ.wxVkey=1
}
var oZZ=_v()
_(oRZ,oZZ)
if(_oz(z,156,e,s,gg)){oZZ.wxVkey=1
}
var x1Z=_v()
_(oRZ,x1Z)
if(_oz(z,157,e,s,gg)){x1Z.wxVkey=1
}
var o2Z=_v()
_(oRZ,o2Z)
if(_oz(z,158,e,s,gg)){o2Z.wxVkey=1
}
var f3Z=_v()
_(oRZ,f3Z)
if(_oz(z,159,e,s,gg)){f3Z.wxVkey=1
}
var c4Z=_v()
_(oRZ,c4Z)
if(_oz(z,160,e,s,gg)){c4Z.wxVkey=1
}
var h5Z=_v()
_(oRZ,h5Z)
if(_oz(z,161,e,s,gg)){h5Z.wxVkey=1
}
var o6Z=_v()
_(oRZ,o6Z)
if(_oz(z,162,e,s,gg)){o6Z.wxVkey=1
}
var c7Z=_v()
_(oRZ,c7Z)
if(_oz(z,163,e,s,gg)){c7Z.wxVkey=1
var t74=_v()
_(c7Z,t74)
if(_oz(z,164,e,s,gg)){t74.wxVkey=1
}
t74.wxXCkey=1
}
var o8Z=_v()
_(oRZ,o8Z)
if(_oz(z,165,e,s,gg)){o8Z.wxVkey=1
}
var e84=_mz(z,'i-action-sheet',['showCancel',-1,'actions',166,'bind:cancel',1,'bind:click',2,'visible',3],[],e,s,gg)
_(oRZ,e84)
var b94=_mz(z,'i-action-sheet',['showCancel',-1,'actions',170,'bind:cancel',1,'bind:click',2,'visible',3],[],e,s,gg)
_(oRZ,b94)
var o04=_mz(z,'i-action-sheet',['showCancel',-1,'actions',174,'bind:cancel',1,'bind:click',2,'visible',3],[],e,s,gg)
_(oRZ,o04)
cSZ.wxXCkey=1
oTZ.wxXCkey=1
oTZ.wxXCkey=3
lUZ.wxXCkey=1
lUZ.wxXCkey=3
aVZ.wxXCkey=1
tWZ.wxXCkey=1
eXZ.wxXCkey=1
bYZ.wxXCkey=1
oZZ.wxXCkey=1
x1Z.wxXCkey=1
o2Z.wxXCkey=1
f3Z.wxXCkey=1
c4Z.wxXCkey=1
h5Z.wxXCkey=1
o6Z.wxXCkey=1
c7Z.wxXCkey=1
o8Z.wxXCkey=1
_(hQZ,oRZ)
var xA5=_n('i-toast')
_rz(z,xA5,'id',178,e,s,gg)
_(hQZ,xA5)
_(cPZ,hQZ)
}
fOZ.wxXCkey=1
cPZ.wxXCkey=1
cPZ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/packageA/showOff_article/index.wxml'] = [$gwx0_XC_7, './pages/packageA/showOff_article/index.wxml'];else __wxAppCode__['pages/packageA/showOff_article/index.wxml'] = $gwx0_XC_7( './pages/packageA/showOff_article/index.wxml' );
	;__wxRoute = "pages/packageA/showOff_article/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/packageA/showOff_article/index.js";define("pages/packageA/showOff_article/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,a=require("../../../@babel/runtime/helpers/defineProperty"),e=require("../../../utils/util"),i=function(t,a){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,a){var e=[],i=!0,n=!1,s=void 0;try{for(var o,d=t[Symbol.iterator]();!(i=(o=d.next()).done)&&(e.push(o.value),!a||e.length!==a);i=!0);}catch(t){n=!0,s=t}finally{try{!i&&d.return&&d.return()}finally{if(n)throw s}}return e}(t,a);throw new TypeError("Invalid attempt to destructure non-iterable instance")};function n(t,a,e){return a in t?Object.defineProperty(t,a,{value:e,enumerable:!0,configurable:!0,writable:!0}):t[a]=e,t}var s=getApp(),o=require("../../../utils/http"),d=require("../../../dist/base/index").$Toast,u=wx.getRecorderManager(),r=wx.createInnerAudioContext(),c={duration:6e4,sampleRate:16e3,numberOfChannels:1,encodeBitRate:96e3,format:"mp3",frameSize:50},l=wx.getFileSystemManager(),h="",_=1,f="all";Page({data:(t={check_img:"",set_img_quan:!1,visible:!1,visible1:!1,visible2:!1,zhuanfa:!1,actions_index:[],actions:[],actions1:[],actions2:[],del_msg:!1,tz_jin_msg:!1,isIpx:s.globalData.isIpx,current:"tab1",current_h:"h1",nvabarData:{showCapsule:1,title:"聊赛室",height:2*s.globalData.height+20},huifu:!1,jubao:!1,huifu_zan:!1,huifu_list:[],animationData:{},img_arr:[],img_botton:!0,file:"",file_ss:0,text:"",jubao_text:"",di_msg:!1,del_mod:!1,info_zan:!1,info_zan_count:0,info_sc:!1,info_sc_count:0,animationData_zan:{},animationData_sc:{},animationJbData:{},select:!0,is_qq_text:"",li_number:1,li_list:[],sex:1,qrCode:"",show:!0,reply_and_hui:!1,get_reply_and_info:[],get_reply_and_list:[],get_reply_and_text:"",placeholder_reply:"写评论",get_reply_and_page:1,di_get_reply:!1,get_reply_and_user_id:0,focus:!1,version:0,admin:0,buxianshi:!0,showBtrue:!1,id:"",info_type:"",lineHeight:24,functionShow:!1,emojiShow:!1,comment:""},a(t,"focus",!1),a(t,"cursor",0),a(t,"_keyboardShow",!1),a(t,"emojiSource",""),a(t,"parsedComment",[]),a(t,"isHuiFu",!1),a(t,"Submittrue",!0),t),hanchen:function(){},get_reply_user:function(t){var a=t.currentTarget.dataset.user_id,e=t.currentTarget.dataset.user_name;this.setData({placeholder_reply:"回复 "+e+":",get_reply_and_user_id:a,focus:!0})},page_get_reply:function(){this.setData({get_reply_and_page:this.data.get_reply_and_page+1,keyboardHeight:0}),this.get_reply_and_hui()},reply_and:function(t){this.setData({get_reply_and_hui_id:t.currentTarget.dataset.hui_id,get_reply_and_list:[],get_reply_and_page:1,isHuiFu:!0});var a=this,e=wx.createAnimation({duration:150,timingFunction:"ease"});(a.animation=e).translateY(550).step(),a.setData({animationData:e.export(),reply_and_hui:!0,select:!1}),a.get_reply_and_hui(),setTimeout((function(){e.translateY(0).step(),a.setData({animationData:e.export()})}),100)},get_reply_and_text:function(t){this.setData({get_reply_and_text:t.detail.value,isHuiFu:!0})},add_reply_and_hui:function(){if(""!=this.data.get_reply_and_text){wx.showLoading({title:"正在回复...",mask:!0});var t=this,a=s.getCache("userinfo"),e=new Object;e.token=s.globalData.token,e.openid=s.globalData.openid,e.much_id=s.siteInfo.uniacid,e.uid=a.uid,e.id=this.data.get_reply_and_hui_id,e.user_id=this.data.get_reply_and_user_id,e.duplex_content=this.data.get_reply_and_text;var i=s.api_root+"User/add_paper_reply_duplex";o.POST(i,{params:e,success:function(a){d({content:a.data.msg}),t.setData({get_reply_and_text:"",get_reply_and_list:[],placeholder_reply:"写评论",get_reply_and_page:1}),t.get_reply_and_hui(),wx.hideLoading(),_=1,t.setData({huifu_list:[]}),t.hui_fu_page()},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})}else d({content:"内容不能为空"})},get_reply_and_hui:function(){var t=this,a=(s.getCache("userinfo"),new Object);a.token=s.globalData.token,a.openid=s.globalData.openid,a.much_id=s.siteInfo.uniacid,a.id=t.data.get_reply_and_hui_id,a.page=this.data.get_reply_and_page;var e=s.api_root+"User/get_paper_reply_info",i=t.data.get_reply_and_list;o.POST(e,{params:a,success:function(a){0==a.data.list.length&&t.setData({di_get_reply:!0});for(var e=0;e<a.data.list.length;e++)i.push(a.data.list[e]),a.data.list[e].duplex_content=t.parseEmoji(a.data.list[e].duplex_content);t.setData({get_reply_and_info:a.data.info,get_reply_and_list:i})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},add_liwu:function(){this.setData({huifu:!0,select:!1,current:"tab3"})},zhuanfa:function(t){wx.showLoading({title:"加载中...",mask:!0}),this.setData({select:!1,zhuanfa:!0,this_user_info:t.detail.userInfo});var a=this,e=(t=s.getCache("userinfo"),new Object);e.token=s.globalData.token,e.openid=s.globalData.openid,e.much_id=s.siteInfo.uniacid,this.data.info.image_part?0<this.data.info.image_part.length&&(e.img=this.data.info.image_part[0]):1==this.data.info_zf.whether_open&&(e.img=this.data.info_zf.reis_img),2==this.data.info_type&&(this.data.info.image_part[0]?e.img=this.data.info.image_part[0]:e.img=s.http_root+"/addons/yl_welore/web/static/wechat/shipin.png"),1==this.data.info_type&&(e.img=s.http_root+"/addons/yl_welore/web/static/wechat/yuyin.png");var n=s.api_root+"User/base64EncodeImage";o.POST(n,{params:e,success:function(t){a.setData({base_data:t.data});var e=t.data.split(","),n=wx.base64ToArrayBuffer(e[1]),s=wx.env.USER_DATA_PATH+"/share_img"+a.data.id+".png";(a.data.info.image_part||0!=a.data.info_type)&&l.writeFileSync(s,n,"binary"),a.setData({fileName:s,check_img:a.data.info.image_part?a.data.info.image_part[0]:""}),wx.getImageInfo({src:s,success:function(t){wx.getSystemInfo({success:function(e){var n=t.width/t.height,s=.72*e.windowWidth/n+230,o=a.data.info.study_content.replace(/<[^>]*>/g,""),d=a.textByteLength(o,35),u=i(d,3),r=(u[0],u[1]),c=(u[2],15<r.length?15:r.length),l=parseFloat(s+22*c);a.setData({imgheght:l,imgHeight_z:s})}})},fail:function(){var t=a.data.info.study_content.replace(/<[^>]*>/g,""),e=a.textByteLength(t,35),n=i(e,3),s=(n[0],n[1]),o=(n[2],15<s.length?15:s.length),d=parseFloat(230+22*o);a.setData({imgheght:d})}}),wx.hideLoading()},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},no_zhuanfa:function(){this.setData({select:!0,zhuanfa:!1})},set_img_quan:function(){this.setData({select:!1,set_img_quan:!0,zhuanfa:!1}),wx.pageScrollTo({scrollTop:0}),this.getAvaterInfo()},no_set_img_quan:function(){this.setData({select:!0,set_img_quan:!1,zhuanfa:!1})},getAvaterInfo:function(){wx.showLoading({title:"生成中...",mask:!0});var t=this,a=(s.getCache("userinfo"),new Object);a.token=s.globalData.token,a.openid=s.globalData.openid,a.much_id=s.siteInfo.uniacid,a.img=t.data.this_user_info.avatarUrl;var e=s.api_root+"User/base64EncodeImage";o.POST(e,{params:a,success:function(a){t.getQrCode(a.data)},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},getQrCode:function(t){wx.showLoading({title:"生成中...",mask:!0});var a=this,e=(s.getCache("userinfo"),new Object);e.token=s.globalData.token,e.openid=s.globalData.openid,e.much_id=s.siteInfo.uniacid,e.id=a.data.id;var i=s.api_root+"User/qrcode";wx.request({url:i,method:"POST",data:e,responseType:"arraybuffer",header:{"content-type":"application/json,charset=utf-8"},success:function(e){var i=wx.arrayBufferToBase64(e.data);a.sharePosteCanvas(t,i)}})},sharePosteCanvas:function(t,a){wx.showLoading({title:"生成中...",mask:!0});var e=this,n=e.data.this_user_info,s=wx.createCanvasContext("myCanvas",e),o="";wx.createSelectorQuery().select("#canvas-container").boundingClientRect((function(d){var u=d.height;if(d.right,o=d.width,d.left,s.save(),s.setFillStyle("#ffffff"),s.fillRect(0,0,o,u),t){s.beginPath(),s.fill();var r=10,c=10,h=t.split(","),_=wx.base64ToArrayBuffer(h[1]),f=wx.env.USER_DATA_PATH+"/head_img"+e.data.id+".png";l.writeFileSync(f,_,"binary"),s.arc(25+r,25+c,25,0,2*Math.PI,!1),s.clip(),s.drawImage(f,r,c,50,50)}s.restore(),s.setFontSize(12),s.setFillStyle("#999"),s.setTextAlign("left"),s.fillText(n.nickName,r+60,c+20),s.setFontSize(14),s.setFillStyle("#000"),e.data.info.study_title?s.fillText(e.substr(e.data.info.study_title),r+60,c+45):s.fillText("找到一个好东西😍😍",r+60,c+45);var g=e.data.info.study_content.replace(/<[^>]*>/g,"").replace(/\n/g,""),p=e.textByteLength(g,35),m=i(p,3),w=(m[0],m[1]);m[2],s.setTextAlign("left"),s.setFillStyle("#000");for(var y=0;y<w.length&&!(15<y);y++)s.setFontSize(14),270<o?s.fillText(w[y],o-270,85+22*y):s.fillText(w[y],o-255,85+22*y);var v=wx.base64ToArrayBuffer(a),b=wx.env.USER_DATA_PATH+"/code_img"+e.data.id+".png";l.writeFileSync(b,v,"binary"),s.drawImage(b,o/2-50,u-140,110,110),s.setFontSize(10),s.setFillStyle("#000"),s.fillText("👆微信扫码或长按识别👆",o/2-50,u-20);var x=15<w.length?15:w.length;if(e.data.info.study_content)if(e.data.check_img&&2==e.data.info_type){var D="../../../style/icon/home_bf.png";s.drawImage(e.data.fileName,10,70+22*x,o-20,e.data.imgheght-250-22*x),s.drawImage(D,o/2-25,e.data.imgHeight_z/2-60,50,50)}else s.drawImage(e.data.fileName,0,70+22*x,o,e.data.imgheght-230-22*x);else e.data.check_img&&2==e.data.info_type?(D="../../../style/icon/home_bf.png",s.drawImage(e.data.fileName,10,50+22*x,o-20,e.data.imgheght-250),s.drawImage(D,o/2-25,e.data.imgHeight_z/2-60,50,50)):s.drawImage(e.data.fileName,0,70+22*x,o,e.data.imgheght-230);1==e.data.info_type&&(s.setFontSize(20),s.setFillStyle("#fff"),s.fillText(e.data.info.study_voice_time+"''",o-50,117+22*x),s.fillText(" ♬ ",20,117+22*x),s.setFontSize(18),s.fillText("一段神秘语音",50,117+22*x))})).exec(),setTimeout((function(){s.draw(),wx.canvasToTempFilePath({canvasId:"myCanvas",success:function(t){var a=t.tempFilePath;e.setData({imagePath_c:a})},fail:function(t){}}),wx.hideLoading()}),1e3)},saveShareImg:function(){var t=this;wx.showLoading({title:"正在保存",mask:!0}),setTimeout((function(){wx.canvasToTempFilePath({canvasId:"myCanvas",success:function(t){wx.hideLoading();var a=t.tempFilePath;wx.saveImageToPhotosAlbum({filePath:a,success:function(t){wx.showModal({content:"图片已保存到相册，赶紧晒一下吧~",showCancel:!1,confirmText:"好的",confirmColor:"#333",success:function(t){t.confirm},fail:function(t){}})},fail:function(t){"saveImageToPhotosAlbum:fail auth deny"==t.errMsg&&wx.showModal({content:"检测到您未打开微信保存图片到相册，开启后即可保存图片",confirmText:"去开启",success:function(t){t.confirm?wx.openSetting({success:function(t){}}):t.cancel}})}})},fail:function(t){}},t)}),1e3)},substr:function(t){return 0!=t.length&&null!=t&&(13<t.length?t.substring(0,13)+"...":t)},textByteLength:function(t,a){for(var e=0,i=1,n=0,s=[],o=0;o<t.length;o++)255<t.charCodeAt(o)?i*a<(e+=2)&&(e++,s.push(t.slice(n,o)),n=o,i++):i*a<++e&&(s.push(t.slice(n,o)),n=o,i++);return s.push(t.slice(n,t.length)),[e,s,i]},get_liwu_ph:function(){var t=this,a=(s.getCache("userinfo"),new Object);a.token=s.globalData.token,a.openid=s.globalData.openid,a.much_id=s.siteInfo.uniacid,a.uid=this.data.info.user_id;var e=s.api_root+"User/get_user_guard";o.POST(e,{params:a,success:function(a){"success"==a.data.status&&t.setData({liwu_ph:a.data.info,liwu_count:a.data.count})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},handleCancel1:function(){this.setData({visible:!1,select:!0,visible1:!1,visible2:!1})},handleCancel2:function(){this.setData({actions:[],actions2:[]});var t=this.data.info,a=this.data.actions,e=wx.getStorageSync("openId");t.openid!=e&&"da"!=t.is_qq&&"xiao"!=t.is_qq&&1!=this.data.admin||a.push({name:"删除",type:"sc",is_qq:t.is_qq,icon:"trash"}),"da"!=t.is_qq&&"xiao"!=t.is_qq&&1!=this.data.admin||(a.push({name:"置顶",type:"zd",icon:"packup"}),t.user_id!=this.data.uid&&a.push({name:"禁言",type:"jy",icon:"close"}),0!=t.topping_time&&a.push({name:"取消置顶",type:"qxzd",icon:"unfold"})),this.setData({visible:!0,select:!1,actions:a})},handleCancel3:function(t){this.setData({actions1:[]});var a=t.currentTarget.dataset.user_id,e=this.data.actions1,i=this.data.info;if(i.user_id!=this.data.uid&&"da"!=i.is_qq&&"xiao"!=i.is_qq&&1!=this.data.admin||e.push({name:"删除",type:"sc",id:t.currentTarget.dataset.id,is_qq:i.is_qq,user_id:a,icon:"trash",key:t.currentTarget.dataset.key}),a==this.data.uid&&"no"==i.is_qq&&i.user_id!=this.data.uid&&e.push({name:"删除",type:"sc",id:t.currentTarget.dataset.id,is_qq:i.is_qq,user_id:a,icon:"trash",key:t.currentTarget.dataset.key}),a!=this.data.uid&&"no"==i.is_qq&&0==this.data.admin&&e.push({name:"举报",type:"jb",id:t.currentTarget.dataset.id,user_id:a,icon:"warning"}),a!=this.data.uid&&("da"==i.is_qq||"xiao"==i.is_qq||1==this.data.admin)){e.push({name:"禁言",type:"jy",user_id:a,icon:"close"});var n=this.data.actions2;n.push({name:"1天",day:1,user_id:a},{name:"3天",day:3,user_id:a},{name:"7天",day:7,user_id:a},{name:"15天",day:15,user_id:a},{name:"30天",day:30,user_id:a}),this.setData({actions2:n})}this.setData({visible1:!0,select:!1,actions1:e})},handleClickItem2:function(t){var a=t.detail.index,e=this.data.actions1[a];if("jy"==e.type){this.setData({actions2:[]});var i=this.data.actions2;i.push({name:"1天",day:1,user_id:e.user_id},{name:"3天",day:3,user_id:e.user_id},{name:"7天",day:7,user_id:e.user_id},{name:"15天",day:15,user_id:e.user_id},{name:"30天",day:30,user_id:e.user_id}),this.setData({visible:!1,visible1:!1,visible2:!0,actions2:i})}"jb"==e.type&&(this.setData({visible1:!1}),this.jubao({kkk:1,id:e.id})),"sc"==e.type&&("da"!=e.is_qq&&"xiao"!=e.is_qq||e.user_id==this.data.uid?this.del_huifu({id:e.id,key:e.key}):this.setData({visible1:!1,del_msg:!0,huifu_id:e.id}),this.setData({visible1:!1}))},handleClickItem1:function(t){var a=t.detail.index,e=this.data.actions[a],i=this.data.info,n=wx.getStorageSync("openId"),s=this.data.actions2;"jy"==e.type&&(s.push({name:"1天",day:1,user_id:i.user_id},{name:"3天",day:3,user_id:i.user_id},{name:"7天",day:7,user_id:i.user_id},{name:"15天",day:15,user_id:i.user_id},{name:"30天",day:30,user_id:i.user_id}),this.setData({visible:!1,visible2:!0,actions2:s})),"jb"==e.type&&(this.setData({visible:!1}),this.jubao({kkk:0,id:0})),"zd"==e.type&&(this.setData({visible:!1,select:!0}),this.placement()),"qxzd"==e.type&&(this.setData({visible:!1,select:!0}),this.placement()),"sc"==e.type&&("da"!=e.is_qq&&"xiao"!=e.is_qq||i.user_id!=this.data.uid&&this.setData({visible1:!1,tz_del_msg:!0}),i.openid==n&&this.del_tz_do(),this.onLoad(),this.setData({visible:!1}))},banned_user:function(t){var a=t.detail.index,e=this.data.actions2[a];this.setData({actions_index:e,visible2:!1,tz_jin_msg:!0})},do_banned_user:function(){var t=this,a=s.getCache("userinfo"),e=new Object;e.token=s.globalData.token,e.openid=s.globalData.openid,e.much_id=s.siteInfo.uniacid,e.uid=a.uid,e.user_id=this.data.actions_index.user_id,e.day=this.data.actions_index.day,e.refer_type=this.data.info.is_qq,e.tory_id=this.data.info.tory_id,e.beget=this.data.is_qq_text;var i=s.api_root+"User/do_banned_user";o.POST(i,{params:e,success:function(a){a.data.status,t.hideModal(),d({content:a.data.msg,duration:0}),setTimeout((function(){d.hide()}),3e3)},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},placement:function(){var t=this,a=(s.getCache("userinfo"),new Object);a.token=s.globalData.token,a.openid=s.globalData.openid,a.much_id=s.siteInfo.uniacid,a.id=this.data.id;var e=s.api_root+"User/placement";o.POST(e,{params:a,success:function(a){"success"==a.data.status?(d({content:a.data.msg}),t.get_article_info()):d({content:a.data.msg})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},get_ad:function(){var t=this,a=(s.getCache("userinfo"),new Object);a.token=s.globalData.token,a.openid=s.globalData.openid,a.much_id=s.siteInfo.uniacid;var e=s.api_root+"User/get_ad";o.POST(e,{params:a,success:function(a){"账户未授权!"==a.data.msg&&wx.navigateTo({url:"/pages/author/index?type=1&id="+t.data.id+"&info_type="+t.data.info_type}),"success"==a.data.status?t.setData({ad_info:a.data.info,info_zf:a.data.info_zf}):d({content:a.data.msg})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},rotate3d:function(){var t=this,a=wx.createAnimation({duration:300,timingFunction:"ease"});(t.animation_zan=a).rotate3d(0,1,0,180).step(),this.setData({animationData_zan:a.export()}),setTimeout((function(){a.rotate3d(0,1,0,0).step(),t.setData({animationData_zan:a.export()})}),100)},rotate3d_sc:function(){var t=this,a=wx.createAnimation({duration:350,timingFunction:"linear"});(t.animation_sc=a).rotate(360).step(),this.setData({animationData_sc:a.export()}),setTimeout((function(){t.setData({animationData_sc:a.export()})}),350)},handleChange:function(t){var a=t.detail;this.setData({current:a.key})},handleOpen5:function(){this.setData({del_mod:!0})},handleChange_h:function(t){var a=t.detail;this.setData({current_h:a.key}),"h1"==a.key&&(f="all"),"h2"==a.key&&(f="main"),"h3"==a.key&&(f="my"),this.hui_fu_page(1)},get_login_get:function(){var t=this;wx.login({success:function(a){var e=a.code;wx.getUserInfo({success:function(a){var i=a.userInfo,n=a.iv,u=a.encryptedData,r={code:e,avatarUrl:a.userInfo.avatarUrl,nickName:a.userInfo.nickName,gender:a.userInfo.gender,province:a.userInfo.province,city:a.userInfo.city};wx.request({url:s.globalData.url+"tp-base/api/login",method:"post",data:r,header:{"content-type":"application/json"},success:function(a){wx.setStorageSync("openId",a.data.openid),t.setData({openid:a.data.openid}),s.updateUserInfo(a,n,u);var e=new Object;e.wx_openid=a.data.openid,e.userInfo=i,e.uniacid=s.siteInfo.uniacid,e.iv=n,e.encryptedData=u,e.skey=a.data.session_key,o.POST(s.api_root+"Login/do_login",{params:e,success:function(e){if(s.globalData.token=e.data.token,s.globalData.openid=a.data.openid,0!=t.data.show){_=1,f="all";e=s.getCache("userinfo");t.setData({uid:e.uid,design:s.globalData.design,height:s.globalData.height,huifu_list:[]}),t.get_ad(),t.get_liwu_all(),t.get_article_info(),t.get_diy(),d.hide()}}})}})}})}})},onLoad:function(t){this.setData({id:t.id,info_type:t.type});var a=this;wx.getSystemInfo({success:function(t){a.setData({platform:t.platform})}});var e=this.selectComponent(".mp-emoji");this.emojiNames=e.getEmojiNames(),this.parseEmoji=e.parseEmoji},onShow:function(){var t=this;wx.getSetting({success:function(a){a.authSetting["scope.userInfo"]?(t.setData({showBtrue:!1}),t.get_login_get()):t.setData({showBtrue:!0})}})},zaiyici:function(){this.onShow()},get_diy:function(){var t=s.api_root+"User/get_diy",a=this,e=s.getCache("userinfo"),i=new Object;i.token=s.globalData.token,i.openid=s.globalData.openid,i.uid=e.uid,i.much_id=s.siteInfo.uniacid,i.version=s.version,o.POST(t,{params:i,success:function(t){a.setData({version:t.data.version,admin:t.data.admin})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},handleChange1:function(t){var a=t.detail.value,e=this.data.li_list[this.data.li_index];this.setData({li_number:a,li_sum:(e.tr_conch*a).toFixed(2)})},reward:function(){var t=this,a=s.getCache("userinfo"),e=new Object;e.token=s.globalData.token,e.openid=s.globalData.openid,e.num=this.data.li_number,e.uid=a.uid,e.user_id=this.data.info.user_id,e.much_id=s.siteInfo.uniacid,e.li_id=this.data.li_list[this.data.li_index].id;var i=s.api_root+"User/user_reward";o.POST(i,{params:e,success:function(a){"success"==a.data.status?(d({content:a.data.msg}),t.get_liwu_all()):d({content:a.data.msg})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},liwu_index:function(t){var a=t.currentTarget.dataset.k,e=(t.currentTarget.dataset.id,this.data.li_list[a]);this.setData({li_index:a,li_number:1,li_sum:e.tr_conch})},get_liwu_all:function(){var t=this,a=s.getCache("userinfo"),e=new Object;e.token=s.globalData.token,e.openid=s.globalData.openid,e.much_id=s.siteInfo.uniacid,e.uid=a.uid;var i=s.api_root+"User/get_liwu";o.POST(i,{params:e,success:function(a){"success"==a.data.status?t.setData({li_list:a.data.info,user_liwu:a.data.user_info}):t.setData({li_if:!0,li_msg:a.data.msg}),setTimeout((function(){t.setData({li_if:!1})}),3e3)},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},get_huifu_zan:function(t){var a=t.currentTarget.dataset.kkk,e=t.currentTarget.dataset.index,i=this,n=s.getCache("userinfo"),u=new Object;u.token=s.globalData.token,u.openid=s.globalData.openid,u.id=this.data.id,u.uid=n.uid,u.hui_id=a,u.much_id=s.siteInfo.uniacid;var r=s.api_root+"User/add_paper_prely";o.POST(r,{params:u,success:function(t){if("success"==t.data.status){wx.vibrateShort();var a=i.data.huifu_list;a[e].is_huifu_zan=0==a[e].is_huifu_zan,a[e].is_huifu_zan_count=0==a[e].is_huifu_zan?parseInt(a[e].is_huifu_zan_count)-1:parseInt(a[e].is_huifu_zan_count)+1,i.setData({huifu_list:a})}else d({content:t.data.msg})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},jubao:function(t){var a=t.kkk,e=t.id,i=this,n=wx.createAnimation({duration:150,timingFunction:"linear"});(i.animation=n).translateY(230).step(),i.setData({animationJbData:n.export(),jubao:!0,kkk:a,type_id:e,select:!1}),setTimeout((function(){n.translateY(0).step(),i.setData({animationJbData:n.export()})}),100)},no_jubao:function(){this.setData({jubao:!1,select:!0})},get_jubao_text:function(t){var a=t.detail.value;this.setData({jubao_text:a})},jubao_submit:function(t){var a=this.data.kkk,e=this,i=(t=s.getCache("userinfo"),new Object);i.token=s.globalData.token,i.openid=s.globalData.openid,i.id=0==this.data.type_id?this.data.id:this.data.type_id,i.uid=t.uid,i.tale_type=a,i.much_id=s.siteInfo.uniacid,i.content=e.data.jubao_text;var n=s.api_root+"User/add_paper_complaint";o.POST(n,{params:i,success:function(t){"success"==t.data.status?(d({content:t.data.msg}),e.setData({jubao:!1})):d({content:t.data.msg})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},add_zan:function(t){var a=t.currentTarget.dataset.kkk,e=s.getCache("userinfo"),i=new Object;i.token=s.globalData.token,i.openid=s.globalData.openid,i.id=this.data.id,i.uid=e.uid,i.much_id=s.siteInfo.uniacid,i.zan_type=1==this.data.info.is_info_zan?1:0,i.applaud_type=a;var u=s.api_root+"User/add_user_zan";wx.vibrateShort();var r=this.data.info;wx.vibrateShort();var c,l,h="info.is_info_zan",_="info.info_zan_count_this";0==r.is_info_zan?this.setData((n(c={},h,!0),n(c,_,r.info_zan_count_this+1),c)):this.setData((n(l={},h,!1),n(l,_,r.info_zan_count_this-1),l)),this.rotate3d(),o.POST(u,{params:i,success:function(t){"success"==t.data.status||d({content:t.data.msg}),t.data.num&&wx.showToast({title:"点赞成功，获得"+t.data.num+"积分",icon:"none",duration:2e3})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},add_sc:function(){var t=s.getCache("userinfo"),a=new Object;a.token=s.globalData.token,a.openid=s.globalData.openid,a.id=this.data.id,a.uid=t.uid,a.much_id=s.siteInfo.uniacid,a.sc_type=1==this.data.info.is_info_sc?1:0,wx.vibrateShort();var e,i,u=this.data.info,r="info.is_info_sc",c="info.info_sc_count_this";0==u.is_info_sc?this.setData((n(e={},r,!0),n(e,c,u.info_sc_count_this+1),e)):this.setData((n(i={},r,!1),n(i,c,u.info_sc_count_this-1),i)),this.rotate3d_sc();var l=s.api_root+"User/add_user_collect";o.POST(l,{params:a,success:function(t){"success"==t.data.status||d({content:t.data.msg})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},hid:function(t){this.setData({reply_and_hui:!1,huifu:!1,select:1,keyboardHeight:0}),this.hideAllPanel()},submit:function(){var t=this,a=s.getCache("userinfo");if(t.data.Submittrue)if("tab1"!=this.data.current||""!=this.data.text||0!=this.data.img_arr.length)if("tab2"!=this.data.current||""!=this.data.file){wx.showLoading({title:"回复中...",mask:!0});var e=new Object;e.token=s.globalData.token,e.openid=s.globalData.openid,e.id=this.data.id,e.uid=a.uid,e.much_id=s.siteInfo.uniacid,e.reply_type="tab1"==this.data.current?0:1,e.text=this.data.text,e.file_ss=this.data.file_ss,e.img_arr=this.data.img_arr,""!=this.data.file?wx.uploadFile({url:s.api_root+"User/img_upload",filePath:t.data.file,name:"sngpic",formData:{token:s.globalData.token,openid:s.globalData.openid,much_id:s.siteInfo.uniacid},header:{"Content-Type":"multipart/form-data"},success:function(a){var i=JSON.parse(a.data);e.file=i.url,t.post(e)},fail:function(t){d({content:"上传错误！",type:"error"})}}):(e.file=this.data.file,t.post(e)),t.setData({text:"",comment:""})}else d({content:"语音内容不能为空"});else d({content:"回复内容不能为空"})},post:function(t){var a=s.api_root+"User/add_paper_reply",e=this;o.POST(a,{params:t,success:function(t){t.data.num&&wx.showToast({title:"回复成功，获得"+t.data.num+"积分",icon:"none",duration:2e3}),"success"==t.data.status?(e.setData({huifu:!1,file:"",img_arr:[],di_msg:!1,select:!0,img_botton:!0,emojiShow:!1,text:"",keyboardHeight:0,Submittrue:!0}),e.get_article_info(1),e.pageScrollToBottom()):d({content:t.data.msg}),wx.hideLoading()},fail:function(){e.setData({Submittrue:!0}),wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},ting_play:function(t){for(var a=this,e=this.data.huifu_list,i=0;i<e.length;i++)e[i].is_voice=!1;this.setData({huifu_list:e});var n=t.currentTarget.dataset.key;r.src=t.currentTarget.dataset.vo,r.play(),e[n].is_voice=!0,this.setData({huifu_list:e,huifu_list_index:n}),r.onEnded((function(t){e[n].is_voice=!1,a.setData({huifu_list:e})}))},ting_stop:function(t){r.stop();var a=t.currentTarget.dataset.key,e=this.data.huifu_list;e[a].is_voice=!1,this.setData({huifu_list:e})},get_article_info:function(){var t=this,a=0<arguments.length&&void 0!==arguments[0]?arguments[0]:0,i=s.api_root+"User/get_article_info",n=this,u=s.getCache("userinfo"),r=new Object;r.token=s.globalData.token,r.openid=s.globalData.openid,r.id=t.data.id,r.uid=u.uid,r.much_id=s.siteInfo.uniacid,r.version=s.version,o.POST(i,{params:r,success:function(i){var s="";if(i.data.info){s=i.data.info.realm_name?e.replaceSpecialChar(i.data.info.realm_name):"",i.data.info.study_content=t.parseEmoji(i.data.info.study_content);for(var o=0;o<i.data.info.study_content.length;o++)i.data.info.study_content[o].content=i.data.info.study_content[o].content.replace(/\u0020/g,"&nbsp;");i.data.info.realm_name=s}i.data.info.num&&wx.showToast({title:"浏览成功，获得"+i.data.info.num+"积分",icon:"none",duration:2e3}),"success"==i.data.status?(n.setData({info:i.data.info}),0!=i.data.info.is_open&&1!=i.data.info.is_buy||wx.hideShareMenu(),n.hui_fu_page(a),n.get_liwu_ph()):(d({content:i.data.msg,duration:0}),setTimeout((function(){d.hide(),"该信息已被删除"==i.data.msg&&n._navback(),"请购买后再查看详情！"==i.data.msg&&n._navback()}),1500));var u=wx.getStorageSync("openId");t.data.info.openid!=u?t.setData({buxianshi:!1}):t.setData({buxianshi:!0})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},hui_fu_page:function(t){var a=this;1==t&&(_=1,a.setData({huifu_list:[]}));var e=s.api_root+"User/get_article_huifu",i=s.getCache("userinfo"),n=new Object;n.token=s.globalData.token,n.openid=s.globalData.openid,n.id=this.data.id,n.uid=i.uid,n.much_id=s.siteInfo.uniacid,n.page=_,n.show_type=f;var u=a.data.huifu_list;o.POST(e,{params:n,success:function(t){if("success"==t.data.status)if(0==t.data.huifu.length)a.setData({di_msg:!0});else{for(var e=0;e<t.data.huifu.length;e++){u.push(t.data.huifu[e]),t.data.huifu[e].reply_content=a.parseEmoji(t.data.huifu[e].reply_content);for(var i=0;i<t.data.huifu[e].huifu_huifu.length;i++)t.data.huifu[e].huifu_huifu[i].duplex_content=a.parseEmoji(t.data.huifu[e].huifu_huifu[i].duplex_content)}a.setData({huifu_list:t.data.huifu})}else d({content:t.data.msg})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},previewOneImage:function(){var t=this,a=(s.getCache("userinfo"),s.api_root+"User/img_upload");wx.chooseImage({count:1,sizeType:["original","compressed"],sourceType:["album","camera"],success:function(e){d({content:"上传中...",type:"loading"});var i=e.tempFilePaths;wx.uploadFile({url:a,filePath:i[0],name:"sngpic",formData:{token:s.globalData.token,openid:s.globalData.openid},header:{"Content-Type":"multipart/form-data"},success:function(a){var e=JSON.parse(a.data);"error"==e.status?d({content:e.msg}):(t.setData({img_arr:t.data.img_arr.concat(e.url),img_botton:!1}),d.hide())},fail:function(t){d({content:"上传错误！",type:"error"})}})}})},del_huifu:function(t){var a=t.id;this.setData({huifu_id:a,huifu_key:t.key,del_mod:!0})},clearOneImage:function(t){var a=t.target.dataset.index,e=this.data.img_arr;e.splice(a,1),this.setData({img_arr:e}),this.setData({img_botton:!0})},get_text:function(t){var a=t.detail.value;this.setData({text:a,isHuiFu:!1})},huifu:function(t){var a=this,e=wx.createAnimation({duration:150,timingFunction:"linear"});(a.animation=e).translateY(400).step(),a.setData({animationData:e.export(),huifu:!0,select:!1,current:"tab1"}),setTimeout((function(){e.translateY(0).step(),a.setData({animationData:e.export()})}),100)},no_huifu:function(){var t=wx.createAnimation({duration:5,timingFunction:"linear"});t.translateY(0).step(),this.setData({animationData:t.export(),huifu:!1,select:!0,reply_and_hui:!1,keyboardHeight:0})},previewImage:function(t){this.setData({show:!1});var a=t.target.dataset.src;wx.previewImage({current:a,urls:this.data.info.image_part})},previewHuiImage:function(t){this.setData({show:!1});var a=t.target.dataset.src,e=t.target.dataset.index;wx.previewImage({current:a,urls:this.data.huifu_list[e].image_part})},previewHuiAndImage:function(t){this.setData({show:!1});var a=t.target.dataset.src;wx.previewImage({current:a,urls:this.data.get_reply_and_info.image_part})},onReachBottom:function(){d({duration:0,content:"加载中",type:"loading",mask:!1}),_+=1,this.hui_fu_page(),d.hide()},play:function(t){var a=this,e=this.data.info;r.src=t.currentTarget.dataset.vo,r.play(),e.is_voice=!0,this.setData({info:e}),r.onEnded((function(t){e.is_voice=!1,a.setData({info:e})}))},stop:function(t){r.stop(),t.currentTarget.dataset.key;var a=this.data.info;a.is_voice=!1,this.setData({info:a})},touchStart:function(){d({duration:0,content:"正在录音",image:s.http_root+"/addons/yl_welore/web/static/wechat/yuyin.gif",mask:!1}),this.start()},touchEnd:function(){d.hide(),this.stop_hf()},start:function(){var t=this;t.setData({file_ss:0}),u.start(c),u.onStart((function(){h=setInterval((function(){var a=t.data.file_ss+1;60<=a&&t.touchEnd(),t.setData({file_ss:a})}),1e3)})),u.onError((function(t){}))},stop_hf:function(){var t=this,a=this;u.stop(),u.onStop((function(e){t.tempFilePath=e.tempFilePath,a.setData({file:e.tempFilePath}),clearInterval(h),h=""}))},play_hf:function(){r.autoplay=!0,r.src=this.data.file,r.play(),r.onPlay((function(){}))},hideModal:function(){this.setData({del_mod:!1,del_msg:!1,tz_del_msg:!1,select:!0,tz_jin_msg:!1})},is_qq_text:function(t){this.setData({is_qq_text:t.detail.value})},del_do:function(){var t=this,a=s.api_root+"User/del_article_huifu",e=s.getCache("userinfo"),i=new Object;i.token=s.globalData.token,i.openid=s.globalData.openid,i.uid=e.uid,i.much_id=s.siteInfo.uniacid,i.paper_id=this.data.info.id,i.id=this.data.huifu_id,i.is_qq_text=this.data.is_qq_text;var n=t.data.huifu_list;o.POST(a,{params:i,success:function(a){"success"==a.data.status?(n.splice(t.data.huifu_key,1),t.setData({del_mod:!1,visible1:!1,del_msg:!1,is_qq_text:"",select:!0,huifu_list:n})):t.setData({del_mod:!1}),d({content:a.data.msg})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},del_tz_do:function(){var t=this,a=s.api_root+"User/del_article",e=s.getCache("userinfo"),i=new Object;i.token=s.globalData.token,i.openid=s.globalData.openid,i.uid=e.uid,i.much_id=s.siteInfo.uniacid,i.paper_id=this.data.info.id,i.is_qq_text=this.data.is_qq_text,o.POST(a,{params:i,success:function(a){"success"==a.data.status?(t.setData({del_mod:!1,visible1:!1,tz_del_msg:!1,is_qq_text:""}),d({content:a.data.msg,duration:0}),setTimeout((function(){d.hide(),t._navback()}),1500)):(t.setData({del_mod:!1}),d({content:a.data.msg}));var e=getCurrentPages();if(e.length>1){var i=e[e.length-2];i.data.tory_list.splice(i.data.dataListindex,1)}},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(t){}})}})},onShareAppMessage:function(t){s.globalData.forward;var a=s.api_root+"User/share",e=new Object,i=wx.getStorageSync("openId");return e.paper_id=this.data.info.id,e.much_id=s.siteInfo.uniacid,e.openid=i,e.token=s.globalData.token,o.POST(a,{params:e,success:function(t){t.data.num&&wx.showToast({title:"转发成功，获得"+t.data.num+"积分",icon:"none",duration:3e3})}}),{title:"分享",path:"/pages/packageA/showOff_article/index?id="+this.data.id+"&type="+this.data.info_type,success:function(t){d({content:"转发成功"})},fail:function(t){d({content:"转发失败"})}}},_navback:function(){var t=getCurrentPages(),a=(t[t.length-1],t[t.length-2]);1!=t.length?(a.setData({show:!1}),wx.navigateBack()):this._backhome()},_backhome:function(){wx.switchTab({url:"/pages/index/index"})},pageScrollToBottom:function(){wx.createSelectorQuery().select("#page").boundingClientRect((function(t){console.log(t),wx.pageScrollTo({scrollTop:t.bottom})}))},showEmoji:function(){this.setData({functionShow:!1,emojiShow:this.data._keyboardShow||!this.data.emojiShow,keyboardHeight:0})},insertEmoji:function(t){var a=t.detail.emotionName,e=this.data,i=e.cursor,n=e.text,s=e.get_reply_and_text;if(e.isHuiFu){var o=s.slice(0,i)+a+s.slice(i);this.setData({get_reply_and_text:o})}else{var d=n.slice(0,i)+a+n.slice(i);this.setData({text:d})}this.setData({cursor:i+a.length})},deleteEmoji:function(){var t=this.data.cursor,a=this.data.text,e="",i=0,n=6,s=t-n;s<0&&(s=0,n=t);var o=a.slice(s,t),d=o.match(/\[([\u4e00-\u9fa5\w]+)\]$/g);if(d){var u=d[0],r=n-u.length;if(this.emojiNames.indexOf(u)>=0){var c=o.replace(u,"");e=a.slice(0,s)+c+a.slice(t),i=s+r}}else{var l=t-1;l<0&&(l=0),e=a.slice(0,l)+a.slice(t),i=l}this.setData({text:e,cursor:i})},onBlur:function(t){this.data._keyboardShow=!1,this.data.cursor=t.detail.cursor||0,this.setData({keyboardHeight:0})},isHuiFu:function(){this.data._keyboardShow=!0,this.setData({isHuiFu:!0}),this.hideAllPanel()},isHuiFuNo:function(){this.data._keyboardShow=!0,this.setData({isHuiFu:!1}),this.hideAllPanel()},hideAllPanel:function(){this.setData({functionShow:!1,emojiShow:!1})},onConfirm:function(){this.onsend()},onsend:function(){this.data.text;var t=this.parseEmoji(this.data.text);this.setData({parsedComment:t,text:""})},onkeyboardHeightChange:function(t){var a=t.detail.height;this.setData({keyboardHeight:a})},others:function(t){}});
},{isPage:true,isComponent:true,currentFile:'pages/packageA/showOff_article/index.js'});require("pages/packageA/showOff_article/index.js");