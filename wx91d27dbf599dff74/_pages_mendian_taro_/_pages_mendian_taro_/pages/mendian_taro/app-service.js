var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/components/abnormal/abnormal',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/components/address/address',{"component":true,"usingComponents":{"address-layer":"/pages/common-components/address-layer/index"},"componentPlaceholder":{"address-layer":"view"},"__warning__":"invalid page.json [\"componentPlaceholder\"]"});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/components/baseInfo/baseInfo',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/components/baseMore/baseMore',{"component":true,"usingComponents":{"coupon":"../coupon/coupon","promotion":"../promotion/promotion"}});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/components/bottomTab/bottomTab',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/components/businessInfo/businessInfo',{"component":true,"usingComponents":{"storeTip-comp":"../storeTip/storeTip"}});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/components/cartDot/cartDot',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/components/cartItem/cartItem',{"component":true,"usingComponents":{"image-loader":"../image-loader/image-loader","cartNum":"../cartNum/cartNum"}});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/components/cartNum/cartNum',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/components/cartPop/cartPop',{"component":true,"usingComponents":{"popup":"../common/popup/popup","cartItem":"../cartItem/cartItem","productCountTips":"../productCountTips/productCountTips","storeTip":"../storeTip/storeTip","loading":"../common/loading/loading"}});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/components/carts/carts',{"component":true,"usingComponents":{"product-count-tips":"../productCountTips/productCountTips","cartPop":"../cartPop/cartPop","settles-account":"../settleAccounts/settleAccounts","couponCartLayer":"../common/mlayer/mlayer","couponCart":"../coupon/coupon"}});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/components/common/image/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/components/common/loading/loading',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/components/common/mlayer/mlayer',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/components/common/nomore/nomore',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/components/common/popup/popup',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/components/common/popupPro/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/components/common/tab/tab',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/components/coupon/coupon',{"component":true,"usingComponents":{"couponMdList":"../couponMdList/couponMdList","storeTip-comp":"../storeTip/storeTip"}});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/components/couponMdList/couponMdList',{"component":true,"usingComponents":{"image-loader":"../image-loader/image-loader"}});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/components/favourableModel/favourableModel',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/components/image-loader/image-loader',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/components/leftMenu/leftMenu',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/components/location/location',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/components/newCouponLayer/newCouponLayer',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/components/productCountTips/productCountTips',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/components/productItem/productItem',{"component":true,"usingComponents":{"image-loader":"../image-loader/image-loader","cart-num":"../cartNum/cartNum","product-count-tips":"../productCountTips/productCountTips"}});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/components/promotion/promotion',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/components/rightList/rightList',{"component":true,"usingComponents":{"goods-item":"../productItem/productItem","no-more":"../common/nomore/nomore","mloading":"../common/loading/loading","no-data":"../storeTip/storeTip","skeleton":"../skeleton/skeleton","sort":"../sort/sort"}});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/components/search/search',{"component":true,"usingComponents":{"storeTip-comp":"../storeTip/storeTip"}});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/components/settleAccounts/settleAccounts',{"component":true,"usingComponents":{"favourable-model":"../../components/favourableModel/favourableModel"}});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/components/skeleton/skeleton',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/components/sort/sort',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/components/specModal/index',{"component":true,"usingComponents":{"ImagePro":"../../components/common/image/index","PopupPro":"../../components/common/popupPro/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/components/storeLayer/storeLayer',{"component":true,"usingComponents":{"storeTip-comp":"../storeTip/storeTip"}});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/components/storeTip/storeTip',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/pages/index/index',{"usingComponents":{"storeLayer-comp":"../../components/storeLayer/storeLayer","storeTip-comp":"../../components/storeTip/storeTip","coupon":"../../components/coupon/coupon","promotion":"../../components/promotion/promotion","businessInfo":"../../components/businessInfo/businessInfo","baseMore":"../../components/baseMore/baseMore","baseMoreLayer":"../../components/common/mlayer/mlayer","couponCartLayer":"../../components/common/mlayer/mlayer","couponCart":"../../components/coupon/coupon","baseInfo":"../../components/baseInfo/baseInfo","tab":"../../components/common/tab/tab","bottom-tab":"../../components/bottomTab/bottomTab","no-more":"../../components/common/nomore/nomore","mloading":"../../components/common/loading/loading","nav-bar":"/components/nav-bar/nav-bar","location":"../../components/location/location","left-menu":"../../components/leftMenu/leftMenu","right-list":"../../components/rightList/rightList","skeleton":"../../components/skeleton/skeleton","cartPop":"../../components/cartPop/cartPop","settles-account":"../../components/settleAccounts/settleAccounts","cart-dot":"../../components/cartDot/cartDot","carts":"../../components/carts/carts","address-layer":"../../components/address/address","spec-modal":"../../components/specModal/index","login-layer":"/pages/common-components/login-layer/login-layer","newCouponLayer":"../../components/newCouponLayer/newCouponLayer"},"componentPlaceholder":{"login-layer":"view"},"navigationStyle":"custom","disableScroll":true,"__warning__":"invalid page.json [\"componentPlaceholder\"]"});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/pages/item/item',{"usingComponents":{"storeTip-comp":"../../components/storeTip/storeTip","coupon":"../../components/coupon/coupon","promotion":"../../components/promotion/promotion","baseMoreLayer":"../../components/common/mlayer/mlayer","tab":"../../components/common/tab/tab","cart-num":"../../components/cartNum/cartNum","product-count-tips":"../../components/productCountTips/productCountTips","cart-dot":"../../components/cartDot/cartDot","carts":"../../components/carts/carts","address-layer":"../../components/address/address","cartPop":"../../components/cartPop/cartPop","spec-modal":"../../components/specModal/index","nav-bar":"/components/nav-bar/nav-bar"},"navigationStyle":"custom"});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/pages/mergeOrder/mergeOrder',{"usingComponents":{"storeLayer-comp":"../../components/storeLayer/storeLayer","storeTip-comp":"../../components/storeTip/storeTip","pro-item":"../../components/productItem/productItem","no-more":"../../components/common/nomore/nomore","bottom-tab":"../../components/bottomTab/bottomTab","no-data":"../../components/storeTip/storeTip","mloading":"../../components/common/loading/loading","cart-dot":"../../components/cartDot/cartDot","carts":"../../components/carts/carts","nav-bar":"/components/nav-bar/nav-bar","sort":"../../components/sort/sort","address-layer":"../../components/address/address","spec-modal":"../../components/specModal/index","login-layer":"/pages/common-components/login-layer/login-layer"},"componentPlaceholder":{"login-layer":"view"},"navigationStyle":"custom","disableScroll":true,"__warning__":"invalid page.json [\"componentPlaceholder\"]"});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/pages/store/businessQualification/businessQualification',{"usingComponents":{"storeTip-comp":"../../../components/storeTip/storeTip","mloading":"../../../components/common/loading/loading"},"navigationBarTitleText":"营业资质"});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/pages/store/changeStore/changeStore',{"usingComponents":{"abnormal":"../../../components/abnormal/abnormal","storeTip":"../../../components/storeTip/storeTip","location":"../../../components/location/location"},"navigationBarTitleText":"选择门店"});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/pages/store/changeStoreNav/changeStore',{"usingComponents":{"abnormal":"../../../components/abnormal/abnormal","storeTip":"../../../components/storeTip/storeTip","location":"../../../components/location/location"},"navigationStyle":"custom","navigationBarTitleText":"选择门店"});__wxCodeSpace__.addComponentStaticConfig('pages/mendian_taro/pages/store/search/search',{"usingComponents":{"search":"../../../components/search/search","pro-item":"../../../components/productItem/productItem","no-more":"../../../components/common/nomore/nomore","bottom-tab":"../../../components/bottomTab/bottomTab","no-data":"../../../components/storeTip/storeTip","mloading":"../../../components/common/loading/loading","cart-dot":"../../../components/cartDot/cartDot","carts":"../../../components/carts/carts","sort":"../../../components/sort/sort","spec-modal":"../../../components/specModal/index","address-layer":"../../../components/address/address"},"navigationBarTitleText":"搜索","disableScroll":true});__wxCodeSpace__.addTemplateDependencies("pages/mendian_taro/pages/index/index",["common/toast/toast"]);__wxCodeSpace__.addTemplateDependencies("pages/mendian_taro/pages/item/item",["common/toast/toast"]);__wxCodeSpace__.addTemplateDependencies("pages/mendian_taro/pages/mergeOrder/mergeOrder",["common/toast/toast"]);__wxCodeSpace__.addTemplateDependencies("pages/mendian_taro/pages/store/businessQualification/businessQualification",["common/toast/toast"]);__wxCodeSpace__.addTemplateDependencies("pages/mendian_taro/pages/store/changeStore/changeStore",["common/toast/toast"]);__wxCodeSpace__.addTemplateDependencies("pages/mendian_taro/pages/store/changeStoreNav/changeStore",["common/toast/toast"]);__wxCodeSpace__.addTemplateDependencies("pages/mendian_taro/pages/store/search/search",["common/toast/toast"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23 || [];
__WXML_GLOBAL__.ops_set.$gwx23=z;
__WXML_GLOBAL__.ops_init.$gwx23=true;
var nv_require=function(){var nnm={"p_./pages/mendian_taro/components/coupon/coupon.wxs":np_0,"p_./pages/mendian_taro/components/newCouponLayer/util.wxs":np_1,"p_./pages/mendian_taro/utils/imageUrl.wxs":np_2,"p_./pages/mendian_taro/utils/price.wxs":np_3,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/mendian_taro/components/baseInfo/baseInfo.wxml']={};
f_['./pages/mendian_taro/components/baseInfo/baseInfo.wxml']['parseImgUrl'] =f_['./pages/mendian_taro/utils/imageUrl.wxs'] || nv_require("p_./pages/mendian_taro/utils/imageUrl.wxs");
f_['./pages/mendian_taro/components/baseInfo/baseInfo.wxml']['parseImgUrl']();

f_['./pages/mendian_taro/components/cartItem/cartItem.wxml']={};
f_['./pages/mendian_taro/components/cartItem/cartItem.wxml']['parseImgUrl'] =f_['./pages/mendian_taro/utils/imageUrl.wxs'] || nv_require("p_./pages/mendian_taro/utils/imageUrl.wxs");
f_['./pages/mendian_taro/components/cartItem/cartItem.wxml']['parseImgUrl']();
f_['./pages/mendian_taro/components/cartItem/cartItem.wxml']['common'] =f_['./pages/mendian_taro/utils/price.wxs'] || nv_require("p_./pages/mendian_taro/utils/price.wxs");
f_['./pages/mendian_taro/components/cartItem/cartItem.wxml']['common']();

f_['./pages/mendian_taro/components/cartPop/cartPop.wxml']={};
f_['./pages/mendian_taro/components/cartPop/cartPop.wxml']['parseImgUrl'] =f_['./pages/mendian_taro/utils/imageUrl.wxs'] || nv_require("p_./pages/mendian_taro/utils/imageUrl.wxs");
f_['./pages/mendian_taro/components/cartPop/cartPop.wxml']['parseImgUrl']();

f_['./pages/mendian_taro/components/coupon/coupon.wxml']={};
f_['./pages/mendian_taro/components/coupon/coupon.wxml']['coupon'] =f_['./pages/mendian_taro/components/coupon/coupon.wxs'] || nv_require("p_./pages/mendian_taro/components/coupon/coupon.wxs");
f_['./pages/mendian_taro/components/coupon/coupon.wxml']['coupon']();

f_['./pages/mendian_taro/components/coupon/coupon.wxs'] = nv_require("p_./pages/mendian_taro/components/coupon/coupon.wxs");
function np_0(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({nv_classMap:(function (nv_type){var nv_couponList = ['','coupon-color-red','coupon-color-green'];if (nv_couponList[((nt_0=(nv_type),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))])return(nv_couponList[((nt_1=(nv_type),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))]);;return('')}),});return nv_module.nv_exports;}

f_['./pages/mendian_taro/components/couponMdList/couponMdList.wxml']={};
f_['./pages/mendian_taro/components/couponMdList/couponMdList.wxml']['parseImgUrl'] =f_['./pages/mendian_taro/utils/imageUrl.wxs'] || nv_require("p_./pages/mendian_taro/utils/imageUrl.wxs");
f_['./pages/mendian_taro/components/couponMdList/couponMdList.wxml']['parseImgUrl']();

f_['./pages/mendian_taro/components/newCouponLayer/newCouponLayer.wxml']={};
f_['./pages/mendian_taro/components/newCouponLayer/newCouponLayer.wxml']['util'] =f_['./pages/mendian_taro/components/newCouponLayer/util.wxs'] || nv_require("p_./pages/mendian_taro/components/newCouponLayer/util.wxs");
f_['./pages/mendian_taro/components/newCouponLayer/newCouponLayer.wxml']['util']();

f_['./pages/mendian_taro/components/newCouponLayer/util.wxs'] = nv_require("p_./pages/mendian_taro/components/newCouponLayer/util.wxs");
function np_1(){var nv_module={nv_exports:{}};var nv_getCouponListHeight = (function (nv_lenght){var nv_dialogHeight = ['coupon-height-1','coupon-height-2','coupon-height-3'];return(nv_dialogHeight[((nt_0=(nv_lenght - 1),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))])});nv_module.nv_exports = ({nv_getHeight:nv_getCouponListHeight,});return nv_module.nv_exports;}

f_['./pages/mendian_taro/components/productItem/productItem.wxml']={};
f_['./pages/mendian_taro/components/productItem/productItem.wxml']['parseImgUrl'] =f_['./pages/mendian_taro/utils/imageUrl.wxs'] || nv_require("p_./pages/mendian_taro/utils/imageUrl.wxs");
f_['./pages/mendian_taro/components/productItem/productItem.wxml']['parseImgUrl']();
f_['./pages/mendian_taro/components/productItem/productItem.wxml']['common'] =f_['./pages/mendian_taro/utils/price.wxs'] || nv_require("p_./pages/mendian_taro/utils/price.wxs");
f_['./pages/mendian_taro/components/productItem/productItem.wxml']['common']();

f_['./pages/mendian_taro/components/settleAccounts/settleAccounts.wxml']={};
f_['./pages/mendian_taro/components/settleAccounts/settleAccounts.wxml']['common'] =f_['./pages/mendian_taro/utils/price.wxs'] || nv_require("p_./pages/mendian_taro/utils/price.wxs");
f_['./pages/mendian_taro/components/settleAccounts/settleAccounts.wxml']['common']();

f_['./pages/mendian_taro/pages/item/item.wxml']={};
f_['./pages/mendian_taro/pages/item/item.wxml']['price'] =f_['./common/wxs/price.wxs'] || nv_require("p_./common/wxs/price.wxs");
f_['./pages/mendian_taro/pages/item/item.wxml']['price']();

f_['./pages/mendian_taro/pages/store/changeStore/changeStore.wxml']={};
f_['./pages/mendian_taro/pages/store/changeStore/changeStore.wxml']['parseImgUrl'] =f_['./pages/mendian_taro/utils/imageUrl.wxs'] || nv_require("p_./pages/mendian_taro/utils/imageUrl.wxs");
f_['./pages/mendian_taro/pages/store/changeStore/changeStore.wxml']['parseImgUrl']();

f_['./pages/mendian_taro/pages/store/changeStoreNav/changeStore.wxml']={};
f_['./pages/mendian_taro/pages/store/changeStoreNav/changeStore.wxml']['parseImgUrl'] =f_['./pages/mendian_taro/utils/imageUrl.wxs'] || nv_require("p_./pages/mendian_taro/utils/imageUrl.wxs");
f_['./pages/mendian_taro/pages/store/changeStoreNav/changeStore.wxml']['parseImgUrl']();

f_['./pages/mendian_taro/utils/imageUrl.wxs'] = nv_require("p_./pages/mendian_taro/utils/imageUrl.wxs");
function np_2(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_src,nv_size,nv_flag){if (!nv_src){return};if (nv_src){if (nv_src.nv_substring(0,1) == '/'){nv_src = nv_src.nv_substring(1)}};if (!nv_size){nv_size = '200x200'};var nv_indexs = ['10','11','12','13','14','20','30'];var nv_index = nv_indexs[((nt_0=(Math.nv_floor(Math.nv_random() * nv_indexs.nv_length)),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))];var nv_reduce = '!q80';var nv_url = '';if (nv_src.nv_indexOf('.com/') !== -1){nv_url = nv_src + nv_reduce} else if (nv_flag){nv_url = 'https://img' + nv_index + '.360buyimg.com/n1/s' + nv_size + '_' + nv_src + nv_reduce} else {nv_url = 'https://m.360buyimg.com/n1/s' + nv_size + '_' + nv_src + nv_reduce};return(nv_url)});return nv_module.nv_exports;}

f_['./pages/mendian_taro/utils/price.wxs'] = nv_require("p_./pages/mendian_taro/utils/price.wxs");
function np_3(){var nv_module={nv_exports:{}};var nv_filter = ({nv_price:(function (nv_num,nv_price){return(nv_price.nv_toString().nv_split('.')[((nt_0=(nv_num),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))])}),nv_parseInt:(function (nv_num){return(nv_parseInt(nv_num))}),nv_turnNumber:(function (nv_num){return(Number)(nv_num)}),});nv_module.nv_exports = ({nv_price:nv_filter.nv_price,nv_parseInt:nv_filter.nv_parseInt,nv_turnNumber:nv_filter.nv_turnNumber,});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx23();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mendian_taro/components/newCouponLayer/ptag.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=require("../../utils/util");Object.defineProperty(exports,"addClickPtag",{enumerable:!0,get:function(){return e.addClickPtag}}),Object.defineProperty(exports,"addExposure",{enumerable:!0,get:function(){return e.addExposure}});exports.CLICK_PTAG={couponGoUse:"7687.5.21"},exports.EXP_PTAG={coupon_dialog_exp:"7687.5.20"};
},{isPage:false,isComponent:false,currentFile:'pages/mendian_taro/components/newCouponLayer/ptag.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mendian_taro/components/specModal/flatten.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function r(e,t){for(var n=0;n<e.length;n++){var a=e[n];Array.isArray(a)?r(a,t):t.push(a)}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.flatten=function(e){var t=[];return r(e,t),t};
},{isPage:false,isComponent:false,currentFile:'pages/mendian_taro/components/specModal/flatten.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mendian_taro/components/specModal/format.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var r=function(){function r(r,e){var t=[],i=!0,n=!1,a=void 0;try{for(var l,o=r[Symbol.iterator]();!(i=(l=o.next()).done)&&(t.push(l.value),!e||t.length!==e);i=!0);}catch(r){n=!0,a=r}finally{try{!i&&o.return&&o.return()}finally{if(n)throw a}}return t}return function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return r(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),e=function(r){if(!r)return r;var e=r;return e=e.replace(/[^0-9|.]/g,""),e=e.replace(/^0+/,""),/\./.test(e)||(e+=".00"),/^\./.test(e)&&(e="0"+e),e};exports.format=function(t){var i=t,n=i.jdPrice,a=i.originalPrice,l=i.state,o=i.availableNum,u=i.adWord,c=e(n),s=e(a),f=Number(n),v=Number(a);if(f>=0&&c&&"1"===l){var b=c.split(".");if(2===b.length){var d=r(b,2),y=d[0],h=d[1];i.intPrice=y,i.floatPrice=h}i.originalPrice=s,i.isNullPrice=!1,i.showOriginPrice=!(f>=v);var m=Number(o);i.showAvailableNum=m<=5&&m>0}else i.isNullPrice=!0;return u&&u.length>45&&(i.adWord=u.substr(0,45)+"..."),i};
},{isPage:false,isComponent:false,currentFile:'pages/mendian_taro/components/specModal/format.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mendian_taro/model/apiFilter.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.couponFilter=function(e,s){var a=s.body;if((0,n.isJingXi)()){var r=e.data,p=(void 0===r?{}:r).functionId;if("shop_storeInfo"==p)a.coupon=[];else if("shop_couponAll"==p)a.canDrawCouponInfos=[],a.canUseCouponInfos=[];else if("shop_couponCanDraw"==p)a.canDrawCouponInfos=[];else if("shop_couponCanUse"==p)a.canUseCouponInfos=[];else if("shop_cartAllCoupon"==p)a.canDrawCouponInfos=[],a.canUseCouponInfos=[];else if("shop_cartCouponSubtotal"==p)a.canDrawCoupons=[],a.canUseCoupons=[];else if((0,o.includes)(["shop_getCart","shop_cart_changeItemNum","shop_cart_delItem","shop_cart_addItem","shop_cart_checkOrUncheckItem","shop_cart_clearCart"],p))a.showCoupon&&(a.showCoupon="0");else if("shop_wareInfo"==p&&a.couponInfo)for(var c in a.couponInfo)if(Object.hasOwnProperty.call(a.couponInfo,c)){var u=a.couponInfo[c];Array.isArray(u)?a.couponInfo[c]=[]:"string"==typeof u&&(a.couponInfo[c]="")}}};var o=require("@base/array"),n=require("../utils/util");
},{isPage:false,isComponent:false,currentFile:'pages/mendian_taro/model/apiFilter.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mendian_taro/model/basedata.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t,r){return t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function t(e){Object.assign(U,e)}function r(e){return e?U[e]:U}function o(){m&&(n(),i())}function n(){for(var e in U)Object.hasOwnProperty.call(U,e)&&(x.hasOwnProperty(e)?U[e]=x[e]:delete U[e])}function i(){try{c().then(s).catch(s),u(),t({systemInfo:wx.getSystemInfoSync()})}catch(e){console.error("get uuid or appid fail",e),I.bizHelper.exceptionReport(I.bizHelper.excIds.trycatch,{error:e})}d()}function a(e){if(void 0!==e.wqAddr||void 0!==e.wq_addr){var t=void 0;void 0!==e.syncAddr?t=e.syncAddr:void 0!==e.sync_addr&&(t=e.sync_addr),(0,f.useAddr)(e.wqAddr||e.wq_addr,!!t)}}function d(){t({userLoginInfo:{pt_pin:(0,l.get)("pt_pin"),ticket:(0,l.get)("ticket")}})}function c(){return new Promise(function(e){(0,l.get)("open_id")?e():(0,g.createTimeout)(function(){(0,p.getLoginPromise)({mode:"silent"}).then(e).catch(e)},0)})}function s(){var e=(0,l.get)("open_id")||(0,l.get)("visitkey"),r={deviceUUId:e,cartUUId:e};t({deviceUUId:r.deviceUUId,cartUUId:r.cartUUId}),h&&h()}function u(){var e=wx.getAccountInfoSync();0===r().venderId.length&&t({venderId:e.miniProgram.appId})}Object.defineProperty(exports,"__esModule",{value:!0}),exports.globalData=void 0,exports.setGlobalData=t,exports.getGlobalData=r,exports.getLocationForApiInfo=function(){var e=r();return{orderLng:e.orderLng,orderLat:e.orderLat,locationId:e.locationId}},exports.getShopInfoForApiInfo=function(){var e=r();return{storeId:e.storeId,appId:e.appId,venderId:e.venderId}},exports.jumpOtherPage=function(){var e=!(arguments.length>0&&void 0!==arguments[0])||arguments[0];t({onShowCarried:e,updateCartNum:e})},exports.jumpInnerPage=function(){t({onShowCarried:!(arguments.length>0&&void 0!==arguments[0])||arguments[0]})},exports.closeJumpFlag=function(){t({onShowCarried:!1,updateCartNum:!1})},exports.markSwitchStore=function(){t({hasCheckedStore:!0})},exports.closeSwitchStoreFlag=function(){t({hasCheckedStore:!1})},exports.closeLoginFlag=function(){t({afterLoginTodoRequest:!1,afterLoginTodoRequestNextCtrl:null})},exports.getShareInfo=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.title,o=void 0===t?"":t,n=e.sku,i=void 0===n?"":n,a=e.imageUrl,d=void 0===a?"":a,c=r(),s=c.storeId,u=c.storeName,l=c.venderId,g=c.storeImgUrl,I="pages/mendian_taro/pages/index/index?storeId="+s+"&venderId="+l;i&&(I+="&skuId="+i);var f={title:o||u,path:I};return f.imageUrl=(0,v.forceHttps)(d||(0,p.formatMainImgUrl)(g,"500x400")),f},exports.extendQuery=function(o){for(var n in o)t(e({},n,o[n]?o[n].toString().trim():o[n]));console.info("---- globalData data",r())},exports.defaultQuery=function(e){var t=(arguments.length>1&&void 0!==arguments[1]?arguments[1]:{}).init;(void 0===t?!(0,p.lastPageIsMendian)():t)&&o(),e.appId||r("appId")||(e.appId=e.venderId||""),a(e),m=!0},exports.saveStoreImg=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";r("storeImgUrl")||t({storeImgUrl:(0,v.forceHttps)((0,p.formatMainImgUrl)(e,{size:750}))})},exports.waitForDataInit=function(){return new Promise(function(e){r("deviceUUId")?e():h=e})};var l=require("@base/cookie"),p=require("../utils/util"),g=require("../../../common/timer-manage"),I=require("../utils/biz"),f=require("../utils/locationHelper"),v=require("@base/url"),m=!1,h=null,x={systemInfo:null,userLoginInfo:{},deviceUUId:"",cartUUId:"",bizType:1,source:"wxstore",skuId:"",couponId:"",promotionId:"",venderSource:3,venderId:"",storeId:"",appId:"",storeName:"",storeStatus:"",isSfc:!1,orderLng:"0",orderLat:"0",locationId:"0-0-0-0",addressText:"",storeImgUrl:"",navHeight:null,capsuleHeight:null,onShowCarried:!1,isLoginNo2Yes:!1,hasCheckedStore:!1,updateCartNum:!1,afterLoginTodoRequest:!1,afterLoginTodoRequestNextCtrl:null,featureFlag:0,channelType:0,clearSuccess:!1,noLocationAuthorize:!1,rec_broker:"",source_rd:"",jumpToNewProductDetailPageSwitch:!0},U=exports.globalData=Object.assign({},x);i();
},{isPage:false,isComponent:false,currentFile:'pages/mendian_taro/model/basedata.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mendian_taro/pages/index/ptag.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=require("../../utils/util");Object.defineProperty(exports,"addClickPtag",{enumerable:!0,get:function(){return e.addClickPtag}}),Object.defineProperty(exports,"addExposure",{enumerable:!0,get:function(){return e.addExposure}});exports.CLICK_PTAG={searchBar:"7687.1.1",addrCtrl:"7687.5.1",switchStore:"7687.5.2",couponTag:"7687.5.3",tab_all:"7687.5.4",tab_storeInfo:"7687.5.5",category1:"7687.5.6",category2:"7687.5.7",category2Btn_more:"7687.5.8",sort_default:"7687.5.9",sort_sales:"7687.5.10",sort_price:"7687.5.11",tab_cutPrice:"7687.5.12",tab_sale:"7687.5.13",addCart:"7687.5.14",reduceCart:"7687.5.15",goods:"7687.5.16",cart:"7687.5.19",cartFoldOrNot:"7687.4.1",cartGoodsSelect:"7687.4.2",cartChangeGoodsCount:"7687.4.3",cartToSettlement:"7687.4.4"},exports.EXP_PTAG={index:"7687.5.17",goods_exp:"7687.5.18"};
},{isPage:false,isComponent:false,currentFile:'pages/mendian_taro/pages/index/ptag.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mendian_taro/pages/item/ptag.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.addClickPtag=exports.CLICK_PTAG=void 0,exports.addExposure=function(){return(0,o.addExposure)(e)};var o=require("../../utils/util"),e="7418.43.1";exports.CLICK_PTAG={addCart:"7418.43.2",saleFloor:"7418.43.3",drawCoupon:"7418.43.4",gotoShop:"7418.43.5",callShop:"7418.43.6",callShop_multiPhones:"7418.43.7",callShop_confirm:"7418.43.8"};exports.addClickPtag=o.addClickPtag;
},{isPage:false,isComponent:false,currentFile:'pages/mendian_taro/pages/item/ptag.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mendian_taro/pages/mergeOrder/ptag.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.CLICK_PTAG=void 0,exports.addClickPtag=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:1,a=arguments[2];return 1==r&&(t=t.replace(/^7687.2/,"7687.3")),(0,e.addClickPtag)(t,a)};var e=require("../../utils/util");exports.CLICK_PTAG={goods:"7687.2.1",tab_default:"7687.2.2",tab_sales:"7687.2.3",tab_price:"7687.2.4",selectSpec:"7687.2.5",addCart:"7687.2.6"};
},{isPage:false,isComponent:false,currentFile:'pages/mendian_taro/pages/mergeOrder/ptag.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mendian_taro/pages/store/search/ptag.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=require("../../../utils/util");Object.defineProperty(exports,"addClickPtag",{enumerable:!0,get:function(){return e.addClickPtag}}),Object.defineProperty(exports,"addExposure",{enumerable:!0,get:function(){return e.addExposure}});exports.EXPOSURE_PTAG={noRes:"7687.1.5"},exports.CLICK_PTAG={searchHistory:"7687.1.2",clearHistory:"7687.1.3",doSearch:"7687.1.4",selectSpec:"7687.1.6",addCart:"7687.1.7"};
},{isPage:false,isComponent:false,currentFile:'pages/mendian_taro/pages/store/search/ptag.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mendian_taro/report/constant.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.HOME_PAGE_ID="W_jdgwxcx_StoreDetails",exports.PRODUCT_EDIT="W_jdgwxcx_ShopStore_PNumEdit",exports.FIRST_ADD="W_jdgwxcx_ShopStore_FirstAdd",exports.GO_PAY="W_jdgwxcx_ShopStore_Pay_Pay",exports.CART_EDIT="W_jdgwxcx_ShopStore_Pay_PNumEdit",exports.HOME_PV_PAGE_ID="W_jdgwxcx_ShopStore_Main",exports.ITEM_PAGE_ID="W_jdgwxcx_productdetail",exports.ITEM_ADD="W_jdgwxcx_productdetail_addtocawxcx_productdetail_addtocart",exports.MERGE_PAGE_ID="W_jdgwxcx_ShopStore_Addon",exports.SEARCH_PAGE_ID="W_jdgwxcx_ShopStore_SearchResult";
},{isPage:false,isComponent:false,currentFile:'pages/mendian_taro/report/constant.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mendian_taro/report/report.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.REPORT=void 0;var e=Object.assign||function(e){for(var o=1;o<arguments.length;o++){var r=arguments[o];for(var t in r)Object.prototype.hasOwnProperty.call(r,t)&&(e[t]=r[t])}return e},o=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../api/JDReport/JDReport")).default.init(),r=e({},o,{click:function(r){console.log("门店点击params",r),o.click(e({},r))},exposure:function(r){console.log("门店曝光params",r),o.exposure(e({},r))},pv:function(r){console.log("门店pv参数",r),o.pv(e({},r))}});exports.REPORT=r;
},{isPage:false,isComponent:false,currentFile:'pages/mendian_taro/report/report.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mendian_taro/service/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function o(o){o.forEach(function(o){o.canAddon=!o.canAddon})}Object.defineProperty(exports,"__esModule",{value:!0});var t=Object.assign||function(o){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var e in a)Object.prototype.hasOwnProperty.call(a,e)&&(o[e]=a[e])}return o},a=require("../model/basedata"),e=function(o){return o&&o.__esModule?o:{default:o}}(require("../utils/request")),n=require("../utils/util");exports.default={getCoupon:function o(t){return e.default.get("shop/coupon/draw",{appid:"wxapp_daojia",functionId:"shop_couponDraw",body:JSON.stringify(t)}).then((0,n.commonFetchLoginHandle)(o,t))},getCouponDataDraw:function(o){var t=(0,a.getGlobalData)(),n=t.venderId,r=t.storeId,d=t.appId;return e.default.get("shop/coupon/canDraw",{appid:"wxapp_daojia",functionId:"shop_couponCanDraw",body:JSON.stringify({venderId:n,storeId:r,appId:d})},{showLoading:{title:"加载中..."}}).then(function(o){if(console.log("~~~~~~ shop_couponCanDraw ~~~~~",o),o.body.errorCode)throw o;var t=o.body.canDrawCouponInfos||[];return t.forEach(function(o){o.desLayer=!1}),t})},getCouponDataUse:function(o){var t=(0,a.getGlobalData)(),n=t.venderId,r=t.storeId,d=t.appId;return e.default.get("shop/coupon/canUse",{appid:"wxapp_daojia",functionId:"shop_couponCanUse",body:JSON.stringify({venderId:n,storeId:r,appId:d})},{showLoading:{title:"加载中..."}}).then(function(o){if(console.log("~~~~~~ shop_couponCanUse ~~~~~",o),o.body.errorCode)throw o;var t=o.body.canUseCouponInfos||[];return t.forEach(function(o){o.desLayer=!1}),t})},getCouponDataAll:function(o){var t=(0,a.getGlobalData)(),n=t.venderId,r=t.storeId,d=t.appId;return e.default.get("shop/coupon/all",{appid:"wxapp_daojia",functionId:"shop_couponAll",body:JSON.stringify({venderId:n,storeId:r,appId:d})},{showLoading:{title:"加载中..."}}).then(function(t){if(console.log("~~~~~~ shop_couponAll ~~~~~",t),!t.body.errorCode){var a=t.body.canDrawCouponInfos,e=t.body.canUseCouponInfos;a&&a.forEach(function(o){o.desLayer=!1}),e&&e.forEach(function(o){o.desLayer=!1}),o.setData({couponDataDraw:a,couponDataUse:e,couponNumStatus:!1})}})},getPromotionData:function(t){return e.default.get("shop/promotion/getAll",{appid:"wxapp_daojia",functionId:"shop_promotion_getall",body:JSON.stringify({storeId:(0,a.getGlobalData)().storeId,appId:(0,a.getGlobalData)().appId})}).then(function(a){!a.body.errorCode&&a.body.length?(o(a.body),t.setData({promotionData:a.body,promotionDataAll:a.body.length,promotionApiStatus:!0})):t.setData({promotionData:[],promotionApiStatus:!1})})},getBaseInfoData:function(o){var n=(0,a.getGlobalData)(),r=n.venderId,d=n.storeId,p=n.appId,i=n.orderLng,s=n.orderLat,u=n.deviceUUId,c=n.locationId;return e.default.get("shop/store/info",{appid:"wxapp_daojia",functionId:"shop_storeInfo",body:JSON.stringify(t({venderId:r,storeId:d,appId:p,orderLng:i,orderLat:s,locationId:c,deviceUUId:u},o))},{showLoading:{title:"加载中..."}})},getBusinessInfoData:function(o){return e.default.get("shop/store/tab",{appid:"wxapp_daojia",functionId:"shop_storeTab",body:JSON.stringify({storeId:(0,a.getGlobalData)().storeId,appId:(0,a.getGlobalData)().appId})},{showLoading:{title:"加载中..."}}).then(function(t){if(t.body.errorCode)o.setData({businessNetStatus:!1,businessNetLoad:!1});else{var a=t.body;o.setData({businessNetLoad:!0,businessNetStatus:!0,businessInfoData:a,customerPhone:a.customerPhone||"",storeTelephone:a.storeTelephone||"",storeMobilePhone:a.storeMobilePhone||""})}}).catch(function(t){console.error(t),o.setData({businessNetStatus:!1,businessNetLoad:!1})})},getQualificationData:function(o){return e.default.get("shop/store/qualification",{appid:"wxapp_daojia",functionId:"shop_storeQa",body:JSON.stringify({storeId:(0,a.getGlobalData)().storeId,appId:(0,a.getGlobalData)().appId})},{showLoading:{title:"加载中..."}})},getCouponCart:function(){var o=(0,a.getGlobalData)(),t=o.venderId,n=o.storeId,r=o.appId,d=o.cartUUId,p=o.orderLng,i=o.orderLat,s=o.locationId,u=d;return e.default.get("shop/cart/coupon/all",{appid:"wxapp_daojia",functionId:"shop_cartAllCoupon",body:JSON.stringify({venderId:t,storeId:n,appId:r,uuid:u,orderLng:p,orderLat:i,locationId:s})},{showLoading:{title:"加载中..."}})},getCouponCartSubtotal:function(o){return e.default.post("shop/cart/coupon/subtotal",{appid:"wxapp_daojia",functionId:"shop_cartCouponSubtotal",body:JSON.stringify(o)})},getShopPopupStoreCoupon:function(){var o=(0,a.getGlobalData)(),t=o.venderId,n=o.storeId,r=o.appId,d=o.orderLng,p=o.orderLat,i=o.deviceUUId,s=o.locationId;return e.default.get("shop/popup/storeCoupon",{appid:"wxapp_daojia",functionId:"shop_popup_storeCoupon",body:JSON.stringify({venderId:t,storeId:n,appId:r,orderLng:d,orderLat:p,locationId:s,uuid:i,pageSource:"store",deviceUUId:i})})}};
},{isPage:false,isComponent:false,currentFile:'pages/mendian_taro/service/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mendian_taro/service/cartLayer.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t=require("../model/basedata"),e=function(t){return t&&t.__esModule?t:{default:t}}(require("../utils/request")),r=require("../utils/biz"),a="wxapp_daojia";exports.default={getCart:function a(o){var d=(0,t.getGlobalData)(),i=d.storeId,n=d.locationId,p=d.appId,c=d.orderLng,u=d.orderLat,s=d.cartUUId,l=o&&o.detailFlag?o.detailFlag:"0";return e.default.get("shop/cart/cartBar",{appid:"wxapp_daojia",functionId:"shop_getCart",body:JSON.stringify({storeId:i,locationId:n,appId:p,orderLng:c,orderLat:u,uuid:s,detailFlag:l})}).then(function(t){if(!t.body)return t;if("501"==t.body.tipTypeCode){if(!o.retry)return console.error("购物车中台异常，重试"),o.retry=!0,r.bizHelper.exceptionReport(r.bizHelper.excIds.shopGetCartRetry,{message:"重试购物车接口"}),a.call(void 0,o);r.bizHelper.apiErrorReport(r.bizHelper.apiIds.shop_getCart,{errorCode:t.body.tipTypeCode,message:"购物车中台异常"})}return t}).catch(function(t){console.error(t)})},getAddData:function(t){return e.default.post("/shop_cart_addItem",{appid:a,functionId:"shop_cart_addItem",body:JSON.stringify(t)})},getProductSelect:function(t){return e.default.post("/shop_cart_checkOrUncheckItem",{appid:a,functionId:"shop_cart_checkOrUncheckItem",body:JSON.stringify(t)})},updateCartNum:function(t){return e.default.post("/shop_cart_changeItemNum",{appid:a,functionId:"shop_cart_changeItemNum",body:JSON.stringify(t)})},deleteCart:function(t){return e.default.post("/shop_cart_delItem",{appid:a,functionId:"shop_cart_delItem",body:JSON.stringify(t)})},clearCart:function(t){return e.default.post("/shop_cart_clearCart",{appid:a,functionId:"shop_cart_clearCart",body:JSON.stringify(t)})}};
},{isPage:false,isComponent:false,currentFile:'pages/mendian_taro/service/cartLayer.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mendian_taro/service/home.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t=function(t){return t&&t.__esModule?t:{default:t}}(require("../utils/request"));exports.default={getHomeData:function(e){return t.default.get("api/test",{appid:"wxapp_daojia",functionId:"shop_storeQa",body:"",debugAddress:e},{needLogin:!1})},getProductData:function(e){return t.default.get("/shop_prodlist",{appid:"wxapp_daojia",functionId:"shop_prodlist",body:JSON.stringify(e)})},getSortData:function(e){return t.default.get("shop_category_info",{appid:"wxapp_daojia",functionId:"shop_category_info",body:JSON.stringify(e)})},getAllCategory:function(e){return t.default.get("shop_all_category",{appid:"wxapp_daojia",functionId:"shop_all_category",body:JSON.stringify(e)})}};
},{isPage:false,isComponent:false,currentFile:'pages/mendian_taro/service/home.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mendian_taro/service/item.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t=require("../model/basedata"),a=function(t){return t&&t.__esModule?t:{default:t}}(require("../utils/request"));exports.default={getWareInfo:function(e){var r=(0,t.getGlobalData)(),o=r.storeId,d=r.appId,n=r.orderLng,p=r.orderLat,i=r.locationId;return a.default.get("/shop_wareInfo",{appid:"wxapp_daojia",functionId:"shop_wareInfo",body:JSON.stringify({storeId:o,appId:d,orderLng:n,orderLat:p,locationId:i,skuId:e,adWord:"1"})})},getWareDetailInfo:function(e){var r=(0,t.getGlobalData)(),o=r.storeId,d=r.appId;return a.default.get("/shop_wareDetailInfo",{appid:"wxapp_daojia",functionId:"shop_wareDetailInfo",body:JSON.stringify({storeId:o,appId:d,skuId:e})})},getWareGetAttrs:function(e){var r=(0,t.getGlobalData)(),o=r.storeId,d=r.appId,n=r.cartUUId,p=r.orderLng,i=r.orderLat,u=r.locationId;return a.default.get("/shop_wareGetAttrs",{appid:"wxapp_daojia",functionId:"shop_wareGetAttrs",body:JSON.stringify({storeId:o,appId:d,skuId:e,uuid:n,orderLng:p,orderLat:i,locationId:u})})},getWareBatchStoreNum:function(e,r){var o=(0,t.getGlobalData)(),d=o.storeId,n=o.appId,p=o.cartUUId,i=o.orderLng,u=o.orderLat,I=o.locationId;return a.default.get("/shop_wareBatchStoreNum",{appid:"wxapp_daojia",functionId:"shop_wareBatchStoreNum",body:JSON.stringify({storeId:d,appId:n,skuId:e,skuIds:r,uuid:p,orderLng:i,orderLat:u,locationId:I})})}};
},{isPage:false,isComponent:false,currentFile:'pages/mendian_taro/service/item.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mendian_taro/service/mergeOrder.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getStoreInfo=exports.getPromotionTips=exports.getCouponTips=exports.getMergeGoodsList=void 0;var o=Object.assign||function(o){for(var t=1;t<arguments.length;t++){var e=arguments[t];for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(o[r]=e[r])}return o},t=function(o){return o&&o.__esModule?o:{default:o}}(require("../utils/request")),e=require("../model/basedata"),r="wxapp_daojia";exports.getMergeGoodsList=function(e){return t.default.get("shop/product/queryProdListForPromotion",{appid:r,functionId:"shop_prodListForPromotion",body:JSON.stringify(o({},e))})},exports.getCouponTips=function(e){return console.log("getCouponTips: ",JSON.stringify(o({},e,{bizType:1}))),t.default.get("shop/product/queryProdListForPromotion",{appid:r,functionId:"shop_couponSubtotal",body:JSON.stringify(o({},e,{bizType:1}))})},exports.getPromotionTips=function(e){return t.default.get("shop/promotion/tipsAddon",{appid:r,functionId:"shop_promotion_tipsAddon",body:JSON.stringify(o({},e))})},exports.getStoreInfo=function(r){var i=(0,e.getGlobalData)().deviceUUId;return t.default.get("shop/store/info",{appid:"wxapp_daojia",functionId:"shop_storeInfo",body:JSON.stringify(o({},r,{deviceUUId:i}))})};
},{isPage:false,isComponent:false,currentFile:'pages/mendian_taro/service/mergeOrder.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mendian_taro/service/search.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var r=arguments[e];for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(t[o]=r[o])}return t},e=function(t){return t&&t.__esModule?t:{default:t}}(require("../utils/request")),r="wxapp_daojia";exports.default={getSearchDataList:function(){var o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{pageNum:1,pageSize:10};return e.default.get("shop/product/queryProdList",{appid:r,functionId:"shop_prodlist",body:JSON.stringify(t({},o))})},getSuggestion:function(o){return e.default.get("shop/search/suggest",{appid:r,functionId:"shop_searchSuggest",body:JSON.stringify(t({},o))})},getSearchHistory:function(o){return e.default.get("shop/search/history",{appid:r,functionId:"shop_searchHis",body:JSON.stringify(t({},o))})},getHotWord:function(o){return e.default.get("shop/search/hotWord",{appid:r,functionId:"shop_searchHotKey",body:JSON.stringify(t({},o))})}};
},{isPage:false,isComponent:false,currentFile:'pages/mendian_taro/service/search.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mendian_taro/service/shopPage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=function(e){return e&&e.__esModule?e:{default:e}}(require("../utils/request"));exports.default={getShopData:function(t){return e.default.get("api/shopList",{appid:"wxapp_daojia",functionId:"shop_storeList",body:JSON.stringify({venderId:t.venderId,storeId:t.storeId,locationId:t.locationId,appId:t.appId,orderLng:t.orderLng,orderLat:t.orderLat})},{showLoading:{title:"加载中..."}})}};
},{isPage:false,isComponent:false,currentFile:'pages/mendian_taro/service/shopPage.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mendian_taro/store/bindStore.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){if(Array.isArray(t)){for(var n=0,a=Array(t.length);n<t.length;n++)a[n]=t[n];return a}return Array.from(t)}Object.defineProperty(exports,"__esModule",{value:!0}),exports.combineModules=function(){for(var n=arguments.length,a=Array(n),e=0;e<n;e++)a[e]=arguments[e];return{state:Object.assign.apply(Object,[{}].concat(t(a.map(function(t){return t.state})))),mutations:Object.assign.apply(Object,[{}].concat(t(a.map(function(t){return t.mutations})))),actions:Object.assign.apply(Object,[{}].concat(t(a.map(function(t){return t.actions}))))}};var n=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},a=t,e=a.data,r=a.serverData,o=a.actions,s=a.mutations,c=a.methods,i={},u={},f={},l=n.state,m=n.actions,b=n.mutations;return r&&r.forEach(function(t){i[t]=l[t]}),o&&o.forEach(function(t){u[t]=m[t]}),s&&s.forEach(function(t){f[t]=b[t]}),t.data=Object.assign({},e,i),c?t.methods=Object.assign({},c,u,f):t=Object.assign({},t,u,f),delete t.serverData,delete t.actions,delete t.mutations,t},a=function(){for(var t=arguments.length,a=Array(t),e=0;e<t;e++)a[e]=arguments[e];var r={};return a.forEach(function(t){var n=t.state,a=t.actions,e=t.mutations;r.state=Object.assign({},r.state,n),r.actions=Object.assign({},r.actions,a),r.mutations=Object.assign({},r.mutations,e)}),function(t){return n(t,r)}};exports.bindComponentStore=a;exports.default=a;
},{isPage:false,isComponent:false,currentFile:'pages/mendian_taro/store/bindStore.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mendian_taro/store/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.item=exports.cartLayer=exports.businessQualification=exports.business=exports.search=exports.mergeOrder=exports.shopPage=exports.home=exports.combineModules=exports.bindComponentStore=exports.bindStore=void 0;var r=require("./bindStore"),o=e(r),s=e(require("./modules/home")),t=e(require("./modules/shopPage")),u=e(require("./modules/mergeOrder")),i=e(require("./modules/search")),d=e(require("./modules/business")),a=e(require("./modules/businessQualification")),p=e(require("./modules/cartLayer")),n=e(require("./modules/item"));exports.bindStore=o.default,exports.bindComponentStore=r.bindComponentStore,exports.combineModules=r.combineModules,exports.home=s.default,exports.shopPage=t.default,exports.mergeOrder=u.default,exports.search=i.default,exports.business=d.default,exports.businessQualification=a.default,exports.cartLayer=p.default,exports.item=n.default;
},{isPage:false,isComponent:false,currentFile:'pages/mendian_taro/store/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mendian_taro/store/modules/business.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t=function(t){return t&&t.__esModule?t:{default:t}}(require("../../service/api")),e=require("../../utils/util"),o={tabName:[{name:"全部商品"},{name:"商家"}],businessInfoData:{name:"全时便利店(中关村店)",businessTime:"09:20-10:20",address:"北京市海淀区欧美汇一层",storeMobilePhoneText:"拨打电话",storeMobilePhone:"18811710328",customerPhone:"18811710328",storeTelephone:"18811710328"},promotionData:[{adword:"满减",promotionType:"可口可乐",enefits:["满18减3","满20减2"],promotionId:"1"},{adword:"满减",promotionType:"可口可乐",enefits:["全场满61减3","满139减7","满299减25","全场满5000"],promotionId:"2"}]},n={updateBusinessInfoData:function(t,e){t.setData({businessInfoData:e})},updatePromotionData:function(t,e){t.setData({promotionData:e})}},a={getBusinessInfoData:function(o,a,s){t.default.getBusinessInfoData(a).then((0,e.emptyRetryHandle)(t.default.getBusinessInfoData,a)).then(function(t){if(!t.body.errorCode){var e=t.body;n.updateBusinessInfoData(o,e),"function"==typeof s&&s()}})},getPromotionData:function(o,a,s){t.default.getPromotionData(a).then((0,e.emptyRetryHandle)(t.default.getPromotionData,a)).then(function(t){var e=t.body;n.updatePromotionData(o,e),"function"==typeof s&&s()})}};exports.default={state:o,mutations:n,actions:a};
},{isPage:false,isComponent:false,currentFile:'pages/mendian_taro/store/modules/business.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mendian_taro/store/modules/businessQualification.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t=function(t){return t&&t.__esModule?t:{default:t}}(require("../../service/api")),a={qualificationNetStatus:!0,qualificationData:[]},i={updateQualificationData:function(t,a){t.setData({qualificationData:a})}},e={getQualificationData:function(a,e,u){t.default.getQualificationData(e).then(function(t){if(t.body.errorCode)a.setData({qualificationNetStatus:!1});else{var e=t.body;i.updateQualificationData(a,e),a.setData({qualificationNetStatus:!0}),"function"==typeof u&&u()}}).catch(function(t){console.error(t),a.setData({qualificationNetStatus:!1})})}};exports.default={state:a,mutations:i,actions:e};
},{isPage:false,isComponent:false,currentFile:'pages/mendian_taro/store/modules/businessQualification.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mendian_taro/store/modules/cartLayer.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=function(e){return e&&e.__esModule?e:{default:e}}(require("../../service/cartLayer")),t=require("../../utils/util"),r={storeDisabled:!1,outRange:!1,canNotBill:!1},o={bottomAccounts:null,cartInfo:null,cartDesc:null},a={updateData:function(e,t){console.log(t,t&&0!=Object.keys(t).length?t:null),e.setData({cartInfo:t&&0!=Object.keys(t).length?t:null})}},n={getCartInfo:function(r,o,u){return e.default.getCart(o).then((0,t.emptyRetryHandle)(e.default.getCart,o)).then(function(e){if(e){var t=e.body;if(!t.errorCode)return t&&0!=Object.keys(t).length&&a.updateData(r,t),n.updateCartDesc.call(r,t),u&&u(),console.log("获取结算条：",e),e}}).catch(function(e){console.log("errorerrorerrorerrorerrorerrorerrorerrorerror"),console.error(e),a.updateData(r,null)})},updateCartDesc:function(e){e||(e=this.data.cartInfo);var t=e.tipTypeCode,o=Object.assign({},r);"1"==t&&(o.outRange=!0),"20"!=t&&"21"!=t&&"22"!=t||(o.storeDisabled=!0),this.setData({cartDesc:o})},getAddData:function(t,r,o,a){return e.default.getAddData(r).then(function(e){e.body.errorCode?a&&a(e.body.errorCode):o&&o(e.body)})},getProductSelect:function(t,r){return e.default.getProductSelect(r).then(function(e){if(!e.body.errorCode)return a.updateData(t,e.body),e})},getDeleteProduct:function(t,r){return e.default.deleteCart(r).then(function(e){if(!e.body.errorCode)return a.updateData(t,e.body),e})},getClearCart:function(t,r){return e.default.clearCart(r).then(function(e){if(!e.body.errorCode)return a.updateData(t,e.body),e})}};exports.default={state:o,mutations:a,actions:n};
},{isPage:false,isComponent:false,currentFile:'pages/mendian_taro/store/modules/cartLayer.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mendian_taro/store/modules/home.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t=function(t){return t&&t.__esModule?t:{default:t}}(require("../../service/home")),e=require("../../utils/util"),r={},o={updateDatas:function(t,e,r){var o={};Array.isArray(e)?e.forEach(function(t,e){o[t]=r[e]}):o[e]=r,t.setData(o)}},a={getCategory:function(r,a,n,u){t.default.getSortData(a).then((0,e.emptyRetryHandle)(t.default.getSortData,a)).then(function(t){if(!t.body.errorCode){var e=t.body,a=e.prodCate1List,u=e.prodCate2List;a.length>0&&(a[0].subCategory=u),o.updateDatas(r,"categoryList",a)}n&&n()}).catch(function(t){console.error(t),u&&u()})},getAllCategory:function(r,a,n,u){t.default.getAllCategory(a).then((0,e.emptyRetryHandle)(t.default.getAllCategory,a)).then(function(t){if(t.body.errorCode){if(!u)return Promise.reject({message:"错误码: "+t.body.errorCode});u(t.body.errorCode)}else{var e=t.body;o.updateDatas(r,"categoryList",e.categoryList),"function"==typeof n&&n()}}).catch(function(t){if(console.error(t),!u)return Promise.reject(t);u(t)})},getGoodsList:function(r,o,a){t.default.getProductData(o).then((0,e.emptyRetryHandle)(t.default.getProductData,o)).then(function(t){a&&a()}).catch(function(t){console.error("分类失败------------------",t)})}};exports.default={state:r,mutations:o,actions:a};
},{isPage:false,isComponent:false,currentFile:'pages/mendian_taro/store/modules/home.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mendian_taro/store/modules/item.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){function t(e){var t=/<(?:img|image)\s+src=["']([^"']+)["']/,n=/<br\s*\/>/g,r=null;return e?((r=e.match(new RegExp(t,"g")))&&(r=r.map(function(e){return(0,a.forceHttps)(e.match(t)[1])})),r?{type:"images",value:r,width:[],height:[]}:{type:"text",value:e.replace(n,"")}):{type:"null",value:""}}return e.map(function(e){return n({label:e.label?e.label.trim():""},t(e.value))})}function t(e,t){for(var n=e,r=[],o=0;o<n.length;o++)for(var a=n[o].buttons,i=0;i<a.length;i++){var u=a[i].skuList.some(function(e){return e===t})?a[i].text:"";""!==u&&r.push(u)}return r}Object.defineProperty(exports,"__esModule",{value:!0});var n=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},r=function(e){return e&&e.__esModule?e:{default:e}}(require("../../service/item")),o=require("../../utils/util"),a=require("@base/url"),i={itemData:{imgUrl:"",imgUrlList:[],name:"...",jdPrice:"",originalPrice:"",hasStock:!0},hasSpec:null,couponInfo:{},promotionInfo:null,itemDetailInfo:{introduce:[],service:[]}},u={getWareInfo:function(e){var n=this;return new Promise(function(a,i){r.default.getWareInfo(e).then((0,o.emptyRetryHandle)(r.default.getWareInfo,e)).then(function(r){if(r.body.errorCode)i(r.body);else{var u=r.body,s=u.baseInfo,l=u.couponInfo,c=u.promotionInfo,f=u.colorSizeMoreList,p=void 0===f?[]:f,m=s.masterDrawing||[],g=p.length>0,d=g?t(p,e):[],h={itemData:{imgUrl:(0,o.formatMainImgUrl)(s.imgUrl),imgUrlList:m.map(function(e){return(0,o.formatMainImgUrl)(e)}),jdPrice:parseFloat(s.jdPrice),originalPrice:parseFloat(s.originalPrice||0),name:s.name,adWord:s.adWord,hasStock:"1"==s.stockState,currSpecText:d.join(", ")},couponInfo:l,hasSpec:g};c.benefitsTags&&c.benefitsTags.length&&Object.assign(h,{promotionInfo:c}),n.setData(h,a)}})})},getWareDetailInfo:function(t){var n=this;return new Promise(function(a){r.default.getWareDetailInfo(t).then((0,o.emptyRetryHandle)(r.default.getWareDetailInfo,t)).then(function(t){if(!t.body.errorCode){var r=t.body,o=r.introduceInfo,i=r.serviceInfo;n.setData({itemDetailInfo:{introduce:e(o).filter(function(e){return"images"==e.type}),service:e(i)}},a)}})})},markDrawnCoupon:function(e){var t=this.data.couponInfo.canDrawCouponInfos.splice(e,1);if(t.length){var n=t[0];n.type=n.couponType,n.parValue=n.discount,this.data.couponInfo.canUseCouponInfos.unshift(n),this.setData({couponInfo:this.data.couponInfo})}}};exports.default={state:i,actions:u};
},{isPage:false,isComponent:false,currentFile:'pages/mendian_taro/store/modules/item.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mendian_taro/store/modules/mergeOrder.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=Object.assign||function(e){for(var o=1;o<arguments.length;o++){var r=arguments[o];for(var t in r)Object.prototype.hasOwnProperty.call(r,t)&&(e[t]=r[t])}return e},o=require("../../service/mergeOrder"),r={goodsList:[],mergeTip:{showTip:null},storeInfo:null},t={updateData:function(e,o,r){var t={};Array.isArray(o)?o.forEach(function(e,o){t[e]=r[o]}):t[o]=r,e.setData(t)}},i={getGoodsList:function(e,r,i,s){(0,o.getMergeGoodsList)(r).then(function(o){if(o.body.errorCode){if(!s)return Promise.reject({message:"错误码: "+o.body.errorCode});s(o.body.errorCode)}else{var r=o.body,a=r.prodList,n=r.pageNum,d=r.totalPage;a=a||[];var p=e.data.hasMore;n>=d?p=!1:(p=!0,e.setData({pageNum:n+1}));var u=e.data.goodsList;u=0==n?[]:1==n?a:u.concat(a),t.updateData(e,["goodsList","hasMore"],[u,p]),i&&i()}}).catch(function(e){if(console.error(e),!s)return Promise.reject({message:"错误码: "+e});s(e)})},tipsResult:function(e,o,r,i,s){if(o.body.errorCode){if(t.updateData(e,"mergeTip",{showTip:!1}),!s)return Promise.reject({message:"错误码: "+o.body.errorCode});s(o.body.errorCode)}else{var a=void 0,n=void 0;if(1==r){var d=o.body;a=d.copyWriting,n=d.diff}else if(2==r){var p=o.body;a=p.couponCopyWriting,n=p.priceDifference}if(a){var u=a.split("$$"),f=!0;1==u.length&&(f=!1),t.updateData(e,"mergeTip",{showTip:!0,tipAry:u,hasDiff:f,diffPrice:n})}else t.updateData(e,"mergeTip",{showTip:!1});i&&i()}},getMergeTips:function(r,t,s,a){var n=t.promotionType,d=t.promotionId,p=t.uuid,u=t.storeId,f=t.appId,c=t.requestType;if(1==n)(0,o.getPromotionTips)(e({},t)).then(function(e){i.tipsResult(r,e,n,s,a)});else if(2==n){var g={source:"",storeId:u,batchId:d,uuid:p,appId:f,requestType:c};(0,o.getCouponTips)(g).then(function(e){i.tipsResult(r,e,n,s,a)})}},getStoreInfo:function(r,i,s,a){(0,o.getStoreInfo)(i).then(function(o){if(o.body.errorCode){if(!a)return Promise.reject({message:"错误码: "+o.body.errorCode});a(o.body.errorCode)}else t.updateData(r,"storeInfo",e({},o.body)),s&&s(o.body)})}};exports.default={state:r,mutations:t,actions:i};
},{isPage:false,isComponent:false,currentFile:'pages/mendian_taro/store/modules/mergeOrder.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mendian_taro/store/modules/search.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t=function(t){return t&&t.__esModule?t:{default:t}}(require("../../service/search")),e=require("../../utils/store"),o={suggestList:[],keyHistory:[],hotWords:[],darkWords:"",prodList:[]},r={updateData:function(t,e,o){var r={};Array.isArray(e)?e.forEach(function(t,e){r[t]=o[e]}):r[e]=o,t.setData(r)}},a={getSuggestion:function(e,o,a){t.default.getSuggestion(o).then(function(t){if(!t.body.errorCode){var o=t.body;r.updateData(e,"suggestList",o.keys),"function"==typeof a&&a()}}).catch(function(t){console.error(t),r.updateData(e,"suggestList",[]),"function"==typeof a&&a()})},getSearchHistory:function(t,o,a){o.delall?(0,e.delSearchHistory)().then(function(){r.updateData(t,"keyHistory",[]),"function"==typeof a&&a()}):(0,e.getSearchHistory)().then(function(e){r.updateData(t,"keyHistory",e),"function"==typeof a&&a()})},saveSearchHistory:function(t,o){(0,e.setSearchHistory)(o).then(function(e){return r.updateData(t,"keyHistory",e)})},getHotWord:function(e,o,a,n){t.default.getHotWord(o).then(function(t){if(t.body.errorCode)n&&n(t.body.errorCode);else{var o=t.body,s=o.darkWords,i=o.hotWords;i=i||[],s=s&&s.length>0?s[0].showWord:"",r.updateData(e,["hotWords","darkWords"],[i,s]),"function"==typeof a&&a()}}).catch(function(t){console.error(t),n&&n(t)})},getSearchDataList:function(e,o,a,n){t.default.getSearchDataList(o).then(function(t){if(t.body.errorCode)n&&n(t.body.errorCode);else{var o=t.body,s=o.prodList,i=o.pageNum,u=o.totalPage;if(!s)return;var d=e.data.hasMore;i>=u?d=!1:(d=!0,e.setData({pageNum:i+1}));var c=e.data.prodList;c=0==i?[]:1==i?s:c.concat(s),r.updateData(e,["prodList","hasMore"],[c,d]),"function"==typeof a&&a(t)}}).catch(function(t){console.error(t),n&&n(t)})}};exports.default={state:o,mutations:r,actions:a};
},{isPage:false,isComponent:false,currentFile:'pages/mendian_taro/store/modules/search.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mendian_taro/store/modules/shopPage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t=function(t){return t&&t.__esModule?t:{default:t}}(require("../../service/shopPage")),e={shopList:null},o={updateData:function(t,e){t.setData({shopList:0!=Object.keys(e).length?e:null})}},r={getShopList:function(e,r){t.default.getShopData(r).then(function(t){var r=t.body;r.errorCode&&e.setData({isShowError:!0}),r&&0!=Object.keys(r).length?(o.updateData(e,r),e.setData({isShowError:!1})):e.setData({isShowError:!0})}).catch(function(t){console.error(t),e.setData({isShowError:!0})})}};exports.default={state:e,mutations:o,actions:r};
},{isPage:false,isComponent:false,currentFile:'pages/mendian_taro/store/modules/shopPage.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mendian_taro/utils/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.commonApiUrl="https://wq.jd.com/jddaojia/get",exports.checkUserIsLogin="https://wq.jd.com/jddaojia/check";
},{isPage:false,isComponent:false,currentFile:'pages/mendian_taro/utils/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mendian_taro/utils/biz.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function o(o){var e=(0,r.getGlobalData)();return o+" baseInfo["+("venderId: "+e.venderId+" storeId: "+e.storeId)+"]"}Object.defineProperty(exports,"__esModule",{value:!0}),exports.bizHelper=exports.pageOperation=void 0;var e=function(o){return o&&o.__esModule?o:{default:o}}(require("@biz/ump-helper")),r=require("../model/basedata"),t=require("./util"),s=(0,t.isJingXi)()?1728:1663,p=exports.pageOperation={index:1,item:2,mergeOrder:3,search:4,changeStore:5,businessQualification:6,changeStoreNav:7},a={shop_storeTab:101,shop_storeInfo:102,shop_storeQa:103,shop_couponSubtotal:104,shop_getPriceInfo:105,shop_couponAll:106,shop_couponCanDraw:107,shop_couponCanUse:108,shop_couponDraw:109,shop_promotion_getall:110,shop_promotion_tipsAddon:111,shop_category_info:112,shop_prodlist:113,shop_prodListForPromotion:114,shop_searchSuggest:115,shop_storeList:116,shop_tipBottomBar:117,shop_cartAllCoupon:118,shop_cartCouponSubtotal:119,shop_cart_addItem:120,shop_cart_delItem:121,shop_cart_changeItemNum:122,shop_cart_checkOrUncheckItem:123,shop_getCart:124,shop_cart_clearCart:125,shop_all_category:126,shop_wareInfo:201,shop_wareDetailInfo:202,shop_wareGetAttrs:203,shop_wareBatchStoreNum:204},n={trycatch:1001,errorPage:1002,toastErrorHit:1003,needLogin:1004,refuseLogin:1005,shopGetCartRetry:1006,getAddressError:1007,wqAddrError:1008};exports.bizHelper=new e.default(s,{umpFn:function(e){e.message=o(e.message),(0,t.umpBiz)(e)},pageOperations:p,apiOperations:a,exceptionOperations:n});
},{isPage:false,isComponent:false,currentFile:'pages/mendian_taro/utils/biz.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mendian_taro/utils/cartHelper.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t=require("./util");exports.default={gotoCart:function(e){(0,t.goto)("/pages/cart/cart/cart")},goAccounts:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=(e.wareNum,e.storeId),r=(e.skuInfo,e.appId);(0,t.goto)(wx.JD.wxapp.urls.buy,{storeid:o,storeappid:r},"navigateTo")}};
},{isPage:false,isComponent:false,currentFile:'pages/mendian_taro/utils/cartHelper.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mendian_taro/utils/daojiaLogin.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(){return new Promise(function(e,o){(0,t.doLogin)({navBackType:"navigateBack"}).then(function(){e()}).catch(function(e){"number"==typeof e?((0,n.jumpOtherPage)(),o({type:"navigator"})):o(e)})})}Object.defineProperty(exports,"__esModule",{value:!0}),exports.loginAndRequest=function(){return new Promise(function(t,o){e().then(t).catch(function(e){var r=e.type;"navigator"==(void 0===r?"":r)?(0,n.setGlobalData)({afterLoginTodoRequest:!0,afterLoginTodoRequestNextCtrl:t}):(o("操作失败，请稍后再尝试"),console.error(e))})})};var t=require("./util"),n=require("../model/basedata");
},{isPage:false,isComponent:false,currentFile:'pages/mendian_taro/utils/daojiaLogin.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mendian_taro/utils/locationHelper.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(){function e(e){return!o.longitude&&!o.addressName&&!o.areaName}var o=(0,r.getLocationSync)();return new Promise(function(n,d){e()?(0,r.getLocation)().then(function(r){e()?d({noLocation:!0}):n(r)}).catch(d):n(o)}).then(function(e){var r=e.longitude,o=void 0===r?null:r,n=e.latitude,d=void 0===n?null:n,t=e.addressName,a=void 0===t?"":t,s=e.areaId,i=void 0===s?"":s,c=e.areaName,l=void 0===c?"":c;return{lng:o,lat:d,addressId:e.addressId,areaId:i,locationId:i.replace(/_/g,"-"),detailAddress:a,fourAddress:l}})}Object.defineProperty(exports,"__esModule",{value:!0}),exports.saveLBSAddress=void 0,exports.getAddress=function(){return new Promise(function(r,o){e().then(function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},n=e.detailAddress,d=e.fourAddress,t=void 0===d?"":d,a=e.lng,s=e.lat,i=e.addressId,c=e.areaId,l=e.locationId;a&&a>0&&s&&s>0?r({lng:a,lat:s,addressId:i,areaId:c,locationId:l,addressText:n||t.replace(/_/g,"")}):o(new Error("缺少经纬度"))}).catch(function(e){var r=e.noLocation;null==(void 0===r?null:r)&&console.error(e),o(e)})})},exports.showAddressSelectPage=function(){return new Promise(function(e){n.emit("mendianStore:address_show",{next:e})})},exports.useAddr=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",n=arguments.length>1&&void 0!==arguments[1]&&arguments[1];return(0,r.setWqAddrLocation)(e,{syncAddr:n}).catch(function(e){o.bizHelper.exceptionReport(o.bizHelper.excIds.wqAddrError,{message:"传入地址错误",error:e})})};var r=require("../../../common/location_daojia"),o=require("./biz"),n=getApp().event;exports.saveLBSAddress=r.setLocation;
},{isPage:false,isComponent:false,currentFile:'pages/mendian_taro/utils/locationHelper.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mendian_taro/utils/request.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,r){if(!(e instanceof r))throw new TypeError("Cannot call a class as a function")}Object.defineProperty(exports,"__esModule",{value:!0});var r=function(){function e(e,r){for(var o=0;o<r.length;o++){var t=r[o];t.enumerable=t.enumerable||!1,t.configurable=!0,"value"in t&&(t.writable=!0),Object.defineProperty(e,t.key,t)}}return function(r,o,t){return o&&e(r.prototype,o),t&&e(r,t),r}}();exports.normalRequest=function(e){var r=(arguments.length>1&&void 0!==arguments[1]?arguments[1]:{}).data,o={url:e};return r&&(o.data=r),(0,t.request)(o)};var o=require("../model/basedata"),t=require("./util"),i=require("./daojiaLogin"),a=require("./biz"),n=require("./api"),s=require("../model/apiFilter"),u=function(){function n(r){e(this,n),this.baseURL=r.baseURL,this.reqQueue=[]}return r(n,[{key:"get",value:function(e,r,o){return this.request("GET",e,r,o)}},{key:"post",value:function(e,r,o){return this.request("POST",e,r,o)}},{key:"put",value:function(e,r,o){return this.request("PUT",e,r,o)}},{key:"request",value:function(e){arguments.length>1&&void 0!==arguments[1]&&arguments[1];var r=this,n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},u=arguments.length>3&&void 0!==arguments[3]?arguments[3]:{},l=this,d=Array.prototype.slice.apply(arguments);return new Promise(function(p,c){var g=l.baseURL,f=(0,o.getGlobalData)(),b=f.bizType,y=f.source,h=f.featureFlag,m=f.token,v=void 0===m?"":m,L=f.systemInfo,q=L.SDKVersion,w=L.hostVersionName,z=L.system,H=n.body,R=n.functionId,k={SDKVersion:q,hostVersionName:w,system:z};if("string"==typeof H){var x=',"bizType":'+b+',"source":"'+y+'","featureFlag":'+h+',"token":"'+v+'","systemBaseInfo":'+JSON.stringify(k)+"}",I=H.lastIndexOf("}");H=-1!==I?(0,t.changeStr)(H,I,x):x,n.body=H}else console.log("body入参格式必须是字符串.");var P={url:""+g,data:Object.assign({},n,{loginType:2,appid:"wxapp_daojia"})};u.showLoading&&(u.showLoading.title?wx.showLoading({title:u.showLoading.title}):wx.showLoading()),t.request[e.toLocaleLowerCase()](P).then(function(o){l.hideLoading(u);var f=o.body;if(f){var b=f.wqcode,y=f.code,h=f.body;if("13"==b)return u.retry?(c({message:"需要登录才能继续"}),void a.bizHelper.exceptionReport(a.bizHelper.excIds.refuseLogin)):(d[3]=d[3]||{},d[3].retry=!0,a.bizHelper.exceptionReport(a.bizHelper.excIds.needLogin),(0,i.loginAndRequest)().then(function(e){return r.request.apply(r,d)}).catch(function(e){return c(e)}));if("0"==y&&h){var m={body:h};!(0,t.isArray)(h)&&h.hasOwnProperty("errorCode")&&(m.errorCode=h.errorCode),a.bizHelper.apiSuccReport(a.bizHelper.apiIds[R]),(0,s.couponFilter)(P,m),p(m)}else l.errorLog(g,e,n,f),"0"!=y?a.bizHelper.apiErrorReport(a.bizHelper.apiIds[R],{reqParam:P.data,errorCode:y,remarks:o}):a.bizHelper.apiErrorReport(a.bizHelper.apiIds[R],{message:"数据body为空！",errorCode:999,reqParam:P.data,remarks:o}),c()}else l.errorLog(g,e,n,f),a.bizHelper.apiErrorReport(a.bizHelper.apiIds[R],{message:"color的body为空！",remarks:o}),c()}).catch(function(r){console.error(r),l.hideLoading(u),l.errorLog(g,e,n,r),a.bizHelper.apiErrorReport(a.bizHelper.apiIds[R],{message:"接口请求异常，进入catch!",reqParam:P.data,errorCode:99,error:r}),c(r)})})}},{key:"errorLog",value:function(e,r,o,t){console.log(JSON.stringify({msg:"请求失败",url:e,method:r,data:o,result:t}))}},{key:"hideLoading",value:function(e){e.showLoading&&wx.hideLoading()}}]),n}();exports.default=new u({baseURL:n.commonApiUrl});
},{isPage:false,isComponent:false,currentFile:'pages/mendian_taro/utils/request.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mendian_taro/utils/sfcCheck.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.checkSfcStore=function(){return!!(arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,o.getGlobalData)("isSfc"))&&(wx.showModal({showCancel:!1,content:"抱歉，该门店不存在或已关闭",confirmText:"我知道了",complete:function(){(0,a.getLastPagePath)()?wx.navigateBack({delta:1}):(0,e.goto)((0,t.getHomePage)(),"redirectTo")}}),!0)};var e=require("../../../common/navigator"),t=require("../../../config-api"),o=require("../model/basedata"),a=require("./util");
},{isPage:false,isComponent:false,currentFile:'pages/mendian_taro/utils/sfcCheck.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mendian_taro/utils/store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function r(r){if(Array.isArray(r)){for(var t=0,e=Array(r.length);t<r.length;t++)e[t]=r[t];return e}return Array.from(r)}function t(r){return s.setItem(o,r)}function e(){return s.getItem(o,{})}function a(r){var t=(0,n.getGlobalData)().storeId;if(Object.keys(r.searchHistory).length>10){var e=Object.entries(r.searchHistory).sort(function(r,t){return r[1].updateDate-t[1].updateDate})[0][0];delete r.searchHistory[e]}var a=r.searchHistory[t].list;return a.length>12&&a.splice(12,a.length-12),r}Object.defineProperty(exports,"__esModule",{value:!0}),exports.getSearchHistory=function(){var r=(0,n.getGlobalData)().storeId;return e().then(function(t){var e=t.searchHistory||{};return e[r]=e[r]||{},e[r].list||[]})},exports.setSearchHistory=function(){var s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";if(!s)return Promise.resolve(!1);var o=s.trim(),i=(0,n.getGlobalData)().storeId;return e().then(function(e){e.searchHistory=e.searchHistory||{},e.searchHistory[i]=e.searchHistory[i]||{};var s=e.searchHistory[i];return s.updateDate=Date.now(),s.list=s.list||[],s.list=[].concat(r(new Set([o].concat(r(s.list))))),t(a(e)),s.list})},exports.delSearchHistory=function(){var r=(0,n.getGlobalData)().storeId;return e().then(function(e){return e.searchHistory=e.searchHistory||{},delete e.searchHistory[r],t(e),!0})};var s=function(r){if(r&&r.__esModule)return r;var t={};if(null!=r)for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(t[e]=r[e]);return t.default=r,t}(require("@base/storage")),n=require("../model/basedata"),o="mendianStore";
},{isPage:false,isComponent:false,currentFile:'pages/mendian_taro/utils/store.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mendian_taro/utils/util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,r,t){return r in e?Object.defineProperty(e,r,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[r]=t,e}function r(e){return(e=e.toString())[1]?e:"0"+e}function t(){var e=getCurrentPages();if(e&&e.length>1){var r=e[e.length-2];if(r&&r.route)return r.route}return!1}function n(e){var r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"750";return(0,f.getImgUrl)(e,{size:r,businessName:"n2"})}Object.defineProperty(exports,"__esModule",{value:!0}),exports.isJingXi=exports.umpBiz=exports.gUserData=exports.getAddress=exports.minus=exports.request=exports.compareVersion=exports.ReportManager=exports.PtagUtils=exports.goto=exports.commonFetchLoginHandle=exports.getLoginPromise=exports.doLogin=exports.hasLoginCookie=exports.login=exports.getCurrentPath=exports.elementNodes=exports.changeStr=exports.currentPageId=exports.throttle=exports.isArray=exports.parseImgUrl=exports.pageHeight=exports.elementProperty=exports.formatTime=void 0;var o="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};exports.makeCall=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},t=r.multiSelectCb,n=r.phoneCallCb,o=e.filter(function(e){return!!e}),i=getApp().systemInfo.platform;""!==o.length&&function(e,r){if(1==e.length&&"android"!=i)return r&&r(e[0]);t&&t(),wx.showActionSheet({itemList:e,success:function(t){return r&&r(e[t.tapIndex])}})}(o,function(e){wx.makePhoneCall({phoneNumber:e}).then(function(e){n&&n(e)})})},exports.errorRetryHandle=function(e){for(var r=arguments.length,t=Array(r>1?r-1:0),n=1;n<r;n++)t[n-1]=arguments[n];return function(r){var n=this;if(v==e)throw v=null,console.error(e.name+"接口重试失败，放弃"),r;return v=e,console.info(e.name+"接口错误，错误详情：\n"+r+",\n请求重试中..."),Promise.resolve().then(function(){return e.apply(n,t)})}},exports.emptyRetryHandle=function(e){for(var r=arguments.length,t=Array(r>1?r-1:0),n=1;n<r;n++)t[n-1]=arguments[n];return function(r){var n=this;if(!r){if(v==e)throw v=null,console.error(e.name+"接口重试失败，放弃"),new Error("重试登录失败，放弃");return v=e,console.info(e.name+"接口重试中..."),Promise.resolve().then(function(){return e.apply(n,t)})}return r}},exports.gotoNewProductDetailPage=function(e,r,t){(0,c.goto)("/pages/gold/item/pages/detail/index",{sku:e,storeId:r,venderId:t,bizType:"1"})},exports.gotoMendianItem=function(e){var r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},t=r.imgUrl,o=void 0===t?null:t,i=r.jdPrice,a=void 0===i?null:i,s=r.originalPrice,u=void 0===s?null:s,g=r.name,p=void 0===g?null:g;(0,c.goto)("/pages/mendian_taro/pages/item/item?sku="+e,{sku:e,imgUrl:o.trim()?n(o,"150"):null,name:p,jdPrice:a,originalPrice:u})},exports.getCurrentPagePath=function(){var e=getCurrentPages();return e[e.length-1].route},exports.getLastPagePath=t,exports.lastPageIsMendian=function(){var e=t();return!!e&&e.includes("mendian_taro")},exports.recoveryImg=function(e){var r=/img\d{1,2}.360buyimg.com/;return!!r.test(e)&&e.replace(r,"wqimg.jd.com/imgproxy").replace(".jpg.jpg",".jpg").replace(".png.png",".png")},exports.formatMainImgUrl=n,exports.addClickPtag=function(e,r){if(e)return d.PtagUtils.addPtag(e,r)},exports.addExposure=function(e,r){if(r&&"object"==(void 0===r?"undefined":o(r))||(r={}),e)return x.ReportManager.addPtagExposure(e,r)};var i=require("../../../common/utils");Object.defineProperty(exports,"compareVersion",{enumerable:!0,get:function(){return i.compareVersion}});var a=require("../../../common/request/request.js");Object.defineProperty(exports,"request",{enumerable:!0,get:function(){return a.request}});var s=require("../../../common/numberp");Object.defineProperty(exports,"minus",{enumerable:!0,get:function(){return s.minus}});var u=require("../../../common/user_info");Object.defineProperty(exports,"getAddress",{enumerable:!0,get:function(){return u.getAddress}}),Object.defineProperty(exports,"gUserData",{enumerable:!0,get:function(){return u.gUserData}});var g=require("../../../common/fe_report/usability");Object.defineProperty(exports,"umpBiz",{enumerable:!0,get:function(){return g.umpBiz}});var p=require("../../../config-api");Object.defineProperty(exports,"isJingXi",{enumerable:!0,get:function(){return p.isJingXi}});var l=require("../../../common/login/login"),c=require("../../../common/navigator"),m=require("@base/function"),f=require("@base/url"),d=require("../../../api/Ptag/Ptag_utils"),x=require("../../../api/Ptag/report_manager"),h=require("../../../common/timer-manage"),y=null,v=null;exports.formatTime=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date,t=e.getFullYear(),n=e.getMonth()+1,o=e.getDate(),i=e.getHours(),a=e.getMinutes(),s=e.getSeconds();return[t,n,o].map(r).join(".")+" "+[i,a,s].map(r).join(":")},exports.elementProperty=function(r,t,n,o){wx.createSelectorQuery().select(t).boundingClientRect(function(t){t&&r.setData(e({},n,parseInt(t[o])))}).exec()},exports.pageHeight=function(r,t,n){wx.getSystemInfo({success:function(o){r.setData(e({},t,o[n]))}})},exports.parseImgUrl=function(e){var r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"200x200",t=!(arguments.length>2&&void 0!==arguments[2])||arguments[2];if(e){var n=["10","12","13","14","20","30"],o=n[Math.floor(Math.random()*n.length)];return-1!==e.indexOf(".com/")?e+"!q70":t?"//m.360buyimg.com/n1/s"+r+"_"+e+"!q70":"//img"+o+".360buyimg.com/n1/s"+r+"_"+e+"!q70"}},exports.isArray=function(e){return"[object Array]"===Object.prototype.toString.call(e)},exports.throttle=function(e,r){return(0,m.throttle)(e,r,{trailing:!0})},exports.currentPageId=function(){var e=getCurrentPages(),r=e[e.length-1].route,t={pageClassName:"门详首页"};return"/pages/mendian_taro/pages/index/index".includes(r)?t.pageClassName="门详首页":"/pages/mendian_taro/pages/mergeOrder/mergeOrder".includes(r)?t.pageClassName="凑单页":"/pages/mendian_taro/pages/store/search/search".includes(r)&&(t.pageClassName="门详搜素结果页"),t},exports.changeStr=function(e,r,t){return e.substr(0,r)+t+e.substr(r+t.length)},exports.elementNodes=function(e,r,t){var n=wx.createSelectorQuery().in(e);n.selectAll(r).boundingClientRect(),n.exec(function(e){t&&t(e)})},exports.getCurrentPath=function(){var e=getCurrentPages();return e[e.length-1].route},exports.login=l.login,exports.hasLoginCookie=l.hasLoginCookie,exports.doLogin=l.doLogin,exports.getLoginPromise=l.getLoginPromise,exports.commonFetchLoginHandle=function(e){for(var r=arguments.length,t=Array(r>1?r-1:0),n=1;n<r;n++)t[n-1]=arguments[n];return function(r){var n=this;if(!r.hasOwnProperty("errorCode"))return r;if(302==r.errorCode){if(y==e)throw y=null,new Error("重试登录失败");return y=e,(0,h.createTimeout)(function(){y=null},2e3),console.info("登录重试中..."),(0,l.doLogin)().then(function(){return e.apply(n,t)}).catch(function(e){throw console.error(e),e})}if(0!=r.errorCode)throw new Error("\n错误码: "+r.errorCode+"\n");return r}},exports.goto=c.goto,exports.PtagUtils=d.PtagUtils,exports.ReportManager=x.ReportManager;
},{isPage:false,isComponent:false,currentFile:'pages/mendian_taro/utils/util.js'});$gwx23_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_0 || [];
function gz$gwx23_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_0=true;
var x=['./pages/mendian_taro/components/abnormal/abnormal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_0_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/abnormal/abnormal.wxml'] = [$gwx23_XC_0, './pages/mendian_taro/components/abnormal/abnormal.wxml'];else __wxAppCode__['pages/mendian_taro/components/abnormal/abnormal.wxml'] = $gwx23_XC_0( './pages/mendian_taro/components/abnormal/abnormal.wxml' );
	;__wxRoute = "pages/mendian_taro/components/abnormal/abnormal";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/abnormal/abnormal.js";define("pages/mendian_taro/components/abnormal/abnormal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../bases/component").JDComponent)({properties:{},data:{},methods:{onTap:function(){this.triggerEvent("myevent")}}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/abnormal/abnormal.js'});require("pages/mendian_taro/components/abnormal/abnormal.js");$gwx23_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_1 || [];
function gz$gwx23_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([[7],[3,'adid']])
Z([[7],[3,'areaid']])
Z([3,'onCloseAddress'])
Z([3,'onSwitchAddress'])
Z([[7],[3,'latitude']])
Z([[7],[3,'longitude']])
Z([1,2])
Z([[7],[3,'shopParams']])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_1=true;
var x=['./pages/mendian_taro/components/address/address.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_1_1()
var xC=_v()
_(r,xC)
if(_oz(z,0,e,s,gg)){xC.wxVkey=1
var oD=_mz(z,'address-layer',['loadAddressList',-1,'showClose',-1,'adid',1,'areaid',1,'bind:closeAddress',2,'bind:switchAddress',3,'latitude',4,'longitude',5,'mode',6,'shopParams',7,'showAddressLayerFlag',8],[],e,s,gg)
_(xC,oD)
}
xC.wxXCkey=1
xC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/address/address.wxml'] = [$gwx23_XC_1, './pages/mendian_taro/components/address/address.wxml'];else __wxAppCode__['pages/mendian_taro/components/address/address.wxml'] = $gwx23_XC_1( './pages/mendian_taro/components/address/address.wxml' );
	;__wxRoute = "pages/mendian_taro/components/address/address";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/address/address.js";define("pages/mendian_taro/components/address/address.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var n in a)Object.prototype.hasOwnProperty.call(a,n)&&(e[n]=a[n])}return e},t=require("../../../../bases/component"),a=require("../../utils/util"),n=require("../../model/basedata"),s=require("../../utils/locationHelper"),d=null;new t.JDComponent({data:{visible:!1,adid:"",areaid:"",thisPagePath:"",longitude:0,latitude:0,shopParams:{venderid:null,shopid:null,shoptype:null}},lifetimes:{ready:function(){this.initData(),this.setAddrData(),this.initEvent()}},methods:{initEvent:function(){var e=this,t=getApp().event;t.on("mendianStore:address_show",function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};e.data.thisPagePath==(0,a.getCurrentPagePath)()&&(t.next&&(d=t.next),e.setAddrData().then(function(){return e.openAddress()}).catch(function(){return e.openAddress()}))}),t.on("mendianStore:address_hide",function(){e.data.thisPagePath==(0,a.getCurrentPagePath)()&&e.hideAddress()})},initData:function(){this.setData(e({thisPagePath:(0,a.getCurrentPagePath)()},this.getShopParams()))},setAddrData:function(){var t=this;return(0,s.getAddress)().then(function(n){var s=n.addressId,d=n.areaId,i=n.lng,r=n.lat;t.setData(e({thisPagePath:(0,a.getCurrentPagePath)(),adid:s,areaid:d,longitude:i,latitude:r},t.getShopParams()))})},getShopParams:function(){var e=(0,n.getGlobalData)();return{shopParams:{venderid:e.venderId,shopid:e.storeId,shoptype:e.venderSource}}},openAddress:function(){this.setData({visible:!0})},hideAddress:function(){this.setData({visible:!1}),d=null},onSwitchAddress:function(e){var t=e.detail,a=t.areaId,n=t.addressName,i=t.coordinate,r=t.areaName,o=t.addrName,h=i.split(","),u=a.split("_");(0,s.saveLBSAddress)(e.detail),d&&d({detailAddress:n||o,fourAddress:r,lng:h[1],lat:h[2],provinceId:u[0],cityId:u[1],countyId:u[2],townId:u[3]})},onCloseAddress:function(e){this.hideAddress()}}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/address/address.js'});require("pages/mendian_taro/components/address/address.js");$gwx23_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_2 || [];
function gz$gwx23_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'tag_page header-box-def '],[[2,'?:'],[[7],[3,'infoNetLoad']],[1,'header-infoShow'],[1,'']]])
Z([3,'header-right'])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'baseInfoData']],[3,'switchStatus']],[1,1]],[[2,'!'],[[7],[3,'hasAddressError']]]])
Z([[2,'||'],[[2,'!='],[[6],[[7],[3,'baseInfoData']],[3,'baseFreight']],[1,undefined]],[[2,'=='],[[6],[[7],[3,'baseInfoData']],[3,'isClose']],[1,0]]])
Z([3,'header-time-row'])
Z([[2,'=='],[[6],[[7],[3,'baseInfoData']],[3,'isDaDaDelivery']],[1,true]])
Z([[2,'=='],[[6],[[7],[3,'baseInfoData']],[3,'isClose']],[1,0]])
Z([[2,'!='],[[6],[[7],[3,'baseInfoData']],[3,'baseFreight']],[1,undefined]])
Z([[2,'||'],[[2,'||'],[[2,'!='],[[6],[[6],[[7],[3,'baseInfoData']],[3,'coupon']],[3,'length']],[1,0]],[[2,'!='],[[6],[[6],[[7],[3,'baseInfoData']],[3,'promotion']],[3,'length']],[1,0]]],[[2,'=='],[[6],[[7],[3,'baseInfoData']],[3,'isClose']],[1,1]]])
Z([[2,'!='],[[6],[[6],[[7],[3,'baseInfoData']],[3,'coupon']],[3,'length']],[1,0]])
Z([3,'couponMore'])
Z([3,'header-footer-row'])
Z([[2,'&&'],[[2,'=='],[[6],[[6],[[7],[3,'baseInfoData']],[3,'promotion']],[3,'length']],[1,0]],[[2,'!='],[[6],[[6],[[7],[3,'baseInfoData']],[3,'coupon']],[3,'length']],[1,0]]])
Z([[2,'!='],[[6],[[6],[[7],[3,'baseInfoData']],[3,'promotion']],[3,'length']],[1,0]])
Z(z[10])
Z(z[11])
Z(z[13])
Z([[2,'=='],[[6],[[7],[3,'baseInfoData']],[3,'isClose']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_2=true;
var x=['./pages/mendian_taro/components/baseInfo/baseInfo.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_2_1()
var cF=_n('view')
_rz(z,cF,'class',0,e,s,gg)
var oH=_n('view')
_rz(z,oH,'class',1,e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,2,e,s,gg)){cI.wxVkey=1
}
var oJ=_v()
_(oH,oJ)
if(_oz(z,3,e,s,gg)){oJ.wxVkey=1
var lK=_n('view')
_rz(z,lK,'class',4,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,5,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(lK,tM)
if(_oz(z,6,e,s,gg)){tM.wxVkey=1
}
var eN=_v()
_(lK,eN)
if(_oz(z,7,e,s,gg)){eN.wxVkey=1
}
aL.wxXCkey=1
tM.wxXCkey=1
eN.wxXCkey=1
_(oJ,lK)
}
cI.wxXCkey=1
oJ.wxXCkey=1
_(cF,oH)
var hG=_v()
_(cF,hG)
if(_oz(z,8,e,s,gg)){hG.wxVkey=1
var bO=_n('view')
var oP=_v()
_(bO,oP)
if(_oz(z,9,e,s,gg)){oP.wxVkey=1
var fS=_mz(z,'view',['bindtap',10,'class',1],[],e,s,gg)
var cT=_v()
_(fS,cT)
if(_oz(z,12,e,s,gg)){cT.wxVkey=1
}
cT.wxXCkey=1
_(oP,fS)
}
var xQ=_v()
_(bO,xQ)
if(_oz(z,13,e,s,gg)){xQ.wxVkey=1
var hU=_mz(z,'view',['bindtap',14,'class',1],[],e,s,gg)
var oV=_v()
_(hU,oV)
if(_oz(z,16,e,s,gg)){oV.wxVkey=1
}
oV.wxXCkey=1
_(xQ,hU)
}
var oR=_v()
_(bO,oR)
if(_oz(z,17,e,s,gg)){oR.wxVkey=1
}
oP.wxXCkey=1
xQ.wxXCkey=1
oR.wxXCkey=1
_(hG,bO)
}
hG.wxXCkey=1
_(r,cF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/baseInfo/baseInfo.wxml'] = [$gwx23_XC_2, './pages/mendian_taro/components/baseInfo/baseInfo.wxml'];else __wxAppCode__['pages/mendian_taro/components/baseInfo/baseInfo.wxml'] = $gwx23_XC_2( './pages/mendian_taro/components/baseInfo/baseInfo.wxml' );
	;__wxRoute = "pages/mendian_taro/components/baseInfo/baseInfo";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/baseInfo/baseInfo.js";define("pages/mendian_taro/components/baseInfo/baseInfo.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../bases/component").JDComponent)({properties:{baseInfoData:{type:Object,value:""},infoNetLoad:{type:String,value:""},hasAddressError:{type:Boolean,value:!1}},data:{},attached:function(){},methods:{couponMore:function(e){this.triggerEvent("couponMore",e)},storeToggle:function(){this.triggerEvent("storeToggle")}}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/baseInfo/baseInfo.js'});require("pages/mendian_taro/components/baseInfo/baseInfo.js");$gwx23_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_3 || [];
function gz$gwx23_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'getCouponData'])
Z([3,'layerCloseBase'])
Z([3,'couponBase'])
Z([3,'coupon'])
Z([3,'promotion'])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_3=true;
var x=['./pages/mendian_taro/components/baseMore/baseMore.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_3_1()
var oX=_n('view')
var lY=_mz(z,'coupon',['bind:getCouponData',0,'bind:layerCloseOut',1,'couponScene',1,'id',2],[],e,s,gg)
_(oX,lY)
var aZ=_n('promotion')
_rz(z,aZ,'id',4,e,s,gg)
_(oX,aZ)
_(r,oX)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/baseMore/baseMore.wxml'] = [$gwx23_XC_3, './pages/mendian_taro/components/baseMore/baseMore.wxml'];else __wxAppCode__['pages/mendian_taro/components/baseMore/baseMore.wxml'] = $gwx23_XC_3( './pages/mendian_taro/components/baseMore/baseMore.wxml' );
	;__wxRoute = "pages/mendian_taro/components/baseMore/baseMore";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/baseMore/baseMore.js";define("pages/mendian_taro/components/baseMore/baseMore.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../bases/component").JDComponent)({properties:{slogan:{type:String,value:""}},data:{expoStatusCoupon:!1,expoStatusPromotion:!1,expoStatusNotice:!1,heightPro:"",heightCoupon:""},ready:function(){var o=this;o.couponDataSel=o.selectComponent("#coupon"),o.promotionDataSel=o.selectComponent("#promotion"),this.couponMoreExp()},methods:{getCouponData:function(){this.triggerEvent("getCouponData")},closeSendStatus:function(){var o=this.data;1==o.expoStatusCoupon&&this.setData({expoStatusCoupon:!1}),1==o.expoStatusPromotion&&this.setData({expoStatusPromotion:!1})},couponMoreExp:function(){var o=this,t=this;t.closeSendStatus();var a=t.couponDataSel.data,e=a.couponDataDraw,n=a.couponDataUse,i=a.batchIdArrBase;e.concat(n).forEach(function(o){i.push({id:o.batchId})});var p=(e.length||0)+(n.length||0),r=t.promotionDataSel.data.promotionData.length||0;p&&t.couponDataSel.getCouponHeightBase(),r&&(t.getPromotionsIdArr(),t.promotionDataSel.getPromtionHeight()),this.$setTimeout(function(){o.setData({heightCoupon:t.couponDataSel.data.couponHeight,heightPro:t.promotionDataSel.data.promotionHeight}),0==t.couponDataSel.data.couponDataDraw&&0==t.couponDataSel.data.couponDataUse||0!=t.data.expoStatusCoupon||t.setData({expoStatusCoupon:!0}),0!=t.promotionDataSel.data.promotionData.length&&0==t.data.expoStatusPromotion&&t.data.heightCoupon<420&&t.setData({expoStatusPromotion:!0})},500)},layerCloseBase:function(){this.triggerEvent("layerCloseOut")},getPromotionsIdArr:function(){var o=this.promotionDataSel.data,t=o.promotionData,a=o.promotionsIdArr;t.forEach(function(o){a.push({id:o.promotionId})})},couponMoreExpScroll:function(o){var t=this,a=o.detail.scrollTop;this.$setTimeout(function(){0!=t.promotionDataSel.data.promotionData.length&&1!=t.data.expoStatusPromotion&&a+450>t.data.heightCoupon&&t.setData({expoStatusPromotion:!0})},300)}}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/baseMore/baseMore.js'});require("pages/mendian_taro/components/baseMore/baseMore.js");$gwx23_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_4 || [];
function gz$gwx23_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'bottomContent']],[[7],[3,'bottomData']]])
Z([a,[3,'bottom-tab '],[[2,'?:'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'bottomData']],[3,'tipTypeCode']],[1,22]],[[2,'=='],[[6],[[7],[3,'bottomData']],[3,'tipTypeCode']],[1,1]]],[1,'rest'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'isIphoneX'],[1,'']]])
Z([[7],[3,'place']])
Z([[7],[3,'startPrice']])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_4=true;
var x=['./pages/mendian_taro/components/bottomTab/bottomTab.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_4_1()
var e2=_v()
_(r,e2)
if(_oz(z,0,e,s,gg)){e2.wxVkey=1
var b3=_n('view')
_rz(z,b3,'class',1,e,s,gg)
var o4=_v()
_(b3,o4)
if(_oz(z,2,e,s,gg)){o4.wxVkey=1
}
var x5=_v()
_(b3,x5)
if(_oz(z,3,e,s,gg)){x5.wxVkey=1
}
o4.wxXCkey=1
x5.wxXCkey=1
_(e2,b3)
}
e2.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/bottomTab/bottomTab.wxml'] = [$gwx23_XC_4, './pages/mendian_taro/components/bottomTab/bottomTab.wxml'];else __wxAppCode__['pages/mendian_taro/components/bottomTab/bottomTab.wxml'] = $gwx23_XC_4( './pages/mendian_taro/components/bottomTab/bottomTab.wxml' );
	;__wxRoute = "pages/mendian_taro/components/bottomTab/bottomTab";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/bottomTab/bottomTab.js";define("pages/mendian_taro/components/bottomTab/bottomTab.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../utils/locationHelper"),e=require("../../model/basedata"),o=require("../../../../bases/component"),i=require("../../utils/util");new o.JDComponent({properties:{bottomData:{type:Object,value:{},observer:function(t,e,o){this.setData({place:!1,startPrice:!1,bottomContent:""});var r={isShow:!1};if(t){var a=void 0;if(t.errorCode)return this.setData({isShowBottom:!1}),void this.triggerEvent("showevent",r);var n=t.totalPrice?t.totalPrice:0,s=t.initialDeliveryPrice?t.initialDeliveryPrice:0;if(1==t.tipTypeCode)a="当前位置超出门店配送范围",this.setData({bottomContent:a,place:!0});else if(22==t.tipTypeCode)a="门店休息中",this.setData({bottomContent:a});else if(!n&&s)a="当前门店起送价"+t.initialDeliveryPrice+"元",this.setData({bottomContent:a});else if(n&&parseFloat(n)<parseFloat(s)){var d=(0,i.minus)(s,n);a="当前门店已购买"+t.totalPrice+"元，差",this.setData({bottomContent:a,startPrice:!0,buyCur:d})}a&&(r.isShow=!0)}this.triggerEvent("showevent",r)}}},data:{isIphoneX:!1,bottomContent:"",place:!1,startPrice:!1,buyCur:0},methods:{goMergeOrder:function(t){var e=t.currentTarget.dataset.promotionid;this.$goto("/pages/mendian_taro/pages/mergeOrder/mergeOrder?promotionId="+e+"&promotionType=1","navigateTo")},changePlace:function(){this.openSelectAddress()},openSelectAddress:function(){var e=this;(0,t.showAddressSelectPage)().then(function(t){if(t&&t.hasOwnProperty("provinceId")){var o=t.detailAddress,i=t.fourAddress,r=void 0===i?"":i,a=t.lng,n=void 0===a?0:a,s=t.lat,d=void 0===s?0:s,c=t.provinceId,l=void 0===c?0:c,v=t.cityId,p=void 0===v?0:v,h=t.countyId,u=void 0===h?0:h,g=t.townId,m=void 0===g?0:g;e.triggerEvent("changeplace",{orderLng:n,orderLat:d,locationId:l+"-"+p+"-"+u+"-"+m,addressText:o||r})}})}},attached:function(){(0,e.getGlobalData)().systemInfo.notch&&this.setData({isIphoneX:!0})}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/bottomTab/bottomTab.js'});require("pages/mendian_taro/components/bottomTab/bottomTab.js");$gwx23_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_5 || [];
function gz$gwx23_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[7],[3,'businessNetStatus']],[1,true]])
Z([a,[[2,'=='],[[7],[3,'businessNetStatus']],[1,false]],[3,' ']])
Z([3,'refreshBusi'])
Z([3,'netless'])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_5=true;
var x=['./pages/mendian_taro/components/businessInfo/businessInfo.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_5_1()
var f7=_v()
_(r,f7)
if(_oz(z,0,e,s,gg)){f7.wxVkey=1
}
else{f7.wxVkey=2
var c8=_mz(z,'storeTip-comp',['bindevent',2,'showInformation',1],[],e,s,gg)
_(f7,c8)
}
f7.wxXCkey=1
f7.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/businessInfo/businessInfo.wxml'] = [$gwx23_XC_5, './pages/mendian_taro/components/businessInfo/businessInfo.wxml'];else __wxAppCode__['pages/mendian_taro/components/businessInfo/businessInfo.wxml'] = $gwx23_XC_5( './pages/mendian_taro/components/businessInfo/businessInfo.wxml' );
	;__wxRoute = "pages/mendian_taro/components/businessInfo/businessInfo";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/businessInfo/businessInfo.js";define("pages/mendian_taro/components/businessInfo/businessInfo.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){return e&&e.__esModule?e:{default:e}}(require("../../service/api")),t=require("../../utils/util");new(require("../../../../bases/component").JDComponent)({properties:{},data:{businessNetStatus:!0,businessNetLoad:!1,customerPhone:"",storeTelephone:"",storeMobilePhone:""},attached:function(){this.getBusiInfoData()},methods:{refreshBusi:function(){this.getBusiInfoData()},getBusiInfoData:function(){e.default.getBusinessInfoData(this)},jumpQualification:function(){this.$goto("/pages/mendian_taro/pages/store/businessQualification/businessQualification","navigateTo")},callMeLayer:function(){var e=this.data,n=e.customerPhone,o=e.storeTelephone,s=e.storeMobilePhone;(0,t.makeCall)([n,o,s])},makeCall:function(e){wx.showActionSheet({itemList:e,success:function(t){wx.getSystemInfo({success:function(n){"android"==n.platform?(e.pop(),wx.makePhoneCall({phoneNumber:e[t.tapIndex]})):wx.makePhoneCall({phoneNumber:e[t.tapIndex]})}})}})}}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/businessInfo/businessInfo.js'});require("pages/mendian_taro/components/businessInfo/businessInfo.js");$gwx23_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_6 || [];
function gz$gwx23_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_6=true;
var x=['./pages/mendian_taro/components/cartDot/cartDot.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_6_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/cartDot/cartDot.wxml'] = [$gwx23_XC_6, './pages/mendian_taro/components/cartDot/cartDot.wxml'];else __wxAppCode__['pages/mendian_taro/components/cartDot/cartDot.wxml'] = $gwx23_XC_6( './pages/mendian_taro/components/cartDot/cartDot.wxml' );
	;__wxRoute = "pages/mendian_taro/components/cartDot/cartDot";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/cartDot/cartDot.js";define("pages/mendian_taro/components/cartDot/cartDot.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../model/basedata");new(require("../../../../bases/component").JDComponent)({data:{dotX:0,dotY:0,showDot:!1,hideCartDot:!0,cartcartAnimationX:"",cartcartAnimationY:"",hide_good_box:!0,bus_x:0,bus_y:0,height:0},attached:function(){var i=(0,t.getGlobalData)().systemInfo.screenHeight,s=void 0===i?667:i;this.busPos={x:20,y:s}},methods:{addToCart:function(t){this.finger={};var i={};this.finger.x=t.touches[0].clientX,this.finger.y=t.touches[0].clientY,this.finger.x>this.busPos.x?this.busPos.y-this.finger.y<250?i.x=this.busPos.x:i.x=(this.finger.x-this.busPos.x)/2+this.busPos.x:i.x=(this.busPos.x-this.finger.x)/2+this.finger.x,this.finger.y<this.busPos.y?i.y=this.finger.y:i.y=this.busPos.y,this.linePos=this.bezier([this.busPos,i,this.finger],30),this.startAnimation()},setDelayTime:function(t){var i=this;return new Promise(function(s,e){i.$setTimeout(function(){s()},t)})},createAnimation:function(i,s){var e=this,n=(0,t.getGlobalData)("systemInfo"),a=n.screenWidth,o=void 0===a?375:a,r=n.screenHeight,h=o,u=(void 0===r?667:r)-50,x=this,y=x.flyX(h,i),c=x.flyY(u,s);x.setData({dotX:i,dotY:s,showDot:!0}),x.setDelayTime(100).then(function(){return x.setData({cartAnimationX:y.export(),cartAnimationY:c.export()}),x.setDelayTime(400)}).then(function(){x.setData({cartAnimationX:e.flyX(0,0,0).export(),cartAnimationY:e.flyY(0,0,0).export(),showDot:!1})})},flyX:function(t,i,s){var e=wx.createAnimation({duration:s||400,timingFunction:"linear"});return e.translateX(-i).step(),e},flyY:function(t,i,s){var e=wx.createAnimation({duration:s||400,timingFunction:"ease-in"});return e.translateY(t-i).step(),e},bezier:function(t,i){for(var s=[],e=[],n=[],a=Math.sqrt(Math.pow(t[1].x-t[0].x,2)+Math.pow(t[1].y-t[0].y,2)),o=a/i,r=Math.sqrt(Math.pow(t[2].x-t[1].x,2)+Math.pow(t[2].y-t[1].y,2))/i,h=(t[1].y-t[0].y)/(t[1].x-t[0].x),u=(t[2].y-t[1].y)/(t[2].x-t[1].x),x=Math.atan(h),y=Math.atan(u),c=1;c<=i;c++){var f=o*c,m=r*c,b={};b.x=f*Math.cos(x)+t[0].x,b.y=f*Math.sin(x)+t[0].y,e.push(b);var d={};d.x=m*Math.cos(y)+t[1].x,d.y=m*Math.sin(y)+t[1].y,n.push(d);var l=(d.y-b.y)/(d.x-b.x),g=Math.atan(l),v=f/a*Math.sqrt(Math.pow(d.x-b.x,2)+Math.pow(d.y-b.y,2)),p={};p.x=v*Math.cos(g)+b.x,p.y=v*Math.sin(g)+b.y,s.push(p)}return{bezier_points:s}},startAnimation:function(){var t=this;if(!this.timer){var i=0,s=this,e=s.linePos.bezier_points;i=e.length,this.setData({hide_good_box:!1,bus_x:s.finger.x,bus_y:s.finger.y}),this.timer=this.$setInterval(function(){e[--i]&&void 0!==e[i].x&&s.setData({bus_x:e[i].x,bus_y:e[i].y}),i<1&&(t.$clearInterval(s.timer),s.timer=null,s.setData({hide_good_box:!0}),s.triggerEvent("downEnd"))},16)}}}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/cartDot/cartDot.js'});require("pages/mendian_taro/components/cartDot/cartDot.js");$gwx23_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_7 || [];
function gz$gwx23_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'productItem'])
Z([[7],[3,'parentArr']])
Z([3,'index'])
Z([3,'goDetail'])
Z([3,'productItem-list tag_view'])
Z([[7],[3,'index']])
Z([[7],[3,'productItem']])
Z([a,[3,'productItem-menu tag_view '],[[2,'?:'],[[2,'&&'],[[2,'>'],[[6],[[6],[[7],[3,'productItem']],[3,'saleAttrs']],[3,'length']],[1,0]],[[2,'>'],[[6],[[6],[[7],[3,'productItem']],[3,'promotionLimits']],[3,'length']],[1,0]]],[1,'productItem-height'],[1,'']]])
Z([3,'productItem-picture tag_view'])
Z([3,'productItem-commodity'])
Z([1,false])
Z([[12],[[7],[3,'parseImgUrl']],[[5],[[5],[[5],[[6],[[7],[3,'productItem']],[3,'imageUrl']]],[1,'120x120']],[1,false]]])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'productItem']],[3,'stockStatus']],[1,0]],[[2,'=='],[[6],[[7],[3,'productItem']],[3,'skuStatus']],[1,0]]])
Z([[2,'=='],[[6],[[7],[3,'productItem']],[3,'skuStatus']],[1,0]])
Z([[2,'=='],[[6],[[7],[3,'productItem']],[3,'stockStatus']],[1,0]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'productItem']],[3,'skuStatus']],[1,1]],[[2,'&&'],[[2,'<='],[[6],[[7],[3,'productItem']],[3,'stockNum']],[1,5]],[[2,'!='],[[6],[[7],[3,'productItem']],[3,'stockNum']],[[2,'-'],[1,1]]]]])
Z([a,[3,'productItem-good '],[[2,'?:'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'productItem']],[3,'stockStatus']],[1,0]],[[2,'=='],[[6],[[7],[3,'productItem']],[3,'skuStatus']],[1,0]]],[1,'productItem-short'],[1,'']],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'>'],[[6],[[6],[[7],[3,'productItem']],[3,'saleAttrs']],[3,'length']],[1,0]],[[2,'>'],[[6],[[6],[[7],[3,'productItem']],[3,'promotionLimits']],[3,'length']],[1,0]]],[1,'productItem-bill'],[1,'']]])
Z([[2,'>'],[[6],[[6],[[7],[3,'productItem']],[3,'saleAttrs']],[3,'length']],[1,0]])
Z([[6],[[7],[3,'productItem']],[3,'saleAttrs']])
Z(z[2])
Z([[2,'!='],[[7],[3,'index']],[[2,'-'],[[6],[[6],[[7],[3,'productItem']],[3,'saleAttrs']],[3,'length']],[1,1]]])
Z([3,'productItem-buy tag_view'])
Z(z[13])
Z([[2,'=='],[[6],[[7],[3,'productItem']],[3,'skuStatus']],[1,1]])
Z([3,'productItem-price tag_view'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'productItem']],[3,'jdPrice']],[[2,'!='],[[6],[[7],[3,'productItem']],[3,'jdPrice']],[1,'']]],[[2,'>'],[[6],[[7],[3,'productItem']],[3,'jdPrice']],[1,0]]])
Z(z[14])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'productItem']],[3,'jdPrice']],[1,'']],[[2,'<'],[[6],[[7],[3,'productItem']],[3,'jdPrice']],[1,0]]])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'productItem']],[3,'skuStatus']],[1,0]],[[2,'=='],[[6],[[7],[3,'productItem']],[3,'stockStatus']],[1,0]]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'productItem']],[3,'stockStatus']],[1,1]],[[2,'=='],[[6],[[7],[3,'productItem']],[3,'skuStatus']],[1,1]]])
Z([3,'showKeyboard'])
Z([3,'updateNum'])
Z([3,'1'])
Z([3,'productItem-button'])
Z(z[6])
Z([[6],[[7],[3,'productItem']],[3,'skuId']])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_7=true;
var x=['./pages/mendian_taro/components/cartItem/cartItem.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_7_1()
var cAB=_v()
_(r,cAB)
var oBB=function(aDB,lCB,tEB,gg){
var bGB=_mz(z,'view',['bindtap',3,'class',1,'data-index',2,'data-item',3],[],aDB,lCB,gg)
var oHB=_n('view')
_rz(z,oHB,'class',7,aDB,lCB,gg)
var xIB=_n('view')
_rz(z,xIB,'class',8,aDB,lCB,gg)
var oNB=_mz(z,'image-loader',['class',9,'lazyLoad',1,'url',2],[],aDB,lCB,gg)
_(xIB,oNB)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,12,aDB,lCB,gg)){oJB.wxVkey=1
}
var fKB=_v()
_(xIB,fKB)
if(_oz(z,13,aDB,lCB,gg)){fKB.wxVkey=1
}
var cLB=_v()
_(xIB,cLB)
if(_oz(z,14,aDB,lCB,gg)){cLB.wxVkey=1
}
var hMB=_v()
_(xIB,hMB)
if(_oz(z,15,aDB,lCB,gg)){hMB.wxVkey=1
}
oJB.wxXCkey=1
fKB.wxXCkey=1
cLB.wxXCkey=1
hMB.wxXCkey=1
_(oHB,xIB)
var cOB=_n('view')
_rz(z,cOB,'class',16,aDB,lCB,gg)
var oPB=_v()
_(cOB,oPB)
if(_oz(z,17,aDB,lCB,gg)){oPB.wxVkey=1
var lQB=_v()
_(oPB,lQB)
var aRB=function(eTB,tSB,bUB,gg){
var xWB=_v()
_(bUB,xWB)
if(_oz(z,20,eTB,tSB,gg)){xWB.wxVkey=1
}
xWB.wxXCkey=1
return bUB
}
lQB.wxXCkey=2
_2z(z,18,aRB,aDB,lCB,gg,lQB,'item','index','index')
}
var oXB=_n('view')
_rz(z,oXB,'class',21,aDB,lCB,gg)
var fYB=_v()
_(oXB,fYB)
if(_oz(z,22,aDB,lCB,gg)){fYB.wxVkey=1
}
var cZB=_v()
_(oXB,cZB)
if(_oz(z,23,aDB,lCB,gg)){cZB.wxVkey=1
var c3B=_n('view')
_rz(z,c3B,'class',24,aDB,lCB,gg)
var o4B=_v()
_(c3B,o4B)
if(_oz(z,25,aDB,lCB,gg)){o4B.wxVkey=1
var a6B=_v()
_(o4B,a6B)
if(_oz(z,26,aDB,lCB,gg)){a6B.wxVkey=1
}
a6B.wxXCkey=1
}
var l5B=_v()
_(c3B,l5B)
if(_oz(z,27,aDB,lCB,gg)){l5B.wxVkey=1
}
o4B.wxXCkey=1
l5B.wxXCkey=1
_(cZB,c3B)
}
var h1B=_v()
_(oXB,h1B)
if(_oz(z,28,aDB,lCB,gg)){h1B.wxVkey=1
}
var o2B=_v()
_(oXB,o2B)
if(_oz(z,29,aDB,lCB,gg)){o2B.wxVkey=1
var t7B=_mz(z,'cartNum',['bind:showKeyboard',30,'bind:update',1,'cartPop',2,'class',3,'item',4,'skuId',5],[],aDB,lCB,gg)
_(o2B,t7B)
}
fYB.wxXCkey=1
cZB.wxXCkey=1
h1B.wxXCkey=1
o2B.wxXCkey=1
o2B.wxXCkey=3
_(cOB,oXB)
oPB.wxXCkey=1
_(oHB,cOB)
_(bGB,oHB)
_(tEB,bGB)
return tEB
}
cAB.wxXCkey=4
_2z(z,1,oBB,e,s,gg,cAB,'productItem','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/cartItem/cartItem.wxml'] = [$gwx23_XC_7, './pages/mendian_taro/components/cartItem/cartItem.wxml'];else __wxAppCode__['pages/mendian_taro/components/cartItem/cartItem.wxml'] = $gwx23_XC_7( './pages/mendian_taro/components/cartItem/cartItem.wxml' );
	;__wxRoute = "pages/mendian_taro/components/cartItem/cartItem";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/cartItem/cartItem.js";define("pages/mendian_taro/components/cartItem/cartItem.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var a in r)Object.prototype.hasOwnProperty.call(r,a)&&(e[a]=r[a])}return e},t=require("../../model/basedata"),r=require("../../store/index");new(require("../../../../bases/component").JDComponent)((0,r.bindStore)(r.cartLayer)({properties:{parentArr:Object,lastProduct:Boolean},actions:["getDeleteProduct"],methods:{goDetail:function(t){var r=t.currentTarget.dataset,a=r.item,o=r.index;this.triggerEvent("detail",e({},a,{index:o}))},deleteGood:function(e,r){var a=this,o=(0,t.getGlobalData)(),d=o.appId,i=o.storeId,n=o.cartUUId,s={appId:d,storeId:i,orderLng:o.orderLng,orderLat:o.orderLat,locationId:o.locationId,skuOperList:e,detailFlag:1,uuid:n};this.getDeleteProduct(this,s).then(function(e){a.triggerEvent("deleteSku",{cartInfo:e.body,item:r.currentTarget.dataset.skuid})})},deleteProduct:function(e){var t=e.target.dataset.skuid,r=[{skuId:t.skuId,skuUuid:t.skuUuid,checkType:t.checkType}];this.deleteGood(r,e)},updateNum:function(e){this.triggerEvent("updateNum",e.detail)},showKeyboard:function(){this.triggerEvent("showKeyboard")}},attached:function(){this.setData({versionName:!0})}}));
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/cartItem/cartItem.js'});require("pages/mendian_taro/components/cartItem/cartItem.js");$gwx23_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_8 || [];
function gz$gwx23_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'custom']]])
Z([a,[3,'cart-num '],[[2,'?:'],[[7],[3,'disabled']],[1,'disabled'],[1,'']],[3,' '],[[2,'?:'],[[2,'||'],[[2,'!'],[[7],[3,'item']]],[[2,'!'],[[6],[[7],[3,'item']],[3,'skuNum']]]],[1,'num0'],[1,'']]])
Z([3,'cartNum'])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'skuNum']],[1,0]])
Z(z[3])
Z([[2,'?:'],[[2,'||'],[[7],[3,'disabled']],[[7],[3,'plusDisabled']]],[1,'onAddFail'],[1,'add']])
Z([[7],[3,'item']])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_8=true;
var x=['./pages/mendian_taro/components/cartNum/cartNum.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_8_1()
var b9B=_n('view')
var o0B=_v()
_(b9B,o0B)
if(_oz(z,0,e,s,gg)){o0B.wxVkey=1
var xAC=_mz(z,'view',['class',1,'data-target',1],[],e,s,gg)
var oBC=_v()
_(xAC,oBC)
if(_oz(z,3,e,s,gg)){oBC.wxVkey=1
}
var fCC=_v()
_(xAC,fCC)
if(_oz(z,4,e,s,gg)){fCC.wxVkey=1
}
oBC.wxXCkey=1
fCC.wxXCkey=1
_(o0B,xAC)
}
else{o0B.wxVkey=2
var cDC=_mz(z,'view',['catchtap',5,'data-item',1],[],e,s,gg)
var hEC=_n('slot')
_(cDC,hEC)
_(o0B,cDC)
}
o0B.wxXCkey=1
_(r,b9B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/cartNum/cartNum.wxml'] = [$gwx23_XC_8, './pages/mendian_taro/components/cartNum/cartNum.wxml'];else __wxAppCode__['pages/mendian_taro/components/cartNum/cartNum.wxml'] = $gwx23_XC_8( './pages/mendian_taro/components/cartNum/cartNum.wxml' );
	;__wxRoute = "pages/mendian_taro/components/cartNum/cartNum";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/cartNum/cartNum.js";define("pages/mendian_taro/components/cartNum/cartNum.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){return t&&t.__esModule?t:{default:t}}var a=Object.assign||function(t){for(var a=1;a<arguments.length;a++){var e=arguments[a];for(var s in e)Object.prototype.hasOwnProperty.call(e,s)&&(t[s]=e[s])}return t},e=t(require("../../service/cartLayer")),s=require("../../utils/util"),i=require("../../model/basedata"),u=require("../../../../bases/component"),r=require("../../pages/index/ptag"),o=require("../../report/report"),d=require("../../report/constant"),n=t(require("../../../../common/wxcontext.js"));new u.JDComponent({properties:{disabled:{type:Boolean,value:!1},skuId:String,custom:{type:Boolean,value:!1},item:{type:Object,value:{skuNum:0},observer:function(t,a,e){this.updateBtnStatus(t)}},cartPop:{type:String,value:"0"},hasSales:Boolean},data:{selectionStart:0,selectionEnd:0},methods:{updateBtnStatus:function(t){if(t)if(0==t.stockStatus)this.setData({disabled:!0});else{var a=t.stockNum;(-1==a||a>t.promotionLimitNum)&&(a=t.promotionLimitNum),a>=0&&t.skuNum>=a||t.skuNum>=t.maxCartNum?t.promotionLimitType&&9==t.promotionLimitType?t.stockNum>-1&&t.stockNum<=t.promotionLimitNum?this.setData({plusDisabled:!0}):this.setData({plusDisabled:!1}):this.setData({plusDisabled:!0}):this.setData({plusDisabled:!1})}else this.setData({plusDisabled:!1})},add:(0,s.throttle)(function(t){var a=this,s=this.mergeParams(t),u=s.skuId,r=s.item,l=s.params;r&&r.skuNum?r&&r.skuNum&&(this.data.hasSales?this.triggerEvent("showSpec",{parentEv:t}):this.updateCartNum(l,r,"add",t),"0"==this.data.cartPop?o.REPORT.click({eid:d.PRODUCT_EDIT,eparam:{venderid:(0,i.getGlobalData)().venderId,storeid:(0,i.getGlobalData)().storeId,skuid:u}}):o.REPORT.click({eid:d.CART_EDIT,eparam:{venderid:(0,i.getGlobalData)().venderId,storeid:(0,i.getGlobalData)().storeId,skuid:u}})):(l.skuOperList=[{skuId:u}],l.skuNum=1,e.default.getAddData(l).then(function(e){console.log("cartNum 加车 ",e),a.cartCallback(e,"add",l,t),n.default.JD.events.trigger("cartrefresh")}).catch(function(t){console.error(t),a.catchCallback(null,t)}),o.REPORT.click({eid:d.FIRST_ADD,eparam:{venderid:(0,i.getGlobalData)().venderId,storeid:(0,i.getGlobalData)().storeId,skuid:u}}))},600),min:(0,s.throttle)(function(t){var a=this,s=this.mergeParams(t),u=s.skuId,l=s.item,c=s.params,m=this.data.hasSales;if(m&&l.list.length>1)this.triggerEvent("specDelete",{spec:l,hassales:m,skuId:u});else if(l&&l.skuNum>1){var k="0"==this.data.cartPop&&m&&1===l.list.length?l.list[0]:l;console.log("规格删除item",k),this.updateCartNum(c,k,"minus"),"0"==this.data.cartPop?o.REPORT.click({eid:d.PRODUCT_EDIT,eparam:{venderid:(0,i.getGlobalData)().venderId,storeid:(0,i.getGlobalData)().storeId,skuid:u}}):o.REPORT.click({eid:d.CART_EDIT,eparam:{venderid:(0,i.getGlobalData)().venderId,storeid:(0,i.getGlobalData)().storeId,skuid:u}})}else if(l&&1==l.skuNum){c.detailFlag=this.data.cartPop,c.skuNum=0;var p="0"==this.data.cartPop&&m&&1===l.list.length?l.list[0]:l;c.skuOperList=[{skuId:u,skuUuid:p.skuUuid,checkType:p.checkType}],e.default.deleteCart(c).then(function(t){a.cartCallback(t,"minus",c),n.default.JD.events.trigger("cartrefresh")}).catch(function(t){console.error(t),a.catchCallback(null,t)}),(0,r.addClickPtag)(r.CLICK_PTAG.cartChangeGoodsCount),"0"==this.data.cartPop?o.REPORT.click({eid:d.PRODUCT_EDIT,eparam:{venderid:(0,i.getGlobalData)().venderId,storeid:(0,i.getGlobalData)().storeId,skuid:u}}):o.REPORT.click({eid:d.CART_EDIT,eparam:{venderid:(0,i.getGlobalData)().venderId,storeid:(0,i.getGlobalData)().storeId,skuid:u}})}},600),onAddFail:function(t){this.triggerEvent("addFail",t)},onInputTap:function(t){return this.inputEvent=t,!1},onFocus:function(t){this.triggerEvent("showKeyboard")},onBlur:function(t){var a=this,s=this.mergeParams(t),i=s.params,u=s.skuId,r=s.item,o=t.detail.value;i.skuNum=parseInt(o),i.skuNum>0?r.skuNum!=i.skuNum&&this.updateCartNum(i,this.data.item,"modify",this.inputEvent):(i.skuNum=0,i.detailFlag=this.data.cartPop,i.skuOperList=[{skuId:u,skuUuid:r.skuUuid,checkType:r.checkType}],e.default.deleteCart(i).then(function(t){a.cartCallback(t,"minus",i),n.default.JD.events.trigger("cartrefresh")}).catch(function(t){console.error(t),a.catchCallback(null,t)})),this.inputEvent=null},updateCartNum:function(t,a,s,i){var u=this,o=this.data.item.skuNum;if(t.detailFlag=this.data.cartPop,"add"==s?o++:"modify"==s?o=t.skuNum:o--,t.skuNum=o,-1==a.stockNum)t.skuNum>a.promotionLimitNum&&9!=a.promotionLimitType?t.skuNum=a.promotionLimitNum:t.skuNum>a.maxCartNum&&(t.skuNum=a.maxCartNum);else{var d=a.stockNum;d>a.promotionLimitNum?(d=a.promotionLimitNum,9!=a.promotionLimitType&&t.skuNum>d?t.skuNum=d:t.skuNum>a.maxCartNum&&(t.skuNum=a.maxCartNum)):t.skuNum>d?t.skuNum=d:t.skuNum>a.maxCartNum&&(t.skuNum=a.maxCartNum)}t.skuOperList=[{skuId:a.skuId,skuUuid:a.skuUuid,skuNum:t.skuNum}],t.skuNum>a.skuNum&&(s="modifyAdd"),e.default.updateCartNum(t).then(function(e){n.default.JD.events.trigger("cartrefresh"),t.skuNum==a.maxCartNum?u.cartCallback(e,s,t,i,a.maxCartNum):u.cartCallback(e,s,t,i)}).catch(function(t){console.error(t),u.catchCallback(null,t)}),(0,r.addClickPtag)(r.CLICK_PTAG.cartChangeGoodsCount)},mergeParams:function(t){var a=this.data.skuId,e=null;t&&(e=t.target.dataset.item);var s=(0,i.getGlobalData)(),u=s.storeId,r=s.cartUUId;return{skuId:a,item:e,params:{storeId:u,appId:s.appId,orderLng:s.orderLng,orderLat:s.orderLat,uuid:r,locationId:s.locationId}}},cartCallback:function(t,e,s,i,u){var r=this;if(t.body.errorCode)this.catchCallback(e);else{if(508==t.body.tipTypeCode||512==t.body.tipTypeCode)return void this.clearCart();if([505,507,513,599].indexOf(t.body.tipTypeCode)>-1)return void this.catchCallback(e);var o=s.skuOperList.length?s.skuOperList[0].skuId:"",d=this.data.item||t.body.tinySkuInfos.find(function(t){return t.skuId==o}),n={inputFlag:!1,"item.skuNum":s.skuNum};if(this.data.hasSales){var l=0,c=[];t.body.tinySkuInfos.forEach(function(t){t.productId===d.productId&&(l+=t.skuNum,c.push(t))}),n={inputFlag:!1,item:{skuNum:l,productId:d.productId,list:c}}}else d.skuUuid||(d=t.body.tinySkuInfos.find(function(t){return t.skuId==d.skuId}),n=a({},n,{"item.skuUuid":d.skuUuid})),0===s.skuNum&&(n=a({},n,{"item.skuUuid":""}));this.setData(n,function(){r.updateBtnStatus(r.data.item)});var m={e:i,type:e,cartInfo:a({},t.body,{cartPop:this.data.cartPop,triggerSource:"cartNum"}),targetSku:this.data.skuId,skuNum:s.skuNum,cartPop:this.data.cartPop,newSkuInfo:this.data.item,maxCartNum:u};this.data.hasSales&&(m.list=n.item.list),this.triggerEvent("update",m)}},catchCallback:function(t,a){var e="操作失败";"add"!=t&&"modifyAdd"!=t||(e="加入购物车失败"),a&&a.message&&(e=a.message),this.toast.show({icon:this.toast.ICON.ERROR,content:e,duration:3e3})},clearCart:function(t){var a=this;wx.showModal({title:"加入购物车失败",content:"购物车已经装满了，清理购物车后才能继续加车",cancelText:"我知道了",confirmText:"快速清理",success:function(t){if(t.confirm){console.log("点击确定");var s=a.mergeParams().params;e.default.clearCart(s).then(function(t){t.body.errorCode?(console.error(t),a.toast.show({icon:a.toast.ICON.ERROR,content:"清理购物车失败"})):a.triggerEvent("update",{type:"clearCart"})}).catch(function(t){console.error(t),a.toast.show({icon:a.toast.ICON.ERROR,content:"清理购物车失败"})})}else t.cancel&&console.log("点击取消")}})},onInput:function(t){var a=parseInt(t.detail.value+"");isNaN(a)&&(a=""),this.setData({inputValue:a,inputFlag:!0})}}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/cartNum/cartNum.js'});require("pages/mendian_taro/components/cartNum/cartNum.js");$gwx23_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_9 || [];
function gz$gwx23_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cartHide'])
Z([3,'cartPop'])
Z([3,'cartPop-content'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'cartFail']]],[[2,'!'],[[7],[3,'cartNone']]]])
Z([3,'cartPop-detail'])
Z([[2,'=='],[[6],[[7],[3,'cartData']],[3,'showCoupon']],[1,1]])
Z([[6],[[7],[3,'cartData']],[3,'deliveryInfo']])
Z([[7],[3,'isLoading']])
Z([[7],[3,'showList']])
Z([3,'cartIndex'])
Z([3,'cartInformation'])
Z([[6],[[7],[3,'cartData']],[3,'cartGroup']])
Z(z[9])
Z([[2,'=='],[[6],[[7],[3,'cartInformation']],[3,'groupType']],[1,10]])
Z([3,'productIndex'])
Z([3,'productItem'])
Z([[6],[[7],[3,'cartInformation']],[3,'skuInfos']])
Z(z[14])
Z([[2,'!='],[[6],[[7],[3,'cartInformation']],[3,'groupType']],[1,99]])
Z([3,'goDetail'])
Z([3,'cartPop-item align-start'])
Z([[7],[3,'productItem']])
Z([[6],[[7],[3,'productItem']],[3,'skuId']])
Z([3,'deleteSku'])
Z([3,'showKeyboard'])
Z([3,'updateNum'])
Z([[2,'=='],[[7],[3,'productIndex']],[[2,'-'],[[6],[[6],[[7],[3,'cartInformation']],[3,'skuInfos']],[3,'length']],[1,1]]])
Z([[4],[[5],[[7],[3,'productItem']]]])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'productItem']],[3,'skuId']],[[7],[3,'goodId']]],[[7],[3,'promotionPop']],[1,'']])
Z([3,'cartPop-pop'])
Z([[2,'+'],[1,'id'],[[6],[[7],[3,'productItem']],[3,'skuId']]])
Z([[6],[[7],[3,'productItem']],[3,'promotionLimitNum']])
Z([[6],[[7],[3,'productItem']],[3,'promotionLimitType']])
Z([[6],[[7],[3,'productItem']],[3,'stockNum']])
Z([[2,'=='],[[6],[[7],[3,'cartInformation']],[3,'groupType']],[1,99]])
Z([3,'lowerIndex'])
Z([3,'lowerItem'])
Z(z[16])
Z(z[35])
Z(z[19])
Z([3,'cartPop-good'])
Z([[7],[3,'lowerItem']])
Z([[6],[[7],[3,'lowerItem']],[3,'skuId']])
Z(z[23])
Z([[2,'=='],[[7],[3,'lowerIndex']],[[2,'-'],[[6],[[6],[[7],[3,'cartInformation']],[3,'skuInfos']],[3,'length']],[1,1]]])
Z([[4],[[5],[[7],[3,'lowerItem']]]])
Z([[7],[3,'cartNone']])
Z([3,'noResult'])
Z([[7],[3,'cartFail']])
Z([3,'refreshCart'])
Z([3,'classless'])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_9=true;
var x=['./pages/mendian_taro/components/cartPop/cartPop.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_9_1()
var cGC=_mz(z,'popup',['catch:hideBottomPopup',0,'id',1],[],e,s,gg)
var oHC=_n('view')
_rz(z,oHC,'class',2,e,s,gg)
var lIC=_v()
_(oHC,lIC)
if(_oz(z,3,e,s,gg)){lIC.wxVkey=1
var eLC=_n('view')
_rz(z,eLC,'class',4,e,s,gg)
var bMC=_v()
_(eLC,bMC)
if(_oz(z,5,e,s,gg)){bMC.wxVkey=1
}
var oNC=_v()
_(eLC,oNC)
if(_oz(z,6,e,s,gg)){oNC.wxVkey=1
}
var xOC=_v()
_(eLC,xOC)
if(_oz(z,7,e,s,gg)){xOC.wxVkey=1
var fQC=_n('loading')
_(xOC,fQC)
}
var oPC=_v()
_(eLC,oPC)
if(_oz(z,8,e,s,gg)){oPC.wxVkey=1
var cRC=_v()
_(oPC,cRC)
var hSC=function(cUC,oTC,oVC,gg){
var aXC=_v()
_(oVC,aXC)
if(_oz(z,13,cUC,oTC,gg)){aXC.wxVkey=1
}
var eZC=_v()
_(oVC,eZC)
var b1C=function(x3C,o2C,o4C,gg){
var c6C=_v()
_(o4C,c6C)
if(_oz(z,18,x3C,o2C,gg)){c6C.wxVkey=1
var h7C=_mz(z,'view',['catchtap',19,'class',1,'data-product',2,'data-skuId',3],[],x3C,o2C,gg)
var c9C=_mz(z,'cartItem',['bind:deleteSku',23,'bind:showKeyboard',1,'bind:updateNum',2,'lastProduct',3,'parentArr',4],[],x3C,o2C,gg)
_(h7C,c9C)
var o8C=_v()
_(h7C,o8C)
if(_oz(z,28,x3C,o2C,gg)){o8C.wxVkey=1
var o0C=_mz(z,'productCountTips',['class',29,'id',1,'promotionLimitNum',2,'promotionLimitType',3,'stockLimit',4],[],x3C,o2C,gg)
_(o8C,o0C)
}
o8C.wxXCkey=1
o8C.wxXCkey=3
_(c6C,h7C)
}
c6C.wxXCkey=1
c6C.wxXCkey=3
return o4C
}
eZC.wxXCkey=4
_2z(z,16,b1C,cUC,oTC,gg,eZC,'productItem','productIndex','productIndex')
var tYC=_v()
_(oVC,tYC)
if(_oz(z,34,cUC,oTC,gg)){tYC.wxVkey=1
var lAD=_v()
_(tYC,lAD)
var aBD=function(eDD,tCD,bED,gg){
var xGD=_mz(z,'view',['catchtap',39,'class',1,'data-product',2,'data-skuId',3],[],eDD,tCD,gg)
var oHD=_mz(z,'cartItem',['bind:deleteSku',43,'lastProduct',1,'parentArr',2],[],eDD,tCD,gg)
_(xGD,oHD)
_(bED,xGD)
return bED
}
lAD.wxXCkey=4
_2z(z,37,aBD,cUC,oTC,gg,lAD,'lowerItem','lowerIndex','lowerIndex')
}
aXC.wxXCkey=1
tYC.wxXCkey=1
tYC.wxXCkey=3
return oVC
}
cRC.wxXCkey=4
_2z(z,11,hSC,e,s,gg,cRC,'cartInformation','cartIndex','cartIndex')
}
bMC.wxXCkey=1
oNC.wxXCkey=1
xOC.wxXCkey=1
xOC.wxXCkey=3
oPC.wxXCkey=1
oPC.wxXCkey=3
_(lIC,eLC)
}
var aJC=_v()
_(oHC,aJC)
if(_oz(z,46,e,s,gg)){aJC.wxVkey=1
var fID=_n('storeTip')
_rz(z,fID,'showInformation',47,e,s,gg)
_(aJC,fID)
}
var tKC=_v()
_(oHC,tKC)
if(_oz(z,48,e,s,gg)){tKC.wxVkey=1
var cJD=_mz(z,'storeTip',['bind:event',49,'showInformation',1],[],e,s,gg)
_(tKC,cJD)
}
lIC.wxXCkey=1
lIC.wxXCkey=3
aJC.wxXCkey=1
aJC.wxXCkey=3
tKC.wxXCkey=1
tKC.wxXCkey=3
_(cGC,oHC)
_(r,cGC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/cartPop/cartPop.wxml'] = [$gwx23_XC_9, './pages/mendian_taro/components/cartPop/cartPop.wxml'];else __wxAppCode__['pages/mendian_taro/components/cartPop/cartPop.wxml'] = $gwx23_XC_9( './pages/mendian_taro/components/cartPop/cartPop.wxml' );
	;__wxRoute = "pages/mendian_taro/components/cartPop/cartPop";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/cartPop/cartPop.js";define("pages/mendian_taro/components/cartPop/cartPop.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../bases/component"),e=require("../../store/index"),a=require("../../utils/util"),o=require("../../model/basedata"),r=require("../../pages/index/ptag"),i=function(t){return t&&t.__esModule?t:{default:t}}(require("../../../../common/wxcontext.js")),n=[],s=[],c=[];new t.JDComponent((0,e.bindComponentStore)(e.cartLayer)({properties:{cartData:Object,statusHeight:Object},data:{promotionPop:!1,goodId:"",cartFail:!1,isLoading:!0,showList:!1,winHeight:0,cartNone:!1},serverData:["layerShow"],actions:["getProductSelect","getClearCart","getCartInfo"],methods:{cartHide:function(){var t=this;1!=(arguments.length>0&&void 0!==arguments[0]?arguments[0]:"")&&(n=[],s=[],c=[]),this.selectComponent("#cartPop")&&this.selectComponent("#cartPop").hideAnimation(),this.$setTimeout(function(){t.triggerEvent("cartLayerStatus")},200)},showCoupon:function(){this.triggerEvent("showCouponCart")},goCart:(0,a.throttle)(function(){},300),goCollect:function(t){var e=t.currentTarget.dataset.promotion,a=e.promotionId,o=e.promotionType;this.$goto("/pages/mendian_taro/pages/mergeOrder/mergeOrder?promotionId="+a+"&promotionType="+o,"navigateTo")},commonParam:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=(0,o.getGlobalData)(),a=e.appId,r=e.storeId,i=e.cartUUId,n={appId:a,storeId:r,orderLng:e.orderLng,orderLat:e.orderLat,locationId:e.locationId,uuid:i,detailFlag:1};return Object.assign(n,t)},mergeOrderClear:function(){"凑单页"==(0,a.currentPageId)().pageClassName&&(0,o.setGlobalData)({updateCartNum:!0})},clearCart:function(){var t=this;this.getClearCart(this,this.commonParam()).then(function(e){(0,o.setGlobalData)({clearSuccess:!0}),t.triggerEvent("update",{cartInfo:e.body}),t.cartHide(1),t.mergeOrderClear()})},emptyList:function(){var t=this;wx.showModal({title:"提示",content:"清空购物车中所有商品？",confirmText:"清空",success:function(e){e.confirm?(t.clearCart(),console.log("点击确定"),i.default.JD.events.trigger("cartrefresh")):e.cancel&&console.log("点击取消")}})},goDetail:(0,a.throttle)(function(t){var e=t.currentTarget.dataset,r=e.skuId,i=e.product,n=i.skuName,s=i.imageUrl,c=i.jdPrice;(0,o.getGlobalData)().jumpToNewProductDetailPageSwitch?(0,a.gotoNewProductDetailPage)(r||i.skuId,(0,o.getGlobalData)().storeId,(0,o.getGlobalData)().venderId):(0,a.gotoMendianItem)(r||i.skuId,{name:n,imgUrl:s,jdPrice:c})},300),getCartData:function(){var t=this,e={detailFlag:1};this.getCartInfo(this,e).then(function(e){(0,o.setGlobalData)({clearSuccess:!1}),e.body.cartGroup.length>0?t.triggerEvent("update",{cartInfo:e.body}):t.setData({cartNone:!0}),t.setData({cartFail:!1}),t.$setTimeout(function(){t.setData({isLoading:!1,showList:!0})},3)}).catch(function(e){console.error(e),t.setData({isLoading:!1,cartFail:!0})})},productSelect:function(t){var e=this;this.getProductSelect(this,this.commonParam({skuOperList:t})).then(function(t){e.triggerEvent("update",{cartInfo:t.body})}),(0,r.addClickPtag)(r.CLICK_PTAG.cartGoodsSelect)},checkItem:(0,a.throttle)(function(t){var e=t.currentTarget.dataset.product,a=e.skuId,o=e.checkType,r=e.skuUuid,n=e.stockStatus,s=e.skuStatus;if(1==n&&1==s){var c=[{skuId:a,checkType:1==o?0:1,skuUuid:r}];this.productSelect(c)}i.default.JD.events.trigger("cartrefresh")},300),checkAllData:function(t){var e=[];return this.data.cartData.cartGroup.map(function(a){99!=a.groupType&&a.skuInfos.map(function(a){if(1==a.stockStatus){var o={skuId:a.skuId,skuUuid:a.skuUuid,checkType:1==t?0:1};e.push(o)}})}),e},checkAll:(0,a.throttle)(function(t){var e=t.currentTarget.dataset.check;this.productSelect(this.checkAllData(e)),i.default.JD.events.trigger("cartrefresh")},300),hidepromotionPop:function(){this.data.promotionPop&&this.setData({promotionPop:!1})},lastGood:function(t){0==t.detail.cartInfo.cartGroup.length&&this.cartHide(1)},deleteSku:function(t){this.triggerEvent("update",t.detail),this.lastGood(t),console.log("删除",t.detail.item.skuId)},bubbleShow:function(t){var e=t.detail,a=e.targetSku,o=e.skuNum,r=e.maxCartNum;this.setData({targetSku:a}),this.selectComponent("#id"+a).updateStatus(o,r)},lastProduct:function(t){var e=t.detail,a=e.type,o=e.cartInfo;"add"!=a&&0==o.cartGroup.length&&this.cartHide(1)},updateNum:function(t){this.setData({promotionPop:!0,goodId:t.detail.targetSku}),this.bubbleShow(t),this.triggerEvent("update",t.detail),this.lastProduct(t)},showKeyboard:function(){this.triggerEvent("showKeyboard")},refreshCart:function(){this.getCartData()},elementMap:function(t,e,a){t[0].map(function(t){var o={top:parseInt(t.top),sku:t.dataset[a]};e.push(o)})},contrastTop:function(t,e,a,o,r){if(0!=t.length&&a){var i=this.data.winHeight;t.find(function(r){r.top<i&&0==e.includes(r.sku)&&(e.push(r.sku),o&&o(r.sku),t.length==e.length&&(a=!1))}),r&&r()}},productTop:function(t){var e=[];this.elementMap(t,e,"sale"),this.promotionArr=e,this.contrastTop(this.promotionArr,n,!0,"")},shortProuctTop:function(t){var e=[];this.elementMap(t,e,"sku"),this.shortArr=e,this.contrastTop(this.shortArr,s,!0,"")},allProuctTop:function(t){var e=[];this.elementMap(t,e,"skuid"),this.allArr=e,this.contrastTop(this.allArr,c,!0,"")}},created:function(){this.getCartData(),(0,a.pageHeight)(this,"winHeight","screenHeight")}}));
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/cartPop/cartPop.js'});require("pages/mendian_taro/components/cartPop/cartPop.js");$gwx23_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_10 || [];
function gz$gwx23_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'layerCloseCart'])
Z([3,'layerScrollEventCart'])
Z([1,true])
Z([3,'couponCartLayer'])
Z([3,'left'])
Z([3,'layer-count'])
Z([[2,'=='],[[7],[3,'couponCartStatus']],[1,true]])
Z([3,'getCouponDataCart'])
Z([3,'jumpMergeOrderCart'])
Z([3,'layerCloseBase'])
Z([[7],[3,'couponJump']])
Z([3,'couponCart'])
Z(z[11])
Z([[7],[3,'cartLayerShow']])
Z([3,'cartLayerStatus'])
Z([3,'showCouponCart'])
Z([3,'showKeyboard'])
Z([3,'onCartUpdate'])
Z([[7],[3,'cartInfo']])
Z([3,'cartPop'])
Z([[7],[3,'accountHeight']])
Z([3,'heightevent'])
Z([3,'initAddress'])
Z([3,'changePlace'])
Z([3,'showCartModal'])
Z(z[18])
Z(z[13])
Z([3,'settlesAccount'])
Z([[7],[3,'keyboardShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_10=true;
var x=['./pages/mendian_taro/components/carts/carts.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_10_1()
var oLD=_n('view')
var lOD=_mz(z,'couponCartLayer',['bind:layerCloseOut',0,'bind:layerScrollEvent',1,'closeStatus',1,'id',2,'layerTitleAlign',3],[],e,s,gg)
var aPD=_n('view')
_rz(z,aPD,'slot',5,e,s,gg)
var tQD=_v()
_(aPD,tQD)
if(_oz(z,6,e,s,gg)){tQD.wxVkey=1
var eRD=_mz(z,'couponCart',['bind:getCouponData',7,'bind:jumpMergeOrder',1,'bind:layerCloseOut',2,'couponJump',3,'couponScene',4,'id',5],[],e,s,gg)
_(tQD,eRD)
}
tQD.wxXCkey=1
tQD.wxXCkey=3
_(lOD,aPD)
_(oLD,lOD)
var cMD=_v()
_(oLD,cMD)
if(_oz(z,13,e,s,gg)){cMD.wxVkey=1
var bSD=_mz(z,'cartPop',['bind:cartLayerStatus',14,'bind:showCouponCart',1,'bind:showKeyboard',2,'bind:update',3,'cartData',4,'id',5,'statusHeight',6],[],e,s,gg)
_(cMD,bSD)
}
var oTD=_mz(z,'settles-account',['bind:heightevent',21,'bind:refreshPageData',1,'bindchangeplace',2,'bindshowCartModal',3,'cartInfo',4,'cartLayerShow',5,'id',6],[],e,s,gg)
_(oLD,oTD)
var oND=_v()
_(oLD,oND)
if(_oz(z,28,e,s,gg)){oND.wxVkey=1
}
cMD.wxXCkey=1
cMD.wxXCkey=3
oND.wxXCkey=1
_(r,oLD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/carts/carts.wxml'] = [$gwx23_XC_10, './pages/mendian_taro/components/carts/carts.wxml'];else __wxAppCode__['pages/mendian_taro/components/carts/carts.wxml'] = $gwx23_XC_10( './pages/mendian_taro/components/carts/carts.wxml' );
	;__wxRoute = "pages/mendian_taro/components/carts/carts";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/carts/carts.js";define("pages/mendian_taro/components/carts/carts.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var o in a)Object.prototype.hasOwnProperty.call(a,o)&&(t[o]=a[o])}return t},e=require("../../model/basedata"),a=require("../../store/index"),o=require("../../utils/util"),r=require("../../../../bases/component"),n=require("../../pages/index/ptag");new r.JDComponent((0,a.bindComponentStore)(a.cartLayer)({actions:["getCartInfo"],properties:{cartInfo:Object},data:{accountHeight:{},cartLayerShow:!1},methods:{showCartModal:(0,o.throttle)(function(){this.data.cartLayerShow?(this.selectComponent("#cartPop").cartHide(),this.triggerEvent("closeCartLayer")):(this.setData({cartLayerShow:!0}),this.triggerEvent("showCartPop"),(0,n.addClickPtag)(n.CLICK_PTAG.cartFoldOrNot))},300),heightevent:function(t){this.setData({accountHeight:t.detail})},changePlace:function(e){this.triggerEvent("changeplace",t({},e.detail))},initAddress:function(){this.triggerEvent("refreshPageData")},cartLayerStatus:function(){this.setData({cartLayerShow:!1}),this.triggerEvent("closeCartLayer"),(0,n.addClickPtag)(n.CLICK_PTAG.cartFoldOrNot)},dotDownEnd:function(){this.selectComponent("#settlesAccount").animate2()},onCartUpdate:function(e){this.triggerEvent("update",t({},e.detail))},showKeyboard:function(){this.setData({keyboardShow:!0})},hideKeyboard:function(){this.setData({keyboardShow:!1})},showCouponCart:function(){var t=this;this.setData({couponCartStatus:!0});this.selectComponent("#couponCartLayer").layerShow(function(){return t.$setTimeout(function(){var e=t.selectComponent("#couponCart");e&&(e.sendExposureCartCan(),e.getCouponHeightCart())},500)}),this.selectComponent("#cartPop")&&this.selectComponent("#cartPop").cartHide()},layerScrollEventCart:function(t){this.selectComponent("#couponCart")&&this.selectComponent("#couponCart").couponCartExpScroll(t)},layerCloseCart:function(){var t=this;this.selectComponent("#couponCart")&&this.selectComponent("#couponCart").sendExposureCartUse(),this.selectComponent("#couponCartLayer").layerCloseOut(),this.setData({couponCartStatus:!1}),setTimeout(function(){t.setData({cartLayerShow:!0})},200)},layerCloseBase:function(){this.selectComponent("#couponCartLayer").layerCloseOut(),this.setData({couponCartStatus:!1})},jumpMergeOrderCart:function(t){var e="/pages/mendian_taro/pages/mergeOrder/mergeOrder?promotionId="+t.detail.currentTarget.dataset.id+"&promotionType=2&cartPop=1",a=getCurrentPages();"pages/mergeOrder/mergeOrder"==a[a.length-1].route?this.$goto(e,"redirectTo"):this.$goto(e,"navigateTo"),this.layerCloseCart(),this.setData({couponJump:!0})},couponCartStatusUpdate:function(){var t=(0,e.getGlobalData)().clearSuccess;this.data.couponJump&&0==t&&(this.showCouponCart(),this.setData({couponCartStatus:!0,couponJump:!1}))},getCouponDataCart:function(){var t=this;this.triggerEvent("refreshPageData"),this.setData({couponCartStatus:!1}),this.$setTimeout(function(){t.setData({couponCartStatus:!0})},500)}}}));
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/carts/carts.js'});require("pages/mendian_taro/components/carts/carts.js");$gwx23_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_11 || [];
function gz$gwx23_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_11=true;
var x=['./pages/mendian_taro/components/common/image/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_11_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/common/image/index.wxml'] = [$gwx23_XC_11, './pages/mendian_taro/components/common/image/index.wxml'];else __wxAppCode__['pages/mendian_taro/components/common/image/index.wxml'] = $gwx23_XC_11( './pages/mendian_taro/components/common/image/index.wxml' );
	;__wxRoute = "pages/mendian_taro/components/common/image/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/common/image/index.js";define("pages/mendian_taro/components/common/image/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../utils/util"),e=require("../../../../../bases/component"),i=(0,t.isJingXi)()?"https://img12.360buyimg.com/img/s519x509_jfs/t1/140934/33/19343/5822/5fe052f3E00082456/a91948728bcf11f0.png":"https://storage.jd.com/static-common/daojia/list-default-img.png";new e.JDComponent({properties:{src:{type:String,observer:function(t){this.setUrl(t)}},mode:{type:String,value:"scaleToFill"},lazy:{type:Boolean,value:!1},defaultImg:{type:String},showDefault:{type:Boolean,value:!0},innerStyle:{type:String},imgwidth:{type:Number},imgheight:{type:Number}},data:{_src:""},attached:function(){var t=this.data.src;this.setUrl(t)},methods:{setUrl:function(e){this.setData({_src:e?(0,t.parseImgUrl)(e):i})},errorHandle:function(t){if(this.data.showDefault){var e=this.data.defaultImg||i;this.setData({_src:e})}this.triggerEvent("afterError",{imageInfo:t})},loadedHandle:function(t){this.triggerEvent("afterLoaded",{imageInfo:t})}}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/common/image/index.js'});require("pages/mendian_taro/components/common/image/index.js");$gwx23_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_12 || [];
function gz$gwx23_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_12=true;
var x=['./pages/mendian_taro/components/common/loading/loading.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_12_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/common/loading/loading.wxml'] = [$gwx23_XC_12, './pages/mendian_taro/components/common/loading/loading.wxml'];else __wxAppCode__['pages/mendian_taro/components/common/loading/loading.wxml'] = $gwx23_XC_12( './pages/mendian_taro/components/common/loading/loading.wxml' );
	;__wxRoute = "pages/mendian_taro/components/common/loading/loading";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/common/loading/loading.js";define("pages/mendian_taro/components/common/loading/loading.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../../bases/component").JDComponent)({onload:function(){},properties:{}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/common/loading/loading.js'});require("pages/mendian_taro/components/common/loading/loading.js");$gwx23_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_13 || [];
function gz$gwx23_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'layerStatus']])
Z([[7],[3,'animationData']])
Z([a,[3,'coupon-layer-box coupon-layer-box-height '],[[2,'?:'],[[7],[3,'layerIndex']],[1,'layerIndexStyle'],[1,'layerIndexStyleDef']]])
Z([3,'coupon-header'])
Z([3,'layer-title'])
Z([[7],[3,'closeStatus']])
Z([3,'layer-header'])
Z([3,'layerScrollEvent'])
Z([[7],[3,'isCouponScroll']])
Z([3,'height:94%;flex:1'])
Z([3,'layer-count'])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_13=true;
var x=['./pages/mendian_taro/components/common/mlayer/mlayer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_13_1()
var cXD=_v()
_(r,cXD)
if(_oz(z,0,e,s,gg)){cXD.wxVkey=1
var hYD=_mz(z,'view',['animation',1,'class',1],[],e,s,gg)
var oZD=_n('view')
_rz(z,oZD,'class',3,e,s,gg)
var o2D=_n('slot')
_rz(z,o2D,'name',4,e,s,gg)
_(oZD,o2D)
var c1D=_v()
_(oZD,c1D)
if(_oz(z,5,e,s,gg)){c1D.wxVkey=1
}
var l3D=_n('slot')
_rz(z,l3D,'name',6,e,s,gg)
_(oZD,l3D)
c1D.wxXCkey=1
_(hYD,oZD)
var a4D=_mz(z,'scroll-view',['bindscroll',7,'scrollY',1,'style',2],[],e,s,gg)
var t5D=_n('slot')
_rz(z,t5D,'name',10,e,s,gg)
_(a4D,t5D)
_(hYD,a4D)
_(cXD,hYD)
}
cXD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/common/mlayer/mlayer.wxml'] = [$gwx23_XC_13, './pages/mendian_taro/components/common/mlayer/mlayer.wxml'];else __wxAppCode__['pages/mendian_taro/components/common/mlayer/mlayer.wxml'] = $gwx23_XC_13( './pages/mendian_taro/components/common/mlayer/mlayer.wxml' );
	;__wxRoute = "pages/mendian_taro/components/common/mlayer/mlayer";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/common/mlayer/mlayer.js";define("pages/mendian_taro/components/common/mlayer/mlayer.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../model/basedata");new(require("../../../../../bases/component").JDComponent)({options:{multipleSlots:!0},properties:{layerIndex:{type:Boolean,value:""},closeStatus:{type:Boolean,value:""},layerTitleAlign:{type:String,value:""}},data:{isIphoneX:!1,layerStatus:!1,isCouponScroll:!1,animationData:""},attached:function(){var e=this;(0,t.getGlobalData)().systemInfo.notch&&e.setData({isIphoneX:!0})},ready:function(){},methods:{layerShow:function(t){var e=wx.createAnimation({duration:400,timingFunction:"linear",delay:0});e.translateY(900).step(),this.setData({animationData:e.export(),layerStatus:!0,isCouponScroll:!0}),e.translateY(0).step(),this.setData({animationData:e.export()}),t&&t()},layerHide:function(){this.triggerEvent("layerCloseOut")},layerCloseOut:function(){this.setData({layerStatus:!1,isCouponScroll:!1})},layerScrollEvent:function(t){var e=t.detail;this.triggerEvent("layerScrollEvent",e)}}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/common/mlayer/mlayer.js'});require("pages/mendian_taro/components/common/mlayer/mlayer.js");$gwx23_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_14 || [];
function gz$gwx23_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_14=true;
var x=['./pages/mendian_taro/components/common/nomore/nomore.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_14_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/common/nomore/nomore.wxml'] = [$gwx23_XC_14, './pages/mendian_taro/components/common/nomore/nomore.wxml'];else __wxAppCode__['pages/mendian_taro/components/common/nomore/nomore.wxml'] = $gwx23_XC_14( './pages/mendian_taro/components/common/nomore/nomore.wxml' );
	;__wxRoute = "pages/mendian_taro/components/common/nomore/nomore";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/common/nomore/nomore.js";define("pages/mendian_taro/components/common/nomore/nomore.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../../bases/component").JDComponent)({properties:{img:{type:String,value:"https://storage.jd.com/static-common/daojia/no_more.png"},txt:{type:String,value:"没有更多啦~"}}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/common/nomore/nomore.js'});require("pages/mendian_taro/components/common/nomore/nomore.js");$gwx23_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_15 || [];
function gz$gwx23_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showBottomPopup']])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_15=true;
var x=['./pages/mendian_taro/components/common/popup/popup.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_15_1()
var o8D=_v()
_(r,o8D)
if(_oz(z,0,e,s,gg)){o8D.wxVkey=1
}
var x9D=_v()
_(r,x9D)
if(_oz(z,1,e,s,gg)){x9D.wxVkey=1
var o0D=_n('slot')
_(x9D,o0D)
}
o8D.wxXCkey=1
x9D.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/common/popup/popup.wxml'] = [$gwx23_XC_15, './pages/mendian_taro/components/common/popup/popup.wxml'];else __wxAppCode__['pages/mendian_taro/components/common/popup/popup.wxml'] = $gwx23_XC_15( './pages/mendian_taro/components/common/popup/popup.wxml' );
	;__wxRoute = "pages/mendian_taro/components/common/popup/popup";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/common/popup/popup.js";define("pages/mendian_taro/components/common/popup/popup.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../../bases/component").JDComponent)({data:{showBottomPopup:!1,animationData:{}},ready:function(){this.showAnimation()},methods:{hideBottomPopup:function(){this.triggerEvent("hideBottomPopup")},showAnimation:function(){var t=wx.createAnimation({duration:400,timingFunction:"ease"});t.translateY(900).step(),this.setData({animationData:t.export(),showBottomPopup:!0}),t.translateY(0).step(),this.setData({animationData:t.export()})},hideAnimation:function(){var t=this,a=wx.createAnimation({duration:400,timingFunction:"ease"});a.translateY(600).step(),this.setData({animationData:a.export()}),this.$setTimeout(function(){a.translateY(0).step(),t.setData({animationData:a.export(),showBottomPopup:!1})},200)}}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/common/popup/popup.js'});require("pages/mendian_taro/components/common/popup/popup.js");$gwx23_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_16 || [];
function gz$gwx23_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showBottomPopup']])
Z([[7],[3,'animationData']])
Z([3,'wrapper out-class'])
Z([[7],[3,'closable']])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_16=true;
var x=['./pages/mendian_taro/components/common/popupPro/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_16_1()
var cBE=_v()
_(r,cBE)
if(_oz(z,0,e,s,gg)){cBE.wxVkey=1
var oDE=_mz(z,'view',['animation',1,'class',1],[],e,s,gg)
var cEE=_v()
_(oDE,cEE)
if(_oz(z,3,e,s,gg)){cEE.wxVkey=1
}
var oFE=_n('slot')
_(oDE,oFE)
cEE.wxXCkey=1
_(cBE,oDE)
}
var hCE=_v()
_(r,hCE)
if(_oz(z,4,e,s,gg)){hCE.wxVkey=1
}
cBE.wxXCkey=1
hCE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/common/popupPro/index.wxml'] = [$gwx23_XC_16, './pages/mendian_taro/components/common/popupPro/index.wxml'];else __wxAppCode__['pages/mendian_taro/components/common/popupPro/index.wxml'] = $gwx23_XC_16( './pages/mendian_taro/components/common/popupPro/index.wxml' );
	;__wxRoute = "pages/mendian_taro/components/common/popupPro/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/common/popupPro/index.js";define("pages/mendian_taro/components/common/popupPro/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../../bases/component").JDComponent)({properties:{visible:{type:Boolean,value:!1,observer:function(t){!0===t?this.show():this.close()}},zIndex:{type:Number,value:10},title:{type:String},titlePosition:{type:String,value:"left"},closable:{type:Boolean,value:!0},maskClosable:{type:Boolean,value:!0}},data:{showBottomPopup:!1,animationData:{}},externalClasses:["out-class"],attached:function(){this.animation=wx.createAnimation({duration:400,timingFunction:"ease"})},methods:{show:function(){this.showAnimation(),this.data.visible=!0,this.triggerEvent("afterShow")},close:function(){this.hideAnimation(),this.data.visible=!1,this.triggerEvent("afterClose")},showAnimation:function(){var t=this,a=this.animation;a.translateY("100%").step(),this.setData({animationData:a.export(),showBottomPopup:!0}),this.$setTimeout(function(){a.translateY(0).step(),t.setData({animationData:a.export(),showBottomPopup:!0})},0)},hideAnimation:function(){var t=this,a=this.animation;a.translateY("100%").step(),this.setData({animationData:a.export()}),this.$setTimeout(function(){a.translateY(0).step(),t.setData({animationData:a.export(),showBottomPopup:!1})},200)}}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/common/popupPro/index.js'});require("pages/mendian_taro/components/common/popupPro/index.js");$gwx23_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_17 || [];
function gz$gwx23_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tab-box'])
Z([[7],[3,'showCouponBtn']])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_17=true;
var x=['./pages/mendian_taro/components/common/tab/tab.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_17_1()
var aHE=_n('view')
_rz(z,aHE,'class',0,e,s,gg)
var eJE=_n('slot')
_(aHE,eJE)
var tIE=_v()
_(aHE,tIE)
if(_oz(z,1,e,s,gg)){tIE.wxVkey=1
}
tIE.wxXCkey=1
_(r,aHE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/common/tab/tab.wxml'] = [$gwx23_XC_17, './pages/mendian_taro/components/common/tab/tab.wxml'];else __wxAppCode__['pages/mendian_taro/components/common/tab/tab.wxml'] = $gwx23_XC_17( './pages/mendian_taro/components/common/tab/tab.wxml' );
	;__wxRoute = "pages/mendian_taro/components/common/tab/tab";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/common/tab/tab.js";define("pages/mendian_taro/components/common/tab/tab.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../../bases/component").JDComponent)({properties:{tabName:{type:Array,value:[{name:"全部商品"},{name:"商家"}]},currentTab:{type:Number,value:0},showCouponBtn:{type:Boolean,value:!1}},data:{},methods:{tabChange:function(e){this.triggerEvent("tabChange",e)},showCouponPop:function(e){this.triggerEvent("showCouponPop",e)}}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/common/tab/tab.js'});require("pages/mendian_taro/components/common/tab/tab.js");$gwx23_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_18 || [];
function gz$gwx23_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon-box tag_page'])
Z([[2,'||'],[[2,'&&'],[[2,'||'],[[2,'=='],[[7],[3,'couponScene']],[1,'couponBase']],[[2,'=='],[[7],[3,'couponScene']],[1,'couponItem']]],[[2,'!=='],[[6],[[7],[3,'couponDataDraw']],[3,'length']],[1,0]]],[[2,'&&'],[[2,'||'],[[2,'=='],[[7],[3,'couponScene']],[1,'couponBase']],[[2,'=='],[[7],[3,'couponScene']],[1,'couponItem']]],[[2,'!=='],[[6],[[7],[3,'couponDataUse']],[3,'length']],[1,0]]]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'couponScene']],[1,'couponCart']],[[6],[[7],[3,'couponDataDraw']],[3,'length']]])
Z([3,'coupon-index'])
Z([3,'coupon-height-can-cart'])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'couponScene']],[1,'couponCart']],[[2,'=='],[[7],[3,'couponCartNet']],[1,true]]],[[2,'=='],[[6],[[7],[3,'couponDataDraw']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'couponScene']],[1,'couponCart']],[[2,'=='],[[7],[3,'couponCartNet']],[1,false]]])
Z([3,'refreshCouponCart'])
Z([3,'classless'])
Z([3,'i'])
Z([[7],[3,'couponDataDraw']])
Z([3,'index'])
Z([[2,'&&'],[[2,'<'],[[7],[3,'i']],[[6],[[7],[3,'couponDataDraw']],[3,'length']]],[[2,'<'],[[7],[3,'i']],[[7],[3,'foldCouponNum']]]])
Z([3,'coupon-list-box'])
Z(z[9])
Z([a,[3,'coupon-list '],[[12],[[6],[[7],[3,'coupon']],[3,'classMap']],[[5],[[6],[[7],[3,'item']],[3,'couponType']]]]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'initStatus']],[1,true]])
Z([3,'coupon-left'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'couponType']],[1,1]])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'userLabel']],[[2,'=='],[[6],[[7],[3,'item']],[3,'userLabel']],[1,'404']],[1,false]])
Z([3,'coupon-right'])
Z([3,'coupon-type'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'couponType']],[1,0]])
Z(z[18])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'couponType']],[1,2]])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'couponStyle']],[1,'3']],[[2,'=='],[[6],[[7],[3,'item']],[3,'overlap']],[1,'2']]])
Z([3,'couponEventShow'])
Z([3,'coupon-desc-row'])
Z([3,'can'])
Z([[7],[3,'i']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'couponStyle']],[1,3]])
Z([3,'desc-icon'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'desLayer']],[1,false]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'desLayer']],[1,true]])
Z([[2,'||'],[[2,'=='],[[7],[3,'couponScene']],[1,'couponBase']],[[2,'=='],[[7],[3,'couponScene']],[1,'couponItem']]])
Z([[2,'&&'],[[2,'&&'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'couponKind']],[1,3]],[[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,2]]],[[2,'=='],[[6],[[7],[3,'item']],[3,'demotion']],[1,false]]],[[2,'=='],[[6],[[7],[3,'item']],[3,'initStatus']],[1,true]]])
Z([[2,'&&'],[[2,'||'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'couponKind']],[1,3]],[[2,'=='],[[6],[[7],[3,'item']],[3,'demotion']],[1,true]]],[[2,'=='],[[6],[[7],[3,'item']],[3,'initStatus']],[1,true]]])
Z([[2,'=='],[[7],[3,'couponScene']],[1,'couponCart']])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'demotion']],[1,false]],[[2,'=='],[[6],[[7],[3,'item']],[3,'initStatus']],[1,true]]])
Z([3,'coupon-btn-com coupon-btn-line'])
Z([[7],[3,'item']])
Z([[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'subtotal']],[3,'isStandards']],[1,false]])
Z([[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'subtotal']],[3,'isStandards']],[1,true]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'initStatus']],[1,false]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'desLayer']],[1,true]],[[2,'!='],[[6],[[7],[3,'item']],[3,'discountDescription']],[1,undefined]]])
Z(z[37])
Z([3,'skuSelectChange'])
Z(z[29])
Z([[6],[[7],[3,'item']],[3,'skuInfos']])
Z([3,'coupon-cot'])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'couponType']],[1,0]],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'subtotal']],[3,'isStandards']],[1,false]]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'couponType']],[1,1]],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'subtotal']],[3,'isStandards']],[1,false]]])
Z(z[42])
Z([[2,'&&'],[[6],[[7],[3,'couponDataUse']],[3,'length']],[[2,'=='],[[7],[3,'couponScene']],[1,'couponCart']]])
Z(z[9])
Z([[7],[3,'couponDataUse']])
Z(z[11])
Z([[2,'?:'],[[7],[3,'couponNumStatus']],[[2,'<'],[[7],[3,'i']],[[2,'?:'],[[2,'<='],[[2,'-'],[[7],[3,'foldCouponNum']],[[6],[[7],[3,'couponDataDraw']],[3,'length']]],[1,0]],[1,0],[[2,'-'],[[7],[3,'foldCouponNum']],[[6],[[7],[3,'couponDataDraw']],[3,'length']]]]],[[2,'<'],[[7],[3,'i']],[[2,'+'],[[6],[[7],[3,'couponDataDraw']],[3,'length']],[[6],[[7],[3,'couponDataUse']],[3,'length']]]]])
Z(z[13])
Z(z[11])
Z([3,'coupon-height-use-cart'])
Z([a,z[15][1],[[12],[[6],[[7],[3,'coupon']],[3,'classMap']],[[5],[[6],[[7],[3,'item']],[3,'type']]]]])
Z([3,'coupon-jiaobiao'])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'effectiveStartDate']],[[6],[[7],[3,'item']],[3,'currentTime']]])
Z([[2,'<='],[[6],[[7],[3,'item']],[3,'effectiveStartDate']],[[6],[[7],[3,'item']],[3,'currentTime']]])
Z(z[17])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,1]])
Z(z[19])
Z(z[20])
Z(z[21])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,0]])
Z(z[66])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,2]])
Z(z[25])
Z(z[26])
Z(z[27])
Z([3,'use'])
Z(z[29])
Z(z[30])
Z(z[31])
Z(z[32])
Z(z[33])
Z(z[34])
Z(z[37])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'demotion']],[1,false]])
Z(z[39])
Z(z[40])
Z(z[41])
Z(z[42])
Z(z[44])
Z(z[37])
Z(z[46])
Z([3,'none'])
Z(z[48])
Z(z[49])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,0]],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'subtotal']],[3,'isStandards']],[1,false]]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,1]],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'subtotal']],[3,'isStandards']],[1,false]]])
Z(z[42])
Z([[2,'&&'],[[2,'&&'],[[2,'>'],[[2,'+'],[[6],[[7],[3,'couponDataDraw']],[3,'length']],[[6],[[7],[3,'couponDataUse']],[3,'length']]],[[7],[3,'foldCouponNum']]],[[2,'=='],[[7],[3,'couponNumStatus']],[1,true]]],[[2,'||'],[[2,'=='],[[7],[3,'couponScene']],[1,'couponBase']],[[2,'=='],[[7],[3,'couponScene']],[1,'couponItem']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_18=true;
var x=['./pages/mendian_taro/components/coupon/coupon.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_18_1()
var oLE=_n('view')
_rz(z,oLE,'class',0,e,s,gg)
var xME=_v()
_(oLE,xME)
if(_oz(z,1,e,s,gg)){xME.wxVkey=1
}
var oNE=_v()
_(oLE,oNE)
if(_oz(z,2,e,s,gg)){oNE.wxVkey=1
}
var hQE=_mz(z,'view',['class',3,'id',1],[],e,s,gg)
var oRE=_v()
_(hQE,oRE)
if(_oz(z,5,e,s,gg)){oRE.wxVkey=1
}
var cSE=_v()
_(hQE,cSE)
if(_oz(z,6,e,s,gg)){cSE.wxVkey=1
var oTE=_mz(z,'storeTip-comp',['bindevent',7,'showInformation',1],[],e,s,gg)
_(cSE,oTE)
}
var lUE=_v()
_(hQE,lUE)
var aVE=function(eXE,tWE,bYE,gg){
var x1E=_v()
_(bYE,x1E)
if(_oz(z,12,eXE,tWE,gg)){x1E.wxVkey=1
var o2E=_mz(z,'view',['class',13,'data-index',1],[],eXE,tWE,gg)
var h5E=_n('view')
_rz(z,h5E,'class',15,eXE,tWE,gg)
var o6E=_v()
_(h5E,o6E)
if(_oz(z,16,eXE,tWE,gg)){o6E.wxVkey=1
}
var a0E=_n('view')
_rz(z,a0E,'class',17,eXE,tWE,gg)
var tAF=_v()
_(a0E,tAF)
if(_oz(z,18,eXE,tWE,gg)){tAF.wxVkey=1
}
var eBF=_v()
_(a0E,eBF)
if(_oz(z,19,eXE,tWE,gg)){eBF.wxVkey=1
}
tAF.wxXCkey=1
eBF.wxXCkey=1
_(h5E,a0E)
var bCF=_n('view')
_rz(z,bCF,'class',20,eXE,tWE,gg)
var xEF=_n('text')
_rz(z,xEF,'class',21,eXE,tWE,gg)
var oFF=_v()
_(xEF,oFF)
if(_oz(z,22,eXE,tWE,gg)){oFF.wxVkey=1
}
var fGF=_v()
_(xEF,fGF)
if(_oz(z,23,eXE,tWE,gg)){fGF.wxVkey=1
}
var cHF=_v()
_(xEF,cHF)
if(_oz(z,24,eXE,tWE,gg)){cHF.wxVkey=1
}
oFF.wxXCkey=1
fGF.wxXCkey=1
cHF.wxXCkey=1
_(bCF,xEF)
var oDF=_v()
_(bCF,oDF)
if(_oz(z,25,eXE,tWE,gg)){oDF.wxVkey=1
var hIF=_mz(z,'view',['catchtap',26,'class',1,'data-cstyle',2,'data-index',3],[],eXE,tWE,gg)
var oJF=_v()
_(hIF,oJF)
if(_oz(z,30,eXE,tWE,gg)){oJF.wxVkey=1
var cKF=_n('view')
_rz(z,cKF,'class',31,eXE,tWE,gg)
var oLF=_v()
_(cKF,oLF)
if(_oz(z,32,eXE,tWE,gg)){oLF.wxVkey=1
}
var lMF=_v()
_(cKF,lMF)
if(_oz(z,33,eXE,tWE,gg)){lMF.wxVkey=1
}
oLF.wxXCkey=1
lMF.wxXCkey=1
_(oJF,cKF)
}
oJF.wxXCkey=1
_(oDF,hIF)
}
oDF.wxXCkey=1
_(h5E,bCF)
var c7E=_v()
_(h5E,c7E)
if(_oz(z,34,eXE,tWE,gg)){c7E.wxVkey=1
var aNF=_v()
_(c7E,aNF)
if(_oz(z,35,eXE,tWE,gg)){aNF.wxVkey=1
}
var tOF=_v()
_(c7E,tOF)
if(_oz(z,36,eXE,tWE,gg)){tOF.wxVkey=1
}
aNF.wxXCkey=1
tOF.wxXCkey=1
}
var o8E=_v()
_(h5E,o8E)
if(_oz(z,37,eXE,tWE,gg)){o8E.wxVkey=1
var ePF=_v()
_(o8E,ePF)
if(_oz(z,38,eXE,tWE,gg)){ePF.wxVkey=1
var bQF=_mz(z,'view',['class',39,'data-item',1],[],eXE,tWE,gg)
var oRF=_v()
_(bQF,oRF)
if(_oz(z,41,eXE,tWE,gg)){oRF.wxVkey=1
}
var xSF=_v()
_(bQF,xSF)
if(_oz(z,42,eXE,tWE,gg)){xSF.wxVkey=1
}
oRF.wxXCkey=1
xSF.wxXCkey=1
_(ePF,bQF)
}
ePF.wxXCkey=1
}
var l9E=_v()
_(h5E,l9E)
if(_oz(z,43,eXE,tWE,gg)){l9E.wxVkey=1
}
o6E.wxXCkey=1
c7E.wxXCkey=1
o8E.wxXCkey=1
l9E.wxXCkey=1
_(o2E,h5E)
var f3E=_v()
_(o2E,f3E)
if(_oz(z,44,eXE,tWE,gg)){f3E.wxVkey=1
}
var c4E=_v()
_(o2E,c4E)
if(_oz(z,45,eXE,tWE,gg)){c4E.wxVkey=1
var oTF=_mz(z,'couponMdList',['bind:skuSelectChange',46,'data-couponindex',1,'skuInfosData',2],[],eXE,tWE,gg)
var fUF=_n('view')
_rz(z,fUF,'class',49,eXE,tWE,gg)
var cVF=_v()
_(fUF,cVF)
if(_oz(z,50,eXE,tWE,gg)){cVF.wxVkey=1
}
var hWF=_v()
_(fUF,hWF)
if(_oz(z,51,eXE,tWE,gg)){hWF.wxVkey=1
}
var oXF=_v()
_(fUF,oXF)
if(_oz(z,52,eXE,tWE,gg)){oXF.wxVkey=1
}
cVF.wxXCkey=1
hWF.wxXCkey=1
oXF.wxXCkey=1
_(oTF,fUF)
_(c4E,oTF)
}
f3E.wxXCkey=1
c4E.wxXCkey=1
c4E.wxXCkey=3
_(x1E,o2E)
}
x1E.wxXCkey=1
x1E.wxXCkey=3
return bYE
}
lUE.wxXCkey=4
_2z(z,10,aVE,e,s,gg,lUE,'item','i','index')
oRE.wxXCkey=1
cSE.wxXCkey=1
cSE.wxXCkey=3
_(oLE,hQE)
var fOE=_v()
_(oLE,fOE)
if(_oz(z,53,e,s,gg)){fOE.wxVkey=1
}
var cYF=_v()
_(oLE,cYF)
var oZF=function(a2F,l1F,t3F,gg){
var b5F=_v()
_(t3F,b5F)
if(_oz(z,57,a2F,l1F,gg)){b5F.wxVkey=1
var o6F=_mz(z,'view',['class',58,'data-index',1,'id',2],[],a2F,l1F,gg)
var f9F=_n('view')
_rz(z,f9F,'class',61,a2F,l1F,gg)
var oBG=_n('view')
_rz(z,oBG,'class',62,a2F,l1F,gg)
var cCG=_v()
_(oBG,cCG)
if(_oz(z,63,a2F,l1F,gg)){cCG.wxVkey=1
}
var oDG=_v()
_(oBG,oDG)
if(_oz(z,64,a2F,l1F,gg)){oDG.wxVkey=1
}
cCG.wxXCkey=1
oDG.wxXCkey=1
_(f9F,oBG)
var lEG=_n('view')
_rz(z,lEG,'class',65,a2F,l1F,gg)
var aFG=_v()
_(lEG,aFG)
if(_oz(z,66,a2F,l1F,gg)){aFG.wxVkey=1
}
var tGG=_v()
_(lEG,tGG)
if(_oz(z,67,a2F,l1F,gg)){tGG.wxVkey=1
}
aFG.wxXCkey=1
tGG.wxXCkey=1
_(f9F,lEG)
var eHG=_n('view')
_rz(z,eHG,'class',68,a2F,l1F,gg)
var oJG=_n('text')
_rz(z,oJG,'class',69,a2F,l1F,gg)
var xKG=_v()
_(oJG,xKG)
if(_oz(z,70,a2F,l1F,gg)){xKG.wxVkey=1
}
var oLG=_v()
_(oJG,oLG)
if(_oz(z,71,a2F,l1F,gg)){oLG.wxVkey=1
}
var fMG=_v()
_(oJG,fMG)
if(_oz(z,72,a2F,l1F,gg)){fMG.wxVkey=1
}
xKG.wxXCkey=1
oLG.wxXCkey=1
fMG.wxXCkey=1
_(eHG,oJG)
var bIG=_v()
_(eHG,bIG)
if(_oz(z,73,a2F,l1F,gg)){bIG.wxVkey=1
var cNG=_mz(z,'view',['catchtap',74,'class',1,'data-cstyle',2,'data-index',3],[],a2F,l1F,gg)
var hOG=_v()
_(cNG,hOG)
if(_oz(z,78,a2F,l1F,gg)){hOG.wxVkey=1
var oPG=_n('view')
_rz(z,oPG,'class',79,a2F,l1F,gg)
var cQG=_v()
_(oPG,cQG)
if(_oz(z,80,a2F,l1F,gg)){cQG.wxVkey=1
}
var oRG=_v()
_(oPG,oRG)
if(_oz(z,81,a2F,l1F,gg)){oRG.wxVkey=1
}
cQG.wxXCkey=1
oRG.wxXCkey=1
_(hOG,oPG)
}
hOG.wxXCkey=1
_(bIG,cNG)
}
bIG.wxXCkey=1
_(f9F,eHG)
var c0F=_v()
_(f9F,c0F)
if(_oz(z,82,a2F,l1F,gg)){c0F.wxVkey=1
}
var hAG=_v()
_(f9F,hAG)
if(_oz(z,83,a2F,l1F,gg)){hAG.wxVkey=1
var lSG=_v()
_(hAG,lSG)
if(_oz(z,84,a2F,l1F,gg)){lSG.wxVkey=1
var aTG=_mz(z,'view',['class',85,'data-item',1],[],a2F,l1F,gg)
var tUG=_v()
_(aTG,tUG)
if(_oz(z,87,a2F,l1F,gg)){tUG.wxVkey=1
}
var eVG=_v()
_(aTG,eVG)
if(_oz(z,88,a2F,l1F,gg)){eVG.wxVkey=1
}
tUG.wxXCkey=1
eVG.wxXCkey=1
_(lSG,aTG)
}
else{lSG.wxVkey=2
}
lSG.wxXCkey=1
}
c0F.wxXCkey=1
hAG.wxXCkey=1
_(o6F,f9F)
var x7F=_v()
_(o6F,x7F)
if(_oz(z,89,a2F,l1F,gg)){x7F.wxVkey=1
}
var o8F=_v()
_(o6F,o8F)
if(_oz(z,90,a2F,l1F,gg)){o8F.wxVkey=1
var bWG=_mz(z,'couponMdList',['bind:skuSelectChange',91,'data-couponindex',1,'skuInfosData',2],[],a2F,l1F,gg)
var oXG=_n('view')
_rz(z,oXG,'class',94,a2F,l1F,gg)
var xYG=_v()
_(oXG,xYG)
if(_oz(z,95,a2F,l1F,gg)){xYG.wxVkey=1
}
var oZG=_v()
_(oXG,oZG)
if(_oz(z,96,a2F,l1F,gg)){oZG.wxVkey=1
}
var f1G=_v()
_(oXG,f1G)
if(_oz(z,97,a2F,l1F,gg)){f1G.wxVkey=1
}
xYG.wxXCkey=1
oZG.wxXCkey=1
f1G.wxXCkey=1
_(bWG,oXG)
_(o8F,bWG)
}
x7F.wxXCkey=1
o8F.wxXCkey=1
o8F.wxXCkey=3
_(b5F,o6F)
}
b5F.wxXCkey=1
b5F.wxXCkey=3
return t3F
}
cYF.wxXCkey=4
_2z(z,55,oZF,e,s,gg,cYF,'item','i','index')
var cPE=_v()
_(oLE,cPE)
if(_oz(z,98,e,s,gg)){cPE.wxVkey=1
}
xME.wxXCkey=1
oNE.wxXCkey=1
fOE.wxXCkey=1
cPE.wxXCkey=1
_(r,oLE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/coupon/coupon.wxml'] = [$gwx23_XC_18, './pages/mendian_taro/components/coupon/coupon.wxml'];else __wxAppCode__['pages/mendian_taro/components/coupon/coupon.wxml'] = $gwx23_XC_18( './pages/mendian_taro/components/coupon/coupon.wxml' );
	;__wxRoute = "pages/mendian_taro/components/coupon/coupon";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/coupon/coupon.js";define("pages/mendian_taro/components/coupon/coupon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t,a,o){return a in t?Object.defineProperty(t,a,{value:o,enumerable:!0,configurable:!0,writable:!0}):t[a]=o,t}var a=Object.assign||function(t){for(var a=1;a<arguments.length;a++){var o=arguments[a];for(var e in o)Object.prototype.hasOwnProperty.call(o,e)&&(t[e]=o[e])}return t},o=require("../../model/basedata"),e=function(t){return t&&t.__esModule?t:{default:t}}(require("../../service/api")),n=require("../../utils/util"),r=require("../../../../bases/component"),u=require("../../utils/biz");new r.JDComponent({properties:{couponScene:{type:String,value:"couponBase"},couponJump:{type:Boolean,value:!1},couponInfo:{type:Object,value:{}},drawPtag:{type:String,value:""}},externalClasses:["coupon-index"],data:{foldCouponNum:10,couponNumStatus:!0,dateWidth:130,couponDataDraw:[],couponDataUse:[],couponHeight:"",batchIdArrBase:[],couponHeightCart:"",couponUseCartNum:0,couponCartScrollStatus:!1,batchIdArr:[],totalParams:{},newDraw:[],newUse:[],couponCartNet:!0},attached:function(){this.getData()},pageLifetimes:{show:function(){var t=this;(0,o.getGlobalData)().afterLoginTodoRequest&&new Promise(function(a){"couponItem"==t.data.couponScene?t.triggerEvent("needUpdate",{next:a}):a()}).then(function(){return t.getData()})}},methods:{getCouponCartSubtotal:function(a,o){var n=this;e.default.getCouponCartSubtotal(a).then(function(a){if(a.body.errorCode)n.toastFail("操作失败，请稍后重试");else{var e=a.body,r=e.canDrawCoupons,u=e.canUseCoupons,c=e.changeSkuInfo,s=n.data,i=s.couponDataDraw,p=s.couponDataUse;n.getSkuStatus(i,r),n.getSkuStatus(p,u),"none"!=o&&0==i[o].skuClick&&1==c.checkType&&(n.setData(t({},"couponDataDraw["+o+"].skuClick",!0)),n.toastNoIcon("别忘了先领券哦～"))}}).catch(function(t){console.error(t),n.toastFail("操作失败，请稍后重试")})},getSkuStatus:function(t,a){var o=this,e=o.data,n=e.couponDataDraw,r=e.couponDataUse;t.forEach(function(t,e){var n=a[e].subtotal;0==n.isStandards?(o.getTotalRed(n),t.subtotal={isStandards:n.isStandards,copyWriting:n.copyWriting,priceDifference:n.priceDifference,leftText:n.leftText||"",rightText:n.rightText||""}):t.subtotal=n}),t==n&&this.setData({couponDataDraw:t}),t==r&&this.setData({couponDataUse:t})},getSkuParams:function(t,a){var e=this,n=e.data,r=n.newDraw,u=n.newUse,c=n.couponDataDraw,s=n.couponDataUse;t.forEach(function(n,i){var p=[],h=n.skuInfos,d=n.batchId,l=n.quota,f=n.discountDesc,D=n.couponStyle,g=n.hourCoupon,C=n.effectiveStartDate;h.forEach(function(t){t.skuId==a.skuId&&(1==t.checkType?(t.checkType=0,a.checkType=0):(t.checkType=1,a.checkType=1)),p.push(t.skuId)});var v={batchId:d,quota:l,discountDesc:f,couponStyle:D,hourCoupon:g,effectiveStartDate:C,skuIds:p};t==c&&r.push(Object.assign({},v,{couponType:n.couponType,discount:n.discount})),t==s&&u.push(Object.assign({},v,{type:n.type,parValue:n.parValue}));var S=(0,o.getGlobalData)(),w={orderLng:S.orderLng,orderLat:S.orderLat,venderId:S.venderId,storeId:S.storeId,appId:S.appId,locationId:S.locationId,bizType:1,canDrawCoupons:r,canUseCoupons:u,changeSkuInfo:{skuId:a.skuId,skuUuid:a.skuUuid,checkType:a.checkType}};e.setData({totalParams:w})})},getTotalRed:function(t){var a=t.copyWriting.split("$$");t.leftText=a[0],t.rightText=a[1]},forEachCouponCartData:function(t){var a=this;t.forEach(function(t){var o=t.subtotal;0==o.isStandards&&a.getTotalRed(o),t.desLayer=!1})},getCouponDataCart:function(){var t=this;e.default.getCouponCart().then(function(a){if(a.body.errorCode)t.setData({couponCartNet:!1,couponDataDraw:[],couponDataUse:[]});else{var o=a.body,e=o.canDrawCouponInfos,n=o.canUseCouponInfos;e&&t.forEachCouponCartData(e),n&&t.forEachCouponCartData(n),e.forEach(function(t){t.skuClick=!1}),t.setData({couponDataDraw:e||[],couponDataUse:n||[],couponNumStatus:!1,couponCartNet:!0})}}).catch(function(a){console.error(a),t.setData({couponCartNet:!1,couponDataDraw:[],couponDataUse:[]})})},skuSelectChange:function(t){var a=this,o=t.detail.currentTarget.dataset.item,e=t.currentTarget.dataset.couponindex,n=a.data;a.setData({newDraw:[],newUse:[]}),a.getSkuParams(n.couponDataDraw,o),a.getSkuParams(n.couponDataUse,o),a.getCouponCartSubtotal(n.totalParams,e)},fetchCouponDataDraw:function(){return e.default.getCouponDataDraw().then(function(){return arguments.length>0&&void 0!==arguments[0]?arguments[0]:[]}).catch(function(t){return console.error(t),[]})},fetchCouponDataUse:function(){return e.default.getCouponDataUse().then(function(){return arguments.length>0&&void 0!==arguments[0]?arguments[0]:[]}).catch(function(t){return console.error(t),[]})},getData:function(){var t=this,o=this,e=o.data,n=e.couponScene,r=e.couponInfo,u=void 0===r?{}:r;"couponItem"==n&&this.setData({couponDataDraw:u.canDrawCouponInfos.map(function(t){return a({},t,{desLayer:!0})}),couponDataUse:u.canUseCouponInfos.map(function(t){return a({},t,{desLayer:!0})}),couponNumStatus:!0}),"couponBase"==n&&(this.fetchCouponDataDraw().then(function(a){t.setData({couponDataDraw:a}),a.length&&t.setData({couponNumStatus:!0})}),this.fetchCouponDataUse().then(function(a){t.setData({couponDataUse:a}),a.length&&t.setData({couponNumStatus:!0})})),"couponCart"==n&&this.getCouponDataCart(),wx.getSystemInfo({success:function(t){t.screenWidth<=320?o.setData({dateWidth:138}):o.setData({dateWidth:106})}})},getCoupon:function(t){var a=this.data.drawPtag;a&&n.PtagUtils.addPtag(a),this.getCouponApi(t)},getCouponApi:function(a){var n=this,r=a.target.dataset,u=r.roleid,c=r.index,s=(0,o.getGlobalData)(),i={roleId:u,storeId:s.storeId,appId:s.appId};e.default.getCoupon(i).then(function(o){o.body.errorCode?n.toastFail("优惠券领取失败"):(n.setData(t({},"couponDataDraw["+c+"].initStatus",!0)),n.triggerEvent("drawCouponSuss",a))}).catch(function(t){console.error(t);var a="优惠券领取失败";t&&t.message&&(a=t.message),n.toastFail(a)})},jumpMergeOrder:function(t){var a=t.target.dataset,o=a.id,e=a.item,n=void 0===e?{}:e,r=n.type,u=n.couponKind,c=this.data.couponScene;if(2==r&&3!=u)return this.triggerEvent("layerCloseOut");"couponCart"==c&&this.triggerEvent("jumpMergeOrder",t),"couponBase"!=c&&"couponHome"!=c&&"couponItem"!=c||this.$goto("/pages/mendian_taro/pages/mergeOrder/mergeOrder?promotionId="+o+"&promotionType=2","navigateTo")},getCouponDataAll:function(){e.default.getCouponDataAll(this)},couponEventShow:function(a){var o=a.currentTarget.dataset,e=o.index,n=o.cstyle,r=this.data,u=r.couponDataDraw,c=r.couponDataUse;"can"==n?this.setData(t({},"couponDataDraw["+e+"].desLayer",!u[e].desLayer)):this.setData(t({},"couponDataUse["+e+"].desLayer",!c[e].desLayer))},getCouponHeightCart:function(){var t=this;wx.createSelectorQuery().in(this).select("#coupon-height-can-cart").boundingClientRect(function(a){var o=a.height;t.setData({couponHeightCart:o})}).exec()},getCouponHeightBase:function(){var t=this;wx.createSelectorQuery().in(this).select(".coupon-box").boundingClientRect(function(a){var o=a.height;t.setData({couponHeight:o})}).exec()},refreshCouponCart:function(){this.getCouponDataCart()},toastSuccess:function(t){var a=this;this.$setTimeout(function(){a.toast.show({icon:a.toast.ICON.SUCCESS,content:t})},500)},toastFail:function(t){this.toast.show({icon:this.toast.ICON.ERROR,content:t}),u.bizHelper.exceptionReport(u.bizHelper.excIds.toastErrorHit,{message:t})},toastNoIcon:function(t){var a=this;this.$setTimeout(function(){a.toast.show({icon:a.toast.ICON.NONE,content:t})},500)},couponCartExpScroll:function(t){var a=t.detail.scrollTop,o=this.data.couponHeightCart;if(a+450>o){var e=(a-o+300)/260;this.setData({couponUseCartNum:Math.ceil(e)})}this.setData({couponCartScrollStatus:!0})},arrFn:function(t){var a=this.data.batchIdArr;t.forEach(function(o,e){a.push({id:t[e].batchId})})},sendExposureCartUse:function(){var t=this.data,a=t.couponDataUse,o=t.couponDataDraw,e=t.couponCartScrollStatus,n=t.couponUseCartNum,r=null;a&&a.length&&(0==e&&0==o.length||0==e&&1==o.length?(r=a.slice(0,1),this.arrFn(r)):(r=a.slice(0,n),this.arrFn(r)),1==e&&this.setData({couponCartScrollStatus:!1}))},sendExposureCartCan:function(){var t=this.data.couponDataDraw;if(t.length){var a=[];t.forEach(function(o,e){a.push({id:t[e].batchId})})}},getCurrUrl:function(){var t=getCurrentPages();return t[t.length-1].route}}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/coupon/coupon.js'});require("pages/mendian_taro/components/coupon/coupon.js");$gwx23_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_19 || [];
function gz$gwx23_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon-total'])
Z([[7],[3,'skuInfosData']])
Z([3,'index'])
Z([3,'c-block'])
Z([3,'skuSelectChange'])
Z([3,'c-block-radio'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'checkType']],[1,0]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'checkType']],[1,1]])
Z([3,'c-total-img'])
Z([1,false])
Z([[12],[[7],[3,'parseImgUrl']],[[5],[[5],[[5],[[6],[[7],[3,'item']],[3,'imageUrl']]],[1,'132x132']],[1,false]]])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_19=true;
var x=['./pages/mendian_taro/components/couponMdList/couponMdList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_19_1()
var h3G=_n('view')
_rz(z,h3G,'class',0,e,s,gg)
var o4G=_n('slot')
_(h3G,o4G)
var c5G=_v()
_(h3G,c5G)
var o6G=function(a8G,l7G,t9G,gg){
var bAH=_n('view')
_rz(z,bAH,'class',3,a8G,l7G,gg)
var oBH=_mz(z,'view',['catchtap',4,'class',1,'data-index',2,'data-item',3],[],a8G,l7G,gg)
var xCH=_v()
_(oBH,xCH)
if(_oz(z,8,a8G,l7G,gg)){xCH.wxVkey=1
}
var oDH=_v()
_(oBH,oDH)
if(_oz(z,9,a8G,l7G,gg)){oDH.wxVkey=1
}
xCH.wxXCkey=1
oDH.wxXCkey=1
_(bAH,oBH)
var fEH=_mz(z,'image-loader',['class',10,'lazyLoad',1,'url',2],[],a8G,l7G,gg)
_(bAH,fEH)
_(t9G,bAH)
return t9G
}
c5G.wxXCkey=4
_2z(z,1,o6G,e,s,gg,c5G,'item','index','index')
_(r,h3G)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/couponMdList/couponMdList.wxml'] = [$gwx23_XC_19, './pages/mendian_taro/components/couponMdList/couponMdList.wxml'];else __wxAppCode__['pages/mendian_taro/components/couponMdList/couponMdList.wxml'] = $gwx23_XC_19( './pages/mendian_taro/components/couponMdList/couponMdList.wxml' );
	;__wxRoute = "pages/mendian_taro/components/couponMdList/couponMdList";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/couponMdList/couponMdList.js";define("pages/mendian_taro/components/couponMdList/couponMdList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../bases/component").JDComponent)({properties:{skuInfosData:{type:Array,value:""}},data:{},attached:function(){this.setData({versionName:!0})},ready:function(){},methods:{skuSelectChange:function(e){this.triggerEvent("skuSelectChange",e)}}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/couponMdList/couponMdList.js'});require("pages/mendian_taro/components/couponMdList/couponMdList.js");$gwx23_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_20 || [];
function gz$gwx23_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showModal']])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_20=true;
var x=['./pages/mendian_taro/components/favourableModel/favourableModel.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_20_1()
var hGH=_v()
_(r,hGH)
if(_oz(z,0,e,s,gg)){hGH.wxVkey=1
}
hGH.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/favourableModel/favourableModel.wxml'] = [$gwx23_XC_20, './pages/mendian_taro/components/favourableModel/favourableModel.wxml'];else __wxAppCode__['pages/mendian_taro/components/favourableModel/favourableModel.wxml'] = $gwx23_XC_20( './pages/mendian_taro/components/favourableModel/favourableModel.wxml' );
	;__wxRoute = "pages/mendian_taro/components/favourableModel/favourableModel";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/favourableModel/favourableModel.js";define("pages/mendian_taro/components/favourableModel/favourableModel.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../bases/component").JDComponent)({properties:{showModal:Boolean,favourableList:Object},ready:function(){},methods:{hideModal:function(){this.triggerEvent("hideModal")}}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/favourableModel/favourableModel.js'});require("pages/mendian_taro/components/favourableModel/favourableModel.js");$gwx23_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_21 || [];
function gz$gwx23_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'image-loader-con'])
Z([[2,'||'],[[2,'!'],[[7],[3,'isLoaded']]],[[7],[3,'error']]])
Z([[2,'&&'],[[7],[3,'url']],[[2,'!'],[[7],[3,'error']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_21=true;
var x=['./pages/mendian_taro/components/image-loader/image-loader.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_21_1()
var cIH=_n('view')
_rz(z,cIH,'class',0,e,s,gg)
var oJH=_v()
_(cIH,oJH)
if(_oz(z,1,e,s,gg)){oJH.wxVkey=1
}
var lKH=_v()
_(cIH,lKH)
if(_oz(z,2,e,s,gg)){lKH.wxVkey=1
}
oJH.wxXCkey=1
lKH.wxXCkey=1
_(r,cIH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/image-loader/image-loader.wxml'] = [$gwx23_XC_21, './pages/mendian_taro/components/image-loader/image-loader.wxml'];else __wxAppCode__['pages/mendian_taro/components/image-loader/image-loader.wxml'] = $gwx23_XC_21( './pages/mendian_taro/components/image-loader/image-loader.wxml' );
	;__wxRoute = "pages/mendian_taro/components/image-loader/image-loader";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/image-loader/image-loader.js";define("pages/mendian_taro/components/image-loader/image-loader.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../bases/component"),t=require("../../utils/util");new e.JDComponent({properties:{url:{type:String,value:""},defImg:{type:String,value:(0,t.isJingXi)()?"https://img12.360buyimg.com/img/s519x509_jfs/t1/140934/33/19343/5822/5fe052f3E00082456/a91948728bcf11f0.png":"https://storage.jd.com/static-common/daojia/list-default-img.png"},lazyLoad:{type:Boolean,value:!0}},data:{isLoaded:!1,error:!1},methods:{loaded:function(e){this.setData({isLoaded:!0,error:!1})},loadErr:function(e){this.setData({isLoaded:!0,error:!0})}}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/image-loader/image-loader.js'});require("pages/mendian_taro/components/image-loader/image-loader.js");$gwx23_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_22 || [];
function gz$gwx23_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onScroll'])
Z([3,'toupper'])
Z([3,'touchEnd'])
Z([3,'touchStart'])
Z([3,'menu'])
Z([[7],[3,'tabScrollTop']])
Z([[7],[3,'scrollEnable']])
Z([a,[3,'height: '],[[2,'?:'],[[7],[3,'listHeight']],[[2,'+'],[[7],[3,'listHeight']],[1,'px']],[1,'100%']],[3,';']])
Z([[7],[3,'categoryList']])
Z([3,'cateId'])
Z([3,'onLeftMenuTap'])
Z([a,[3,'item '],[[2,'?:'],[[2,'=='],[[7],[3,'index']],[[7],[3,'current']]],[1,'actived'],[1,'']]])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'cateType']],[1,1]],[[2,'=='],[[6],[[7],[3,'item']],[3,'cateType']],[1,2]]])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_22=true;
var x=['./pages/mendian_taro/components/leftMenu/leftMenu.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_22_1()
var tMH=_mz(z,'scroll-view',['scrollWithAnimation',-1,'bindscroll',0,'bindscrolltoupper',1,'bindtouchend',1,'bindtouchstart',2,'class',3,'scrollTop',4,'scrollY',5,'style',6],[],e,s,gg)
var eNH=_v()
_(tMH,eNH)
var bOH=function(xQH,oPH,oRH,gg){
var cTH=_mz(z,'view',['catchtap',10,'class',1,'data-index',2,'data-item',3],[],xQH,oPH,gg)
var hUH=_v()
_(cTH,hUH)
if(_oz(z,14,xQH,oPH,gg)){hUH.wxVkey=1
}
hUH.wxXCkey=1
_(oRH,cTH)
return oRH
}
eNH.wxXCkey=2
_2z(z,8,bOH,e,s,gg,eNH,'item','index','cateId')
_(r,tMH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/leftMenu/leftMenu.wxml'] = [$gwx23_XC_22, './pages/mendian_taro/components/leftMenu/leftMenu.wxml'];else __wxAppCode__['pages/mendian_taro/components/leftMenu/leftMenu.wxml'] = $gwx23_XC_22( './pages/mendian_taro/components/leftMenu/leftMenu.wxml' );
	;__wxRoute = "pages/mendian_taro/components/leftMenu/leftMenu";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/leftMenu/leftMenu.js";define("pages/mendian_taro/components/leftMenu/leftMenu.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../model/basedata");new(require("../../../../bases/component").JDComponent)({properties:{categoryList:{type:Array,value:[]},isShowRing:{type:Boolean,value:!1,observer:function(t,e,a){this.updateHeight()}}},data:{scrollEnable:!1,current:0,tabScrollTop:0,isIphoneX:(0,t.getGlobalData)().systemInfo.notch},attached:function(){this.scrollTop=0,this.barHeight=2*this.toPx(72),(0,t.getGlobalData)().skuId&&this.setData({scrollEnable:!0})},ready:function(){this.updateHeight()},methods:{updateHeight:function(){var e=(0,t.getGlobalData)().systemInfo.system;e&&e.toLowerCase().indexOf("ios")>-1&&this.setData({listHeight:(0,t.getGlobalData)().systemInfo.screenHeight-(0,t.getGlobalData)().navHeight-this.toPx(88)-(this.data.isShowRing?35:0)})},onLeftMenuTap:function(t){this.lastTimeStamp&&t.timeStamp-this.lastTimeStamp<300||(this.lastTimeStamp=t.timeStamp,this.updateCurrent(t.currentTarget.dataset.index),this.triggerEvent("tapLeftMenu",t.currentTarget.dataset))},touchStart:function(t){this.setData({startY:t.touches[0].clientY})},touchEnd:function(t){var e=t.changedTouches[0].clientY-this.data.startY;this.scrollTop<5&&e>60&&this.triggerEvent("pageDown")},onScroll:function(t){this.scrollTop=t.detail.scrollTop},toupper:function(){this.arriveTop=!0},updateCurrent:function(t){this.setData({current:t}),this.scrollPosition(t)},scrollPosition:function(e){var a=this,i=wx.createSelectorQuery().in(this);i.selectAll(".item").boundingClientRect(),i.exec(function(i){i=i[0];for(var o=0,s=.8*((0,t.getGlobalData)().systemInfo.windowHeight-a.barHeight),n=0;n<e;n++)o+=i[n].height;o>s?a.setData({tabScrollTop:o+i[e].height-s/2}):a.setData({tabScrollTop:0})})},toPx:function(e){return e/750*(0,t.getGlobalData)().systemInfo.windowWidth}}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/leftMenu/leftMenu.js'});require("pages/mendian_taro/components/leftMenu/leftMenu.js");$gwx23_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_23 || [];
function gz$gwx23_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShowTips']])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_23=true;
var x=['./pages/mendian_taro/components/location/location.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_23_1()
var cWH=_v()
_(r,cWH)
if(_oz(z,0,e,s,gg)){cWH.wxVkey=1
}
cWH.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/location/location.wxml'] = [$gwx23_XC_23, './pages/mendian_taro/components/location/location.wxml'];else __wxAppCode__['pages/mendian_taro/components/location/location.wxml'] = $gwx23_XC_23( './pages/mendian_taro/components/location/location.wxml' );
	;__wxRoute = "pages/mendian_taro/components/location/location";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/location/location.js";define("pages/mendian_taro/components/location/location.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var o=arguments[e];for(var s in o)Object.prototype.hasOwnProperty.call(o,s)&&(t[s]=o[s])}return t},e=require("../../utils/locationHelper"),o=require("../../model/basedata");new(require("../../../../bases/component").JDComponent)({properties:{defaultText:String,position:String,theme:String,showAll:{type:Boolean,value:!1}},data:{noAuthorize:!1,needUpdate:!0,hasAddressError:!1,storeInfo:{},addressText:"请选择配送地址",hasCacheAddress:!1,cacheAddress:{},isShowTips:!1,hasShowErrorPopup:!1,style:{position:"",backgroundColor:"",textColor:""}},attached:function(){var e={position:this.data.position?"justify-content:"+this.data.position:""};switch(this.data.theme){case"black":e=t({},e,{backgroundColor:"background-color:transparent",textColor:"color: #262626"})}this.setData({style:e,noAuthorize:(0,o.getGlobalData)().noLocationAuthorize}),this.data.noAuthorize?this.updateAddressText("请选择配送地址"):this.updateAddressText(this.data.defaultText||"")},methods:{updateAddress:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.detailAddress,s=t.fourAddress,d=void 0===s?"":s,r=t.lng,a=void 0===r?"0":r,i=t.lat,n=void 0===i?"0":i,l=t.provinceId,h=void 0===l?0:l,c=t.cityId,u=void 0===c?0:c,p=t.countyId,A=void 0===p?0:p,v=t.townId,g=void 0===v?0:v,f=this.data.defaultText||"您的收货地址不在配送范围内，请重新选择";(0,o.setGlobalData)({orderLng:a,orderLat:n,locationId:h+"-"+u+"-"+A+"-"+g,addressText:e||d.replace(/_/g,"")}),this.updateAddressText(e||d||f),this.triggerEvent("updateAddressHandler")},updateAddressText:function(t){t&&this.setData({addressText:t})},addressClick:function(){this.openSelectAddress(),this.triggerEvent("locationClick")},openSelectAddress:function(){var t=this;this.data.showAll,(0,e.showAddressSelectPage)().then(function(e){e&&e.hasOwnProperty("provinceId")&&t.updateAddress(e)})}}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/location/location.js'});require("pages/mendian_taro/components/location/location.js");$gwx23_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_24 || [];
function gz$gwx23_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'layerStatus']])
Z([3,'layerHide'])
Z([3,'layout'])
Z([3,'noHide'])
Z([a,[3,'dialog '],[[12],[[6],[[7],[3,'util']],[3,'getHeight']],[[5],[[6],[[7],[3,'couponList']],[3,'length']]]]])
Z([3,'item'])
Z([[7],[3,'couponList']])
Z([3,'*this'])
Z([3,'coupon-list'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'markState']],[1,3]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,2]])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_24=true;
var x=['./pages/mendian_taro/components/newCouponLayer/newCouponLayer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_24_1()
var lYH=_v()
_(r,lYH)
if(_oz(z,0,e,s,gg)){lYH.wxVkey=1
var aZH=_mz(z,'view',['catchtap',1,'class',1],[],e,s,gg)
var t1H=_mz(z,'view',['catchtap',3,'class',1],[],e,s,gg)
var e2H=_v()
_(t1H,e2H)
var b3H=function(x5H,o4H,o6H,gg){
var c8H=_n('view')
_rz(z,c8H,'class',8,x5H,o4H,gg)
var h9H=_v()
_(c8H,h9H)
if(_oz(z,9,x5H,o4H,gg)){h9H.wxVkey=1
}
var o0H=_v()
_(c8H,o0H)
if(_oz(z,10,x5H,o4H,gg)){o0H.wxVkey=1
}
h9H.wxXCkey=1
o0H.wxXCkey=1
_(o6H,c8H)
return o6H
}
e2H.wxXCkey=2
_2z(z,6,b3H,e,s,gg,e2H,'item','index','*this')
_(aZH,t1H)
_(lYH,aZH)
}
lYH.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/newCouponLayer/newCouponLayer.wxml'] = [$gwx23_XC_24, './pages/mendian_taro/components/newCouponLayer/newCouponLayer.wxml'];else __wxAppCode__['pages/mendian_taro/components/newCouponLayer/newCouponLayer.wxml'] = $gwx23_XC_24( './pages/mendian_taro/components/newCouponLayer/newCouponLayer.wxml' );
	;__wxRoute = "pages/mendian_taro/components/newCouponLayer/newCouponLayer";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/newCouponLayer/newCouponLayer.js";define("pages/mendian_taro/components/newCouponLayer/newCouponLayer.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../bases/component"),o=function(t){return t&&t.__esModule?t:{default:t}}(require("../../service/api")),e=require("./ptag");new t.JDComponent({data:{paddingBottom:0,layerStatus:!1,couponList:[],explainDesc:""},methods:{layerShow:function(){this.setData({layerStatus:!0})},layerHide:function(){this.setData({layerStatus:!1})},noHide:function(){},verifyInvalidData:function(t){return!!(t.batchId&&t.couponKind&&t.available&&t.couponTitle&&t.limitRule&&t.amount&&t.type&&t.markState)},getShopPopupStoreCoupon:function(){var t=this;o.default.getShopPopupStoreCoupon().then(function(o){var a=o.body;if(a&&a.popStoreCouponList&&a.popStoreCouponList.length>0){var n=[];if(a.popStoreCouponList.forEach(function(o){t.verifyInvalidData(o)&&n.push({type:o.type,time:o.available,quota:o.quota,couponTitle:o.couponTitle,amount:o.amount,batchId:o.batchId,markState:o.markState,couponKind:o.couponKind,limitRule:o.limitRule})}),n.length>0){(0,e.addExposure)(e.EXP_PTAG.coupon_dialog_exp);var i=[320,450,600],r=n.length<=3?i[n.length-1]:600;t.setData({paddingBottom:r,layerStatus:!0,couponList:n,explainDesc:o.body.explainDesc||""})}}})},jumpMergeOrder:function(t){this.$goto("/pages/mendian_taro/pages/mergeOrder/mergeOrder?promotionId="+t.batchId+"&promotionType=2","navigateTo")},goToUse:function(t){var o=t.target.dataset.item,a=void 0===o?{}:o,n=a.markState,i=a.couponKind,r=a.batchId;if(3==n){var u={batchId:r};(0,e.addClickPtag)(e.CLICK_PTAG.couponGoUse,u),0==i||1==i||2==i?wx.showToast({title:"小时购全部商品可用哦～",icon:"none",duration:2e3}):(this.jumpMergeOrder(a),setTimeout(function(){wx.showToast({title:"以下商品全部可使用哦～",icon:"none",duration:2e3})},700))}this.layerHide()}}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/newCouponLayer/newCouponLayer.js'});require("pages/mendian_taro/components/newCouponLayer/newCouponLayer.js");$gwx23_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_25 || [];
function gz$gwx23_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_25=true;
var x=['./pages/mendian_taro/components/productCountTips/productCountTips.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_25_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/productCountTips/productCountTips.wxml'] = [$gwx23_XC_25, './pages/mendian_taro/components/productCountTips/productCountTips.wxml'];else __wxAppCode__['pages/mendian_taro/components/productCountTips/productCountTips.wxml'] = $gwx23_XC_25( './pages/mendian_taro/components/productCountTips/productCountTips.wxml' );
	;__wxRoute = "pages/mendian_taro/components/productCountTips/productCountTips";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/productCountTips/productCountTips.js";define("pages/mendian_taro/components/productCountTips/productCountTips.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../bases/component").JDComponent)({properties:{arrowType:String,promotionLimitType:Number,promotionLimitNum:Number,stockLimit:Number},data:{promotionLimitText:""},methods:{updatePromotionLimitText:function(t){var i=this.data.promotionLimitType;if(i||t){var o="",e=this.data.promotionLimitNum;switch(i){case 9:o="购买超过"+e+"件时，不再享受优惠！";break;case 6:o="活动期间最多只能购买"+e+"件哦";break;case 5:o="每日最多只能购买"+e+"件哦";break;default:t&&(o="最多只能买"+t+"件哦！")}this.setData({promotionLimitText:o,show:!!o})}},updateStockLimit:function(t){var i="库存紧张，最多只能买"+t+"件哦！";this.setData({promotionLimitText:i,show:!0})},updateStatus:function(t,i){this.setData({show:!1});var o=this.data,e=o.stockLimit,a=o.promotionLimitNum,r=o.promotionLimitType;if(a>0){if(-1==e){if(t<a)return}else if(t<e&&t<a)return}else if(t<e)return;if(e<=5&&-1!=e&&(!a||e<a))this.updateStockLimit(e);else{if(9==r&&t!=a+1)return;this.updatePromotionLimitText(i)}},specTip:function(){this.setData({show:!1}),this.setData({promotionLimitText:"多规格商品请在购物车中删减哦",show:!0})},animationEnd:function(){this.triggerEvent("animationEnd")}}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/productCountTips/productCountTips.js'});require("pages/mendian_taro/components/productCountTips/productCountTips.js");$gwx23_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_26 || [];
function gz$gwx23_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'goDetail'])
Z([a,[3,'productItem-list '],[[2,'?:'],[[2,'=='],[[7],[3,'pageType']],[1,'search']],[1,'search'],[1,'']],[3,' '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'productItem']],[3,'selected']],[1,1]],[1,'actived'],[1,'']]])
Z([[7],[3,'index']])
Z([[7],[3,'productItem']])
Z([3,'productItem-menu tag_view'])
Z([3,'productItem-picture tag_view'])
Z([3,'productItem-commodity'])
Z([[12],[[7],[3,'parseImgUrl']],[[5],[[5],[[5],[[6],[[7],[3,'productItem']],[3,'imageUrl']]],[1,'']],[1,false]]])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'productItem']],[3,'stockStatus']],[1,0]],[[2,'=='],[[6],[[7],[3,'productItem']],[3,'skuStatus']],[1,0]]])
Z([[2,'=='],[[6],[[7],[3,'productItem']],[3,'skuStatus']],[1,0]])
Z([[2,'=='],[[6],[[7],[3,'productItem']],[3,'stockStatus']],[1,0]])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'productItem']],[3,'skuStatus']],[1,1]],[[2,'<='],[[6],[[7],[3,'productItem']],[3,'stockNum']],[1,5]]],[[2,'!='],[[6],[[7],[3,'productItem']],[3,'stockNum']],[[2,'-'],[1,1]]]])
Z([a,[3,'productItem-good tag_view '],[[2,'?:'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'productItem']],[3,'stockStatus']],[1,0]],[[2,'=='],[[6],[[7],[3,'productItem']],[3,'skuStatus']],[1,0]]],[1,'productItem-short'],[1,'']]])
Z([[6],[[7],[3,'productItem']],[3,'adWord']])
Z([3,'tag_view'])
Z([3,'productItem-buy tag_view'])
Z(z[9])
Z([[2,'=='],[[6],[[7],[3,'productItem']],[3,'skuStatus']],[1,1]])
Z([3,'productItem-price tag_view'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'productItem']],[3,'jdPrice']],[[2,'!='],[[6],[[7],[3,'productItem']],[3,'jdPrice']],[1,'']]],[[2,'>'],[[6],[[7],[3,'productItem']],[3,'jdPrice']],[1,0]]])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'productItem']],[3,'jdPrice']],[1,'']],[[2,'<'],[[6],[[7],[3,'productItem']],[3,'jdPrice']],[1,0]]])
Z([[2,'<'],[[12],[[6],[[7],[3,'common']],[3,'turnNumber']],[[5],[[6],[[7],[3,'productItem']],[3,'jdPrice']]]],[[12],[[6],[[7],[3,'common']],[3,'turnNumber']],[[5],[[6],[[7],[3,'productItem']],[3,'originalPrice']]]]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'productItem']],[3,'stockStatus']],[1,1]],[[2,'=='],[[6],[[7],[3,'productItem']],[3,'skuStatus']],[1,1]]])
Z([3,'productItem-button tag_view'])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'productItem']],[3,'hasSales']]],[[2,'&&'],[[6],[[7],[3,'skuNumItem']],[3,'list']],[[2,'=='],[[6],[[6],[[6],[[7],[3,'skuNumItem']],[3,'list']],[1,0]],[3,'productId']],[[6],[[7],[3,'productItem']],[3,'productId']]]]])
Z([3,'showKeyboard'])
Z([3,'showSpec'])
Z([3,'specDelete'])
Z([3,'onCartUpdate'])
Z(z[3])
Z([3,'cartNum'])
Z([[2,'||'],[[2,'=='],[[7],[3,'storeStatus']],[1,4]],[[2,'=='],[[7],[3,'deliveryRange']],[1,false]]])
Z([[6],[[7],[3,'productItem']],[3,'hasSales']])
Z([[2,'||'],[[7],[3,'skuNumItem']],[[7],[3,'productItem']]])
Z([[6],[[7],[3,'productItem']],[3,'skuId']])
Z(z[32])
Z([[6],[[7],[3,'productItem']],[3,'discount']])
Z([[2,'=='],[[7],[3,'targetSku']],[[6],[[7],[3,'productItem']],[3,'skuId']]])
Z([3,'right'])
Z([[2,'+'],[1,'id'],[[6],[[7],[3,'productItem']],[3,'skuId']]])
Z([[6],[[7],[3,'productItem']],[3,'promotionLimitNum']])
Z([[6],[[7],[3,'productItem']],[3,'promotionLimitType']])
Z([[6],[[7],[3,'productItem']],[3,'stockNum']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'hassales']],[[2,'=='],[[7],[3,'skuId']],[[6],[[7],[3,'productItem']],[3,'skuId']]]],[[7],[3,'specPop']]])
Z(z[38])
Z([3,'animationEnd'])
Z([3,'deleteTip'])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_26=true;
var x=['./pages/mendian_taro/components/productItem/productItem.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_26_1()
var lCI=_mz(z,'view',['bindtap',0,'class',1,'data-index',1,'data-item',2],[],e,s,gg)
var eFI=_n('view')
_rz(z,eFI,'class',4,e,s,gg)
var bGI=_n('view')
_rz(z,bGI,'class',5,e,s,gg)
var cLI=_mz(z,'image-loader',['class',6,'url',1],[],e,s,gg)
_(bGI,cLI)
var oHI=_v()
_(bGI,oHI)
if(_oz(z,8,e,s,gg)){oHI.wxVkey=1
}
var xII=_v()
_(bGI,xII)
if(_oz(z,9,e,s,gg)){xII.wxVkey=1
}
var oJI=_v()
_(bGI,oJI)
if(_oz(z,10,e,s,gg)){oJI.wxVkey=1
}
var fKI=_v()
_(bGI,fKI)
if(_oz(z,11,e,s,gg)){fKI.wxVkey=1
}
oHI.wxXCkey=1
xII.wxXCkey=1
oJI.wxXCkey=1
fKI.wxXCkey=1
_(eFI,bGI)
var hMI=_n('view')
_rz(z,hMI,'class',12,e,s,gg)
var oNI=_v()
_(hMI,oNI)
if(_oz(z,13,e,s,gg)){oNI.wxVkey=1
}
var cOI=_n('view')
_rz(z,cOI,'class',14,e,s,gg)
var lQI=_n('view')
_rz(z,lQI,'class',15,e,s,gg)
var aRI=_v()
_(lQI,aRI)
if(_oz(z,16,e,s,gg)){aRI.wxVkey=1
}
var tSI=_v()
_(lQI,tSI)
if(_oz(z,17,e,s,gg)){tSI.wxVkey=1
var bUI=_n('view')
_rz(z,bUI,'class',18,e,s,gg)
var oVI=_v()
_(bUI,oVI)
if(_oz(z,19,e,s,gg)){oVI.wxVkey=1
}
var xWI=_v()
_(bUI,xWI)
if(_oz(z,20,e,s,gg)){xWI.wxVkey=1
}
var oXI=_v()
_(bUI,oXI)
if(_oz(z,21,e,s,gg)){oXI.wxVkey=1
}
oVI.wxXCkey=1
xWI.wxXCkey=1
oXI.wxXCkey=1
_(tSI,bUI)
}
var eTI=_v()
_(lQI,eTI)
if(_oz(z,22,e,s,gg)){eTI.wxVkey=1
var fYI=_n('view')
_rz(z,fYI,'class',23,e,s,gg)
var cZI=_v()
_(fYI,cZI)
if(_oz(z,24,e,s,gg)){cZI.wxVkey=1
var h1I=_mz(z,'cart-num',['bind:showKeyboard',25,'bind:showSpec',1,'bind:specDelete',2,'bind:update',3,'data-item',4,'data-target',5,'disabled',6,'hasSales',7,'item',8,'skuId',9],[],e,s,gg)
_(cZI,h1I)
}
else if(_oz(z,35,e,s,gg)){cZI.wxVkey=2
}
cZI.wxXCkey=1
cZI.wxXCkey=3
_(eTI,fYI)
}
aRI.wxXCkey=1
tSI.wxXCkey=1
eTI.wxXCkey=1
eTI.wxXCkey=3
_(cOI,lQI)
var oPI=_v()
_(cOI,oPI)
if(_oz(z,36,e,s,gg)){oPI.wxVkey=1
}
oPI.wxXCkey=1
_(hMI,cOI)
oNI.wxXCkey=1
_(eFI,hMI)
_(lCI,eFI)
var aDI=_v()
_(lCI,aDI)
if(_oz(z,37,e,s,gg)){aDI.wxVkey=1
var o2I=_mz(z,'product-count-tips',['arrowType',38,'id',1,'promotionLimitNum',2,'promotionLimitType',3,'stockLimit',4],[],e,s,gg)
_(aDI,o2I)
}
var tEI=_v()
_(lCI,tEI)
if(_oz(z,43,e,s,gg)){tEI.wxVkey=1
var c3I=_mz(z,'product-count-tips',['arrowType',44,'bind:animationEnd',1,'id',2],[],e,s,gg)
_(tEI,c3I)
}
aDI.wxXCkey=1
aDI.wxXCkey=3
tEI.wxXCkey=1
tEI.wxXCkey=3
_(r,lCI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/productItem/productItem.wxml'] = [$gwx23_XC_26, './pages/mendian_taro/components/productItem/productItem.wxml'];else __wxAppCode__['pages/mendian_taro/components/productItem/productItem.wxml'] = $gwx23_XC_26( './pages/mendian_taro/components/productItem/productItem.wxml' );
	;__wxRoute = "pages/mendian_taro/components/productItem/productItem";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/productItem/productItem.js";define("pages/mendian_taro/components/productItem/productItem.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var s in a)Object.prototype.hasOwnProperty.call(a,s)&&(e[s]=a[s])}return e},t=require("../../utils/util");new(require("../../../../bases/component").JDComponent)({properties:{productItem:Object,storeStatus:String,deliveryRange:Boolean,pageType:String,tipTypeCode:Number,skuNumItem:Object},data:{pageName:""},methods:{goDetail:function(t){var a=t.currentTarget.dataset,s=a.item,i=a.index;this.triggerEvent("detail",e({},s,{index:i}))},purchase:function(e){console.log(e)},onCartUpdate:function(t){if(this.triggerEvent("cartUpdate",e({},t.detail)),"clearCart"!=t.detail.type){var a=t.detail,s=a.targetSku,i=a.skuNum,r=a.maxCartNum,n=a.cartInfo,o=a.list,u=a.type,p={targetSku:s,tipTypeCode:n.tipTypeCode};o&&(p=e({},p,{"skuNumItem.list":o,"skuNumItem.skuNum":i})),this.setData(p),"minus"!=u&&this.selectComponent("#id"+s).updateStatus(i,r)}},specDelete:function(e){var t=e.detail,a=t.hassales,s=t.spec,i=t.skuId;this.setData({hassales:a,spec:s,skuId:i,specPop:!0}),this.selectComponent("#deleteTip").specTip()},animationEnd:function(){this.setData({specPop:!1})},showKeyboard:function(){this.triggerEvent("showKeyboard")},getPageName:function(){this.setData({pageName:(0,t.currentPageId)().pageClassName})},showSpec:function(e){if(!e.currentTarget.dataset.disabled){var t=e.currentTarget.dataset.item;this.triggerEvent("showSpec",{parentEv:e.detail.parentEv||e,skuId:t.skuId})}}},ready:function(){this.getPageName()}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/productItem/productItem.js'});require("pages/mendian_taro/components/productItem/productItem.js");$gwx23_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_27 || [];
function gz$gwx23_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[7],[3,'promotionApiStatus']],[1,true]])
Z([3,'promotion-box'])
Z([3,'i'])
Z([[7],[3,'promotionData']])
Z([3,'index'])
Z([[2,'<'],[[7],[3,'i']],[[7],[3,'promotionNum']]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'canAddon']],[1,false]])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'promotionStatus']],[1,false]],[[2,'>'],[[6],[[7],[3,'promotionData']],[3,'length']],[1,9]]],[[2,'!=='],[[7],[3,'promotionNum']],[[7],[3,'promotionDataAll']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_27=true;
var x=['./pages/mendian_taro/components/promotion/promotion.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_27_1()
var l5I=_v()
_(r,l5I)
if(_oz(z,0,e,s,gg)){l5I.wxVkey=1
var a6I=_n('view')
_rz(z,a6I,'class',1,e,s,gg)
var e8I=_v()
_(a6I,e8I)
var b9I=function(xAJ,o0I,oBJ,gg){
var cDJ=_v()
_(oBJ,cDJ)
if(_oz(z,5,xAJ,o0I,gg)){cDJ.wxVkey=1
var hEJ=_v()
_(cDJ,hEJ)
if(_oz(z,6,xAJ,o0I,gg)){hEJ.wxVkey=1
}
hEJ.wxXCkey=1
}
cDJ.wxXCkey=1
return oBJ
}
e8I.wxXCkey=2
_2z(z,3,b9I,e,s,gg,e8I,'item','i','index')
var t7I=_v()
_(a6I,t7I)
if(_oz(z,7,e,s,gg)){t7I.wxVkey=1
}
t7I.wxXCkey=1
_(l5I,a6I)
}
l5I.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/promotion/promotion.wxml'] = [$gwx23_XC_27, './pages/mendian_taro/components/promotion/promotion.wxml'];else __wxAppCode__['pages/mendian_taro/components/promotion/promotion.wxml'] = $gwx23_XC_27( './pages/mendian_taro/components/promotion/promotion.wxml' );
	;__wxRoute = "pages/mendian_taro/components/promotion/promotion";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/promotion/promotion.js";define("pages/mendian_taro/components/promotion/promotion.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=function(t){return t&&t.__esModule?t:{default:t}}(require("../../service/api"));new(require("../../../../bases/component").JDComponent)({properties:{promotionScene:{type:String,value:""},promotionInfo:{type:Object,value:null}},data:{promotionNum:10,promotionDataAll:"",promotionStatus:!1,promotionData:[],promotionApiStatus:!1,promotionHeight:"",promotionsIdArr:[]},ready:function(){this.getData()},methods:{getData:function(){if("promotionItem"==this.data.promotionScene){var o=this.data.promotionInfo?[this.data.promotionInfo]:[];this.setData({promotionData:o,promotionDataAll:o.length,promotionApiStatus:!0})}else t.default.getPromotionData(this)},getPromtionHeight:function(){var t=this;wx.createSelectorQuery().in(this).select(".promotion-box").boundingClientRect(function(o){var e=o.height;t.setData({promotionHeight:e})}).exec()},promotionMoreShow:function(){this.setData({promotionNum:this.data.promotionDataAll})},jumpMergeOrderPromotion:function(t){var o=t.target.dataset.id;this.$goto("/pages/mendian_taro/pages/mergeOrder/mergeOrder?promotionId="+o+"&promotionType=1","navigateTo")}}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/promotion/promotion.js'});require("pages/mendian_taro/components/promotion/promotion.js");$gwx23_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_28 || [];
function gz$gwx23_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'list-con'])
Z([a,[3,'height: '],[[2,'?:'],[[7],[3,'listHeight']],[[2,'+'],[[7],[3,'listHeight']],[1,'px']],[1,'100%']],[3,';']])
Z([[6],[[6],[[7],[3,'categoryList']],[[7],[3,'leftCurrent']]],[3,'subCategory']])
Z([[7],[3,'showAllCategory']])
Z([[2,'&&'],[[7],[3,'loading']],[[2,'!'],[[6],[[7],[3,'dataList']],[[7],[3,'curChildCateId']]]]])
Z([3,'skeleton'])
Z([3,'list'])
Z([3,'subIndex'])
Z([3,'subCategory'])
Z([[7],[3,'rightItems']])
Z([3,'cateId'])
Z([3,'swiper-item'])
Z([a,z[1][1],[[7],[3,'listHeight']],[3,'px;']])
Z([[2,'&&'],[[2,'&&'],[[2,'<'],[[7],[3,'subIndex']],[[2,'+'],[[7],[3,'currentIndex']],[1,2]]],[[2,'>'],[[7],[3,'subIndex']],[[2,'-'],[[7],[3,'currentIndex']],[1,2]]]],[[6],[[7],[3,'dataList']],[[6],[[7],[3,'subCategory']],[3,'cateId']]]])
Z([3,'summary'])
Z([[2,'&&'],[[2,'!='],[[6],[[7],[3,'subCategory']],[3,'cateType']],[1,2]],[[2,'>'],[[6],[[6],[[7],[3,'dataList']],[[6],[[7],[3,'subCategory']],[3,'cateId']]],[3,'length']],[1,0]]])
Z([3,'sortInit'])
Z([3,'tabChange'])
Z([3,'sort'])
Z([[6],[[6],[[7],[3,'sortParam']],[[6],[[7],[3,'subCategory']],[3,'cateId']]],[3,'current']])
Z([[6],[[7],[3,'subCategory']],[3,'cateId']])
Z(z[20])
Z([[6],[[6],[[7],[3,'sortParam']],[[6],[[7],[3,'subCategory']],[3,'cateId']]],[3,'sortRule']])
Z([3,'mini'])
Z([[2,'>'],[[6],[[6],[[7],[3,'subCategory']],[3,'promotionLabels']],[3,'length']],[1,0]])
Z([3,'touchEnd'])
Z([3,'touchStart'])
Z([3,'onScroll'])
Z([3,'tolower'])
Z([3,'toupper'])
Z(z[6])
Z(z[20])
Z([[7],[3,'subIndex']])
Z([3,'100'])
Z([[6],[[6],[[7],[3,'sortParam']],[[6],[[7],[3,'subCategory']],[3,'cateId']]],[3,'scrollTop']])
Z([[7],[3,'scrollEnable']])
Z([a,z[1][1],[[2,'?:'],[[6],[[6],[[7],[3,'categoryList']],[[7],[3,'leftCurrent']]],[3,'subCategory']],[[2,'-'],[[7],[3,'listHeight']],[[2,'*'],[1,2],[[7],[3,'barHeight']]]],[[2,'-'],[[7],[3,'listHeight']],[[7],[3,'barHeight']]]],z[12][3]])
Z([3,'50'])
Z([3,'productItem'])
Z([[6],[[7],[3,'dataList']],[[6],[[7],[3,'subCategory']],[3,'cateId']]])
Z([3,'skuId'])
Z([3,'onCartUpdate'])
Z([3,'showKeyboard'])
Z([3,'showSpec'])
Z([3,'jumpDetail'])
Z([3,'goods-item'])
Z([[7],[3,'productItem']])
Z([[7],[3,'range']])
Z(z[46])
Z([[2,'?:'],[[6],[[7],[3,'productItem']],[3,'hasSales']],[[6],[[7],[3,'specNums']],[[6],[[7],[3,'productItem']],[3,'productId']]],[[6],[[7],[3,'skuNums']],[[6],[[7],[3,'productItem']],[3,'skuId']]]])
Z([[7],[3,'storeStatus']])
Z([[2,'&&'],[[7],[3,'cartInfo']],[[6],[[7],[3,'cartInfo']],[3,'tipTypeCode']]])
Z([[2,'=='],[[6],[[6],[[7],[3,'dataList']],[[6],[[7],[3,'subCategory']],[3,'cateId']]],[3,'length']],[1,0]])
Z([3,'noResult'])
Z([[2,'!='],[[6],[[7],[3,'pageNums']],[[6],[[7],[3,'subCategory']],[3,'cateId']]],[1,'noMore']])
Z([[2,'&&'],[[2,'=='],[[2,'-'],[[6],[[7],[3,'newCatetoryList']],[3,'length']],[1,1]],[[7],[3,'currentIndex']]],[[2,'=='],[[6],[[7],[3,'pageNums']],[[6],[[7],[3,'subCategory']],[3,'cateId']]],[1,'noMore']]])
Z([[6],[[7],[3,'hasError']],[[6],[[7],[3,'subCategory']],[3,'cateId']]])
Z([3,'refresh'])
Z([3,'netless'])
Z([[7],[3,'keyboardShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_28=true;
var x=['./pages/mendian_taro/components/rightList/rightList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_28_1()
var cGJ=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oHJ=_v()
_(cGJ,oHJ)
if(_oz(z,2,e,s,gg)){oHJ.wxVkey=1
var tKJ=_v()
_(oHJ,tKJ)
if(_oz(z,3,e,s,gg)){tKJ.wxVkey=1
}
tKJ.wxXCkey=1
}
var lIJ=_v()
_(cGJ,lIJ)
if(_oz(z,4,e,s,gg)){lIJ.wxVkey=1
var eLJ=_mz(z,'skeleton',['class',5,'type',1],[],e,s,gg)
_(lIJ,eLJ)
}
var bMJ=_v()
_(cGJ,bMJ)
var oNJ=function(oPJ,xOJ,fQJ,gg){
var hSJ=_mz(z,'view',['class',11,'style',1],[],oPJ,xOJ,gg)
var oTJ=_v()
_(hSJ,oTJ)
if(_oz(z,13,oPJ,xOJ,gg)){oTJ.wxVkey=1
var oVJ=_n('view')
_rz(z,oVJ,'class',14,oPJ,xOJ,gg)
var lWJ=_v()
_(oVJ,lWJ)
if(_oz(z,15,oPJ,xOJ,gg)){lWJ.wxVkey=1
var tYJ=_mz(z,'sort',['bind:init',16,'bind:tabChange',1,'class',2,'current',3,'data-id',4,'id',5,'priceSort',6,'size',7],[],oPJ,xOJ,gg)
_(lWJ,tYJ)
}
var aXJ=_v()
_(oVJ,aXJ)
if(_oz(z,24,oPJ,xOJ,gg)){aXJ.wxVkey=1
}
lWJ.wxXCkey=1
lWJ.wxXCkey=3
aXJ.wxXCkey=1
_(oTJ,oVJ)
var eZJ=_mz(z,'scroll-view',['bind:touchend',25,'bind:touchstart',1,'bindscroll',2,'bindscrolltolower',3,'bindscrolltoupper',4,'class',5,'data-cateId',6,'data-index',7,'lowerThreshold',8,'scrollTop',9,'scrollY',10,'style',11,'upperThreshold',12],[],oPJ,xOJ,gg)
var o2J=_v()
_(eZJ,o2J)
var x3J=function(f5J,o4J,c6J,gg){
var o8J=_mz(z,'goods-item',['bind:cartUpdate',41,'bind:showKeyboard',1,'bind:showSpec',2,'binddetail',3,'class',4,'data-productinfo',5,'deliveryRange',6,'productItem',7,'skuNumItem',8,'storeStatus',9,'tipTypeCode',10],[],f5J,o4J,gg)
_(c6J,o8J)
return c6J
}
o2J.wxXCkey=4
_2z(z,39,x3J,oPJ,xOJ,gg,o2J,'productItem','index','skuId')
var b1J=_v()
_(eZJ,b1J)
if(_oz(z,52,oPJ,xOJ,gg)){b1J.wxVkey=1
var c9J=_n('no-data')
_rz(z,c9J,'showInformation',53,oPJ,xOJ,gg)
_(b1J,c9J)
}
else{b1J.wxVkey=2
var o0J=_v()
_(b1J,o0J)
if(_oz(z,54,oPJ,xOJ,gg)){o0J.wxVkey=1
var lAK=_n('mloading')
_(o0J,lAK)
}
else if(_oz(z,55,oPJ,xOJ,gg)){o0J.wxVkey=2
var aBK=_n('no-more')
_(o0J,aBK)
}
else{o0J.wxVkey=3
}
o0J.wxXCkey=1
o0J.wxXCkey=3
o0J.wxXCkey=3
}
b1J.wxXCkey=1
b1J.wxXCkey=3
b1J.wxXCkey=3
_(oTJ,eZJ)
}
var cUJ=_v()
_(hSJ,cUJ)
if(_oz(z,56,oPJ,xOJ,gg)){cUJ.wxVkey=1
var tCK=_mz(z,'no-data',['bindevent',57,'showInformation',1],[],oPJ,xOJ,gg)
_(cUJ,tCK)
}
oTJ.wxXCkey=1
oTJ.wxXCkey=3
cUJ.wxXCkey=1
cUJ.wxXCkey=3
_(fQJ,hSJ)
return fQJ
}
bMJ.wxXCkey=4
_2z(z,9,oNJ,e,s,gg,bMJ,'subCategory','subIndex','cateId')
var aJJ=_v()
_(cGJ,aJJ)
if(_oz(z,59,e,s,gg)){aJJ.wxVkey=1
}
oHJ.wxXCkey=1
lIJ.wxXCkey=1
lIJ.wxXCkey=3
aJJ.wxXCkey=1
_(r,cGJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/rightList/rightList.wxml'] = [$gwx23_XC_28, './pages/mendian_taro/components/rightList/rightList.wxml'];else __wxAppCode__['pages/mendian_taro/components/rightList/rightList.wxml'] = $gwx23_XC_28( './pages/mendian_taro/components/rightList/rightList.wxml' );
	;__wxRoute = "pages/mendian_taro/components/rightList/rightList";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/rightList/rightList.js";define("pages/mendian_taro/components/rightList/rightList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t,e,a){return e in t?Object.defineProperty(t,e,{value:a,enumerable:!0,configurable:!0,writable:!0}):t[e]=a,t}var e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var r in a)Object.prototype.hasOwnProperty.call(a,r)&&(t[r]=a[r])}return t},a=function(t){return t&&t.__esModule?t:{default:t}}(require("../../service/home")),r=require("../../utils/util"),i=require("../../model/basedata"),s=require("../../../../bases/component"),o=require("../../pages/index/ptag");new s.JDComponent({properties:{categoryList:{type:Array,value:[]},leftCurrent:{type:Number,value:0},range:{type:Boolean,value:!0},cartInfo:{type:Object,observer:function(t,e){t&&t.tinySkuInfos&&this.formatNumObj(t.tinySkuInfos)}},isShowRing:{type:Boolean,value:!1,observer:function(t,e,a){this.updateHeight()}}},data:{loading:!0,scrollEnable:!1,currentIndex:0,curChildCateId:"",showAllCategory:!1,rightItems:[],barHeight:36,dataList:{},pageNums:{},pageSize:10,isIphoneX:(0,i.getGlobalData)().systemInfo.notch,tabScrollLeft:0,sortParam:{},hasError:{},skuNums:{},specNums:{}},attached:function(){this.current=0,this.hasScrollBar={},this.arriveBottom={},this.arriveTop={},this.scrollTop={},this.platform=(0,i.getGlobalData)().systemInfo.platform;var t=this.toPx(72);this.tabBarHeight=this.toPx(88),this.leftScrollWidth=this.toPx(168);var e=(0,i.getGlobalData)().systemInfo.system;e&&e.toLowerCase().indexOf("ios 9")>-1&&this.setData({ios9ItemWidth:this.toPx(144)}),t&&this.setData({barHeight:t}),this.expSkuList=[]},ready:function(){this.offsetListView(),this.triggerEvent("ready"),this.setData({storeStatus:(0,i.getGlobalData)().storeStatus}),this.updateHeight(),this.addGoodsItemIntersectionObserver()},methods:{formatNumObj:function(t){var e={},a={};t&&Array.isArray(t)&&(t.forEach(function(t){e[t.skuId]=t;var r=t.productId;a[r]||(a[r]={list:[],skuNum:0}),a[r].list.push(t),a[r].skuNum+=t.skuNum,a[r].productId=t.productId}),this.setData({skuNums:e,specNums:a}))},initData:function(t,e,a){var r=this.data,s=r.categoryList,o=r.leftCurrent,n=[];e&&(o=0,s=a,this.current=0,this.hasScrollBar={},this.arriveBottom={},this.arriveTop={},this.scrollTop={},this.setData({leftCurrent:o,categoryList:s,currentIndex:0,dataList:{},pageNums:{}})),s.length>0&&(this.mergeCatetory(),n=this.newCatetoryList.slice(0,2),this.setData({curChildCateId:n[0].cateId,rightItems:n}),(0,i.getGlobalData)().skuId?this.getHeightSku():this.updateList())},tapLeftMenu:function(t){if(t!=this.data.leftCurrent){var e=this.data.categoryList[t],a=this.data.rightItems,r="";if(e){if(e.subCategory){if(!e.subCategory[0]||!e.subCategory[0].cateId)return;r=e.subCategory[0].cateId}else r=e.cateId;this.data.dataList[r]||this.setData({loading:!0}),this.current=this.newCatetoryList.findIndex(function(t,e){return t.cateId==r}),this.updateList();var i={leftCurrent:t,curChildCateId:r,showAllCategory:!1,tabScrollLeft:0};a=this.newCatetoryList.slice(0,this.current+2),i.rightItems=a,i.currentIndex=this.current,this.setData(i),this.hasScrollBar={},this.arriveTop[r]=!0,this.data.scrollEnable?this.arriveBottom[r]=!0:this.arriveBottom[r]=!1}}},mergeCatetory:function(){var t=[];this.data.categoryList.forEach(function(e,a){e.subCategory?e.subCategory.forEach(function(e){e.leftCurrent=a,t.push(e)}):(e.leftCurrent=a,t.push(e))}),this.newCatetoryList=t,this.setData({newCatetoryList:t})},changeItemToUpper:function(){var t=this.current;t>0&&(this.setScrollTop(0),t--,this.slideDirect="lower",this.changeItem(t,"upper"))},changeItemToLower:function(){var t=this.current;t<this.data.rightItems.length-1&&(this.setScrollTop(),t++,this.slideDirect="upper",this.changeItem(t,"lower"))},changeItem:function(t,e){var a=this.data.rightItems[t],r=a.parentCateId;0===r?r=a.cateId:void 0===r&&(r=1);var i=this.data.categoryList.findIndex(function(t){return t.cateId==r}),s=this.data.leftCurrent-i;this.current=t,this.setData({leftCurrent:i,currentIndex:t,curChildCateId:a.cateId}),this.hasScrollBar={},this.arriveTop[a.cateId]=!0,this.arriveBottom[a.cateId]=!0,this.triggerEvent("updateLeftMenuCurrent",{index:i});var o=this.data.rightItems,n=this.newCatetoryList.findIndex(function(t,e){return t.cateId==a.cateId});"lower"==e?this.current==o.length-1&&n<this.newCatetoryList.length-1&&(o.push(this.newCatetoryList[n+1]),this.setData({rightItems:o}),this.preLoadData(this.newCatetoryList[n+1])):"upper"==e&&n>0&&this.preLoadData(this.newCatetoryList[n-1]),this.secondScrollPosition(-1,s)},onScroll:function(t){var e=t.target.dataset.cateid;this.hasScrollBar[e]=!0,this.arriveTop[e]=!1,this.arriveBottom[e]=!1,this.data.listHeight-2*this.data.barHeight>t.detail.scrollHeight-t.detail.scrollTop-100&&(this.scrollTop[e]=t.detail.scrollTop,this.arriveBottom[e]=!0),t.detail.scrollTop<60&&(this.arriveTop[e]=!0)},touchStart:function(t){this.setData({startY:t.touches[0].clientY})},touchEnd:function(t){if(!(this.lastTimeStamp&&t.timeStamp-this.lastTimeStamp<600)){this.lastTimeStamp=t.timeStamp;var e=t.changedTouches[0].clientY-this.data.startY;if(e>50){if(this.hasScrollBar[this.data.curChildCateId]||(this.slideDirect="upper"),this.arriveTop[this.data.curChildCateId]&&"upper"==this.slideDirect){if(0==t.currentTarget.dataset.index)return this.triggerEvent("pageDown"),void(this.arriveBottom[this.data.curChildCateId]=!1);this.changeItemToUpper()}}else if(e<-50){if(!this.data.scrollEnable)return;if("noMore"!=this.data.pageNums[this.data.curChildCateId])return;this.hasScrollBar[this.data.curChildCateId]||(this.slideDirect="lower"),this.arriveBottom[this.data.curChildCateId]&&"lower"==this.slideDirect&&this.changeItemToLower()}}},toupper:function(t){this.slideDirect="upper",console.log("toupper ",this.slideDirect)},tolower:function(t){console.log("lower lower");var e=this.data,a=e.curChildCateId;"noMore"==e.pageNums[a]?this.slideDirect="lower":this.loadMore()},toggleCateMenu:function(){this.triggerEvent("tapToggleCateMenu"),this.setData({showAllCategory:!this.data.showAllCategory})},getHeightSku:function(){var e=this,r={skuId:(0,i.getGlobalData)().skuId,appId:(0,i.getGlobalData)().venderId,storeId:(0,i.getGlobalData)().storeId,pageNum:1,pageSize:this.data.pageSize};a.default.getProductData(r).then(function(a){var r=a.body,i=r.cid1,s=r.cid2;if(s||(s=i),r.errorCode)e.setErrorFlag(s);else{var o,n="dataList."+s,d="pageNums."+s,c="noMore";r.pageNum<r.totalPage&&(c=r.pageNum+1),e.setData((o={heightError:!1},t(o,"hasError."+s,!1),t(o,n,a.body.prodList),t(o,d,c),o)),e.$setTimeout(function(){e.addGoodsItemIntersectionObserver()},200);var h="",l=e.data.categoryList.findIndex(function(t){return t.cateId==i});e.triggerEvent("updateLeftMenuCurrent",{index:l});var u=e.newCatetoryList.findIndex(function(t){return t.cateId==s&&(h=t.cateType),t.cateId==s}),g=e.newCatetoryList.slice(0,u+2);if(e.current=u,e.arriveTop[s]=!0,e.data.scrollEnable?e.arriveBottom[s]=!0:e.arriveBottom[s]=!1,e.setData({leftCurrent:l,rightItems:g,curChildCateId:s,currentIndex:u,heightSkuCateId:s}),e.getProdNum(h,s,r),e.data.categoryList[l].subCategory){var p=e.data.categoryList[l].subCategory.findIndex(function(t){return t.cateId==s});e.secondScrollPosition(p)}u>0&&e.preLoadData(e.newCatetoryList[u-1]),u<e.newCatetoryList.length-1&&e.preLoadData(e.newCatetoryList[u+1])}e.setData({loading:!1})}).catch(function(t){console.error(t),e.setData({heightError:!0})})},updateList:function(){var e=this,r={appId:(0,i.getGlobalData)().venderId,storeId:(0,i.getGlobalData)().storeId,pageNum:1,pageSize:this.data.pageSize},s=this.current;s=s>0?s-1:0,(this.newCatetoryList?this.newCatetoryList:this.data.rightItems).slice(s,this.current+2).forEach(function(i){if(e.arriveTop[i.cateId]=!0,e.data.dataList[i.cateId]){var s,o=e.data,n=o.dataList,d=o.pageNums,c=o.prodNum,h=o.pageSize,l="dataList."+i.cateId,u="pageNums."+i.cateId,g=n[i.cateId];g.length>0&&(g=g.slice(0,10));var p=d[i.cateId];c[i.cateId]>h&&(p=2);var f="sortParam."+i.cateId+".scrollTop";return e.setData((s={},t(s,l,g),t(s,u,p),t(s,"loading",!1),t(s,f,0),s)),void e.$setTimeout(function(){e.addGoodsItemIntersectionObserver()},200)}r.cateType=i.cateType,i.parentCateId?(r.cid1=i.parentCateId,r.cid2=i.cateId):0==i.parentCateId?(r.cid1=i.cateId,r.cid2=""):1==i.cateType&&(1==i.cateId?(r.cid1=i.cateId,r.cid2=""):(r.cid1=1,r.cid2=i.cateId)),a.default.getProductData(r).then(function(a){var r=a.body;if(r.errorCode)e.setErrorFlag(i.cateId);else{var s,o="dataList."+i.cateId,n="pageNums."+i.cateId,d="noMore";r.pageNum<r.totalPage&&(d=r.pageNum+1),e.setData((s={},t(s,"hasError."+i.cateId,!1),t(s,o,a.body.prodList),t(s,n,d),s)),e.getProdNum(i.cateType,i.cateId,r),e.$setTimeout(function(){e.addGoodsItemIntersectionObserver()},200)}e.setData({loading:!1})}).catch(function(t){console.error(t),e.setErrorFlag(i.cateId)})})},loadMore:function(r){var s=this,o=this.data.categoryList[this.data.leftCurrent],n=o.cateId,d=this.data.curChildCateId;n==d&&(d="");var c=d||n,h=e({appId:(0,i.getGlobalData)().venderId,storeId:(0,i.getGlobalData)().storeId,cateType:o.cateType,cid1:n,cid2:d,skuId:"",pageNum:this.data.pageNums[this.data.curChildCateId],pageSize:this.data.pageSize},this.data.sortParam[c]);"sort"==r&&(h.pageNum=1),a.default.getProductData(h).then(function(e){var a=e.body;if(a.errorCode)s.setErrorFlag(c);else{var i,h=d||n,l=s.data.dataList[h];l="sort"==r?[]:l||[];var u="dataList."+h,g="pageNums."+h,p="noMore";a.pageNum<a.totalPage&&(p=a.pageNum+1),s.setData((i={},t(i,"hasError."+h,!1),t(i,u,l.concat(e.body.prodList)),t(i,g,p),i)),s.getProdNum(o.cateType,h,a),s.$setTimeout(function(){s.addGoodsItemIntersectionObserver()},200)}}).catch(function(t){console.error(t),s.setErrorFlag(c)})},preLoadData:function(e){var r=this;if(!this.data.dataList[e.cateId]){var s=e.parentCateId,o=e.cateId;0==s?(s=o,o=""):void 0===s&&(s=1);var n={appId:(0,i.getGlobalData)().venderId,storeId:(0,i.getGlobalData)().storeId,cateType:e.cateType,cid1:s,cid2:o,skuId:"",pageNum:1,pageSize:this.data.pageSize},d=o||s;a.default.getProductData(n).then(function(a){var i=a.body;if(i.errorCode)r.setErrorFlag(d);else{var s,o="dataList."+d,n="pageNums."+d,c="noMore";i.pageNum<i.totalPage&&(c=i.pageNum+1),r.setData((s={},t(s,"hasError."+d,!1),t(s,o,a.body.prodList),t(s,n,c),s)),r.getProdNum(e.cateType,d,i),r.$setTimeout(function(){r.addGoodsItemIntersectionObserver()},200)}}).catch(function(t){console.error(t),r.setErrorFlag(d)})}},getProdNum:function(e,a,r){var i=this,s="prodNum."+a;this.setData(t({},s,r.prodNum)),this.$setTimeout(function(){i.addGoodsItemIntersectionObserver()},200)},offsetListView:function(){var t=this,e=(0,i.getGlobalData)().systemInfo.system;if(e&&e.toLowerCase().indexOf("ios")>-1)this.setData({listHeight:(0,i.getGlobalData)().systemInfo.screenHeight-(0,i.getGlobalData)().navHeight-this.tabBarHeight});else{var a=wx.createSelectorQuery().in(this);a.select(".list-con").boundingClientRect(),a.exec(function(e){(e=e[0])&&t.setData({listHeight:e.height})})}},tabChangeCatetory:function(t){var e=t.target.dataset,a=e.index,r=e.id;if(r!=this.data.curChildCateId){this.triggerEvent("tapTabChangeCatetory",t),this.data.dataList[r]||this.setData({loading:!0}),this.current=this.newCatetoryList.findIndex(function(t){return t.cateId==r}),this.updateList();var i=this.data.rightItems,s={curChildCateId:r,showAllCategory:!1};i=this.newCatetoryList.slice(0,this.current+2),s.rightItems=i,s.currentIndex=this.current,this.setData(s),this.hasScrollBar={},this.arriveTop[r]=!0,this.arriveBottom[r]=!0,this.secondScrollPosition(a)}},secondScrollPosition:function(t,e){var a=this,r=this.data.categoryList[this.data.leftCurrent],s=0;if(-1!=e){if(r&&r.subCategory&&r.subCategory.length>3){var o=wx.createSelectorQuery().in(this);o.selectAll(".category-item").boundingClientRect(),o.exec(function(e){e=e[0];var o=0,n=((0,i.getGlobalData)().systemInfo.windowWidth-a.leftScrollWidth)/2;if(0==t)s=0;else for(var d=0;d<r.subCategory.length-1;d++)if(o+=e[d].width,d+1==t||r.subCategory[d].cateId==a.data.curChildCateId){s=d;break}o>n?a.setData({tabScrollLeft:o+e[s].width/3-n}):a.setData({tabScrollLeft:0})})}}else this.setData({tabScrollLeft:0})},hideAllCatetory:function(t){this.setData({showAllCategory:!1})},jumpDetail:(0,r.throttle)(function(t){this.triggerEvent("jumpDetail",t.detail)},300),fieldCheck:function(t,e,a,r){var i=0==e?t.detail:t,s=0==i.promotionLabels.length?0:1,o=0==i.promotionLimits.length?0:i.promotionLimits[0],n=i.stockNum<=5&&-1!=i.stockNum?"仅剩"+i.stockNum+"件":0,d=this.data.categoryList[this.data.leftCurrent];!a&&d&&d.cateName&&(a=d.cateName);var c="",h=this.newCatetoryList[this.data.currentIndex];h&&h.cateName&&(c=h.cateName),r&&this.newCatetoryList.some(function(t){return t.cateId==r&&t.cateName&&(c=t.cateName),t.cateId==r});var l=""!=i.originalPrice?i.originalPrice:0,u=i.adWord?1:0,g=i.discount?1:0,p=0==e?"_":"#";return a+p+c+p+i.skuId+p+s+p+o+p+l+p+n+p+u+p+g},updateHeight:function(){var t=(0,i.getGlobalData)().systemInfo.system;t&&t.toLowerCase().indexOf("ios")>-1&&this.setData({listHeight:(0,i.getGlobalData)().systemInfo.screenHeight-(0,i.getGlobalData)().navHeight-this.toPx(88)-(this.data.isShowRing?35:0)})},exposureProducts:function(){var t=[];this.expSkuList.forEach(function(e){if(-1==t.indexOf(e.skuId)){var a={skuid:e.skuId,price:e.jdPrice,saleinfo:e.promotionLabels,storeid:(0,i.getGlobalData)().storeId,venderid:(0,i.getGlobalData)().venderId,rec_broker:(0,i.getGlobalData)().rec_broker,source_rd:(0,i.getGlobalData)().source_rd},r=JSON.stringify(a,"    ");console.log("==============\nReport Exposure: \n"+e.prodName+" \n"+r),(0,o.addExposure)(o.EXP_PTAG.goods_exp,a),t.push(e.skuId)}else console.log("==============\nThis sku: "+e.skuId+" has reported, skip~\n==============\n")}),this.expSkuList=[]},updateArriveBottom:function(t){this.arriveBottom[this.data.curChildCateId]=t,this.setData({scrollEnable:t})},toPx:function(t){return t/750*(0,i.getGlobalData)().systemInfo.windowWidth},refresh:function(){this.triggerEvent("listRefresh")},onCartUpdate:function(t){this.triggerEvent("cartUpdate",e({},t.detail))},showKeyboard:function(){this.setData({keyboardShow:!0})},hideKeyboard:function(){this.setData({keyboardShow:!1})},tabChange:function(a){var r=this,i=a.target.dataset.id,s={};console.log("rightList tabChange: ",a.target.dataset.id),this.triggerEvent("tapSortChange",a.detail),s="default"==a.detail.sortType?{}:e({},a.detail,{scrollTop:0});var o="sortParam."+i;this.setData(t({},o,s)),this.loadMore("sort"),this.$setTimeout(function(){r.addGoodsItemIntersectionObserver()},200)},sortInit:function(t){console.log("sortInit: ",t)},setErrorFlag:function(e){this.setData(t({},"hasError."+e,!0))},setScrollTop:function(e){var a=this.data.curChildCateId;if(void 0!==this.scrollTop[a]){var r="sortParam."+a+".scrollTop";this.setData(t({},r,void 0!==e?e:this.scrollTop[a]))}},showSpec:function(t){this.triggerEvent("showSpec",t.detail)},addGoodsItemIntersectionObserver:function(){var t=this;this.intersectionObserver&&(this.intersectionObserver.disconnect(),this.intersectionObserver=void 0),this.intersectionObserver=wx.createIntersectionObserver(this,{initialRatio:0,observeAll:!0}),this.intersectionObserver.relativeToViewport({bottom:(0,i.getGlobalData)().systemInfo.notch?-142:-88}).observe(".goods-item",function(e){if(!(e.intersectionRatio<.2)){var a=e.dataset.productinfo;-1==t.expSkuList.indexOf(a)&&t.expSkuList.push(a)}})}}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/rightList/rightList.js'});require("pages/mendian_taro/components/rightList/rightList.js");$gwx23_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_29 || [];
function gz$gwx23_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'search'])
Z([[7],[3,'showClose']])
Z([[7],[3,'showSuggest']])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_29=true;
var x=['./pages/mendian_taro/components/search/search.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_29_1()
var bEK=_n('view')
_rz(z,bEK,'class',0,e,s,gg)
var oFK=_v()
_(bEK,oFK)
if(_oz(z,1,e,s,gg)){oFK.wxVkey=1
}
var xGK=_v()
_(bEK,xGK)
if(_oz(z,2,e,s,gg)){xGK.wxVkey=1
}
oFK.wxXCkey=1
xGK.wxXCkey=1
_(r,bEK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/search/search.wxml'] = [$gwx23_XC_29, './pages/mendian_taro/components/search/search.wxml'];else __wxAppCode__['pages/mendian_taro/components/search/search.wxml'] = $gwx23_XC_29( './pages/mendian_taro/components/search/search.wxml' );
	;__wxRoute = "pages/mendian_taro/components/search/search";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/search/search.js";define("pages/mendian_taro/components/search/search.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../bases/component").JDComponent)({properties:{suggestList:{type:Array,value:[]}},data:{showSuggest:!1,darkWords:"",keyWords:"",isFocus:!1},ready:function(){var t=this;this.$setTimeout(function(){t.setData({isFocus:!0})},0)},methods:{onKeyInput:function(t){var s=t.detail.value.trim();this.triggerEvent("input",{value:s}),s?this.setData({keyWords:s,showClose:!0,showSuggest:!0}):this.setData({keyWords:"",showClose:!1,showSuggest:!1})},clearInput:function(){this.setData({keyWords:"",showClose:!1,showSuggest:!1}),this.triggerEvent("input",{value:""})},onSearch:function(t){var s=this.data,e=s.keyWords,o=s.darkWords,a=!1;!e&&o&&(e=o,a=!0),e&&(this.triggerEvent("search",{value:e,isDarkWord:a,type:t,needClearSort:!0}),this.setData({keyWords:e,showSuggest:!1,showClose:!1}))},onSearchKey:function(t){this.onSearch()},onFocus:function(){this.data.keyWords&&this.setData({showClose:!0,showSuggest:!1}),this.triggerEvent("focus")},selectKey:function(t){var s=this;console.log(t.target.dataset.key);var e=t.target.dataset.key;this.setData({keyWords:e,isFocus:!1}),this.$setTimeout(function(){s.onSearch("suggest")},50)}}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/search/search.js'});require("pages/mendian_taro/components/search/search.js");$gwx23_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_30 || [];
function gz$gwx23_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'storeStatus']]])
Z([3,'showCartModal'])
Z([a,[3,'bottom-section settle-accounts '],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'cartInfo']],[3,'totalSkuNum']],[1,0]],[1,''],[1,'isCartNull']],[3,' '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'iphoneX'],[1,'']]])
Z([[2,'>'],[[6],[[7],[3,'cartInfo']],[3,'totalSkuNum']],[1,0]])
Z(z[3])
Z([[2,'>'],[[6],[[7],[3,'cartInfo']],[3,'checkedTotalNum']],[1,0]])
Z([[2,'>'],[[6],[[7],[3,'cartInfo']],[3,'totalRePrice']],[1,0]])
Z([a,[3,'bottom-section store-status '],z[2][4]])
Z([[2,'=='],[[6],[[7],[3,'cartInfo']],[3,'tipTypeCode']],[1,22]])
Z([[2,'=='],[[6],[[7],[3,'cartInfo']],[3,'tipTypeCode']],[1,1]])
Z([3,'hideModal'])
Z([3,'showModal'])
Z([[7],[3,'cartInfo']])
Z([[7],[3,'isShowModal']])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_30=true;
var x=['./pages/mendian_taro/components/settleAccounts/settleAccounts.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_30_1()
var fIK=_v()
_(r,fIK)
if(_oz(z,0,e,s,gg)){fIK.wxVkey=1
var cJK=_mz(z,'view',['catchtap',1,'class',1],[],e,s,gg)
var hKK=_v()
_(cJK,hKK)
if(_oz(z,3,e,s,gg)){hKK.wxVkey=1
}
var oLK=_v()
_(cJK,oLK)
if(_oz(z,4,e,s,gg)){oLK.wxVkey=1
var cMK=_v()
_(oLK,cMK)
if(_oz(z,5,e,s,gg)){cMK.wxVkey=1
var oNK=_v()
_(cMK,oNK)
if(_oz(z,6,e,s,gg)){oNK.wxVkey=1
}
oNK.wxXCkey=1
}
cMK.wxXCkey=1
}
else{oLK.wxVkey=2
}
hKK.wxXCkey=1
oLK.wxXCkey=1
_(fIK,cJK)
}
else{fIK.wxVkey=2
var lOK=_n('view')
_rz(z,lOK,'class',7,e,s,gg)
var aPK=_v()
_(lOK,aPK)
if(_oz(z,8,e,s,gg)){aPK.wxVkey=1
}
var tQK=_v()
_(lOK,tQK)
if(_oz(z,9,e,s,gg)){tQK.wxVkey=1
}
aPK.wxXCkey=1
tQK.wxXCkey=1
_(fIK,lOK)
}
var eRK=_mz(z,'favourable-model',['bindhideModal',10,'catchtap',1,'favourableList',2,'showModal',3],[],e,s,gg)
_(r,eRK)
fIK.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/settleAccounts/settleAccounts.wxml'] = [$gwx23_XC_30, './pages/mendian_taro/components/settleAccounts/settleAccounts.wxml'];else __wxAppCode__['pages/mendian_taro/components/settleAccounts/settleAccounts.wxml'] = $gwx23_XC_30( './pages/mendian_taro/components/settleAccounts/settleAccounts.wxml' );
	;__wxRoute = "pages/mendian_taro/components/settleAccounts/settleAccounts";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/settleAccounts/settleAccounts.js";define("pages/mendian_taro/components/settleAccounts/settleAccounts.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../utils/locationHelper"),e=require("../../utils/util"),o=function(t){return t&&t.__esModule?t:{default:t}}(require("../../utils/cartHelper")),a=require("../../model/basedata"),n=require("../../../../bases/component"),i=require("../../pages/index/ptag"),r=require("../../report/report"),s=require("../../report/constant");new n.JDComponent({properties:{cartInfo:{type:Object,value:{},observer:function(t,o,a){if(this.setData({animation:null}),t){console.log("结算条",t);var n="去结算",i=!1,r=t.tipTypeCode,s=t.totalNum,u=t.checkedTotalNum,c=t.initialDeliveryPrice,d=t.totalPrice,l=t.overWeight;if(1==r||22==r)return void this.setData({storeStatus:!0,bottomAccounts:t});s&&Number(s)>0?u&&0!=Number(u)?(n=Number(u)>99?"去结算(99+)":"去结算("+u+")",l&&Number(l)>0?(i=!0,n="已超重"+Number(l)+"kg"):Number(d)<Number(c)&&(i=!0,n="差"+(0,e.minus)(c,d)+"元起送")):(i=!0,c&&Number(c)>0&&(n=c+"元起送")):i=!0,this.setData({storeStatus:!1,bottomAccounts:t,buttonGray:i,buttonContent:n})}else this.setData({buttonGray:!0,bottomAccounts:null,buttonContent:"去结算",storeStatus:!1})}},cartLayerShow:Boolean},data:{isShowModal:!1,storeStatus:!1,buttonGray:!0,bottomHeight:{hasCartIcon:"128",noCartIcon:"100"},buttonContent:"去结算",bottomAccounts:null,isIphoneX:!1},attached:function(){this.triggerEvent("heightevent",this.data.bottomHeight)},methods:{goToWhere:(0,e.throttle)(function(){console.log("按钮置灰不可点"),this.data.buttonGray||this.goToAccounts()},500),goToAccounts:function(){(0,i.addClickPtag)(i.CLICK_PTAG.cartToSettlement);var t=(0,a.getGlobalData)(),e=t.storeId,n=t.appId;console.log((0,a.getGlobalData)());var u=this.data.bottomAccounts&&this.data.bottomAccounts.checkedTotalNum?this.data.bottomAccounts.checkedTotalNum:0,c=[],d=[],l=this.data.bottomAccounts.tinySkuInfos;l&&l.forEach(function(t){if(1==t.checkType){var e=t.skuId,o=t.skuNum,a={skuId:e.toString(),skuNum:o};c.push(e),d.push(a)}}),(0,a.jumpOtherPage)(),o.default.goAccounts({wareNum:u,storeId:e,skuInfo:d,appId:n}),r.REPORT.click({eid:s.GO_PAY,eparam:{venderid:(0,a.getGlobalData)().venderId,storeid:(0,a.getGlobalData)().storeId,skuidlist:d}})},changePlace:function(){this.openSelectAddress()},openSelectAddress:function(){var e=this;(0,t.showAddressSelectPage)().then(function(t){if(t&&t.hasOwnProperty("provinceId")){var o=t.detailAddress,a=t.fourAddress,n=void 0===a?"":a,i=t.lng,r=void 0===i?0:i,s=t.lat,u=void 0===s?0:s,c=t.provinceId,d=void 0===c?0:c,l=t.cityId,h=void 0===l?0:l,m=t.countyId,p=void 0===m?0:m,g=t.townId,b=void 0===g?0:g;e.triggerEvent("changeplace",{orderLng:r,orderLat:u,locationId:d+"-"+h+"-"+p+"-"+b,addressText:o||n})}})},showModal:function(){this.setData({isShowModal:!0})},hideModal:function(){this.setData({isShowModal:!1})},showCartModal:function(){this.data.bottomAccounts&&this.data.bottomAccounts.totalSkuNum>0&&this.triggerEvent("showCartModal")},animate2:function(){var t=this;if(!this.data.animation){var e=wx.createAnimation({transformOrigin:"50% 50%",duration:100,timingFunction:"ease",delay:0});e.rotate(30).step().rotate(-30).step().rotate(0).step();var o=wx.createAnimation({transformOrigin:"50% 50%",duration:50,timingFunction:"ease",delay:0});o.scale(.5).step().scale(1).step();var a={cartAnimation:e.export(),numAnimation:o.export()};this.setData({animation:a}),this.$setTimeout(function(){t.data.animation&&t.setData({animation:null})},200)}}}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/settleAccounts/settleAccounts.js'});require("pages/mendian_taro/components/settleAccounts/settleAccounts.js");$gwx23_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_31 || [];
function gz$gwx23_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[7],[3,'type']],[1,'index']])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_31=true;
var x=['./pages/mendian_taro/components/skeleton/skeleton.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_31_1()
var oTK=_v()
_(r,oTK)
if(_oz(z,0,e,s,gg)){oTK.wxVkey=1
}
oTK.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/skeleton/skeleton.wxml'] = [$gwx23_XC_31, './pages/mendian_taro/components/skeleton/skeleton.wxml'];else __wxAppCode__['pages/mendian_taro/components/skeleton/skeleton.wxml'] = $gwx23_XC_31( './pages/mendian_taro/components/skeleton/skeleton.wxml' );
	;__wxRoute = "pages/mendian_taro/components/skeleton/skeleton";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/skeleton/skeleton.js";define("pages/mendian_taro/components/skeleton/skeleton.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../bases/component").JDComponent)({properties:{type:{type:String,value:"index"}},data:{},attached:function(){},ready:function(){},methods:{}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/skeleton/skeleton.js'});require("pages/mendian_taro/components/skeleton/skeleton.js");$gwx23_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_32 || [];
function gz$gwx23_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'tabs']])
Z([3,'index'])
Z([3,'tabChange'])
Z([a,[3,'item '],[[2,'?:'],[[2,'=='],[[7],[3,'index']],[[7],[3,'current']]],[1,'active'],[1,'']]])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'type']])
Z([a,[3,' '],[[2,'!='],[[7],[3,'pageType']],[1,'index']]])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_32=true;
var x=['./pages/mendian_taro/components/sort/sort.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_32_1()
var oVK=_v()
_(r,oVK)
var fWK=function(hYK,cXK,oZK,gg){
var o2K=_mz(z,'view',['catchtap',2,'class',1,'data-index',2,'data-type',3],[],hYK,cXK,gg)
var l3K=_v()
_(o2K,l3K)
if(_oz(z,6,hYK,cXK,gg)){l3K.wxVkey=1
}
l3K.wxXCkey=1
_(oZK,o2K)
return oZK
}
oVK.wxXCkey=2
_2z(z,0,fWK,e,s,gg,oVK,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/sort/sort.wxml'] = [$gwx23_XC_32, './pages/mendian_taro/components/sort/sort.wxml'];else __wxAppCode__['pages/mendian_taro/components/sort/sort.wxml'] = $gwx23_XC_32( './pages/mendian_taro/components/sort/sort.wxml' );
	;__wxRoute = "pages/mendian_taro/components/sort/sort";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/sort/sort.js";define("pages/mendian_taro/components/sort/sort.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../utils/util");new(require("../../../../bases/component").JDComponent)({properties:{id:String,current:{type:Number,value:0},priceSort:{type:String,value:""},size:{type:String,value:""}},data:{tabs:[{type:"default",name:"综合"},{type:"sales",name:"销量"},{type:"price",name:"价格"}]},attached:function(){this.triggerEvent("init",{id:this.data.id})},methods:{tabChange:(0,t.throttle)(function(t){var e=t.currentTarget.dataset,r=e.index,a=e.type,i=this.data.priceSort,n="desc";if("price"==a)n=i="asc"==i?"desc":"asc";else if(i="",n="desc",this.data.current==r)return;this.setData({current:r,priceSort:i}),this.triggerEvent("tabChange",{sortType:a,sortRule:n,current:r})},300)}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/sort/sort.js'});require("pages/mendian_taro/components/sort/sort.js");$gwx23_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_33 || [];
function gz$gwx23_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'afterClose'])
Z([3,'afterShow'])
Z([1,true])
Z([3,'specModal'])
Z([[7],[3,'showModal']])
Z([1,1003])
Z([3,'specModalContainer'])
Z([3,'imageWrap'])
Z([[2,'?:'],[[2,'=='],[[7],[3,'stockState']],[1,0]],[1,'opacity'],[1,'']])
Z([[6],[[7],[3,'baseInfo']],[3,'imgUrl']])
Z([[2,'=='],[[7],[3,'stockState']],[1,0]])
Z([[2,'&&'],[[2,'||'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!='],[[7],[3,'availableNum']],[[2,'-'],[1,1]]],[[2,'!='],[[7],[3,'availableNum']],[1,0]]],[[2,'<='],[[7],[3,'availableNum']],[1,5]]],[[2,'=='],[[7],[3,'stockState']],[1,1]]],[[7],[3,'limitNum']]],[[2,'=='],[[7],[3,'state']],[1,1]]])
Z([3,'scrollWrap'])
Z(z[2])
Z([3,'groupindex'])
Z([[7],[3,'colorSizeMoreList']])
Z(z[14])
Z([[2,'=='],[[6],[[7],[3,'selected']],[[7],[3,'groupindex']]],[1,null]])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'stockState']],[1,1]],[[2,'=='],[[7],[3,'state']],[1,1]]],[[7],[3,'limitDesc']]])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_33=true;
var x=['./pages/mendian_taro/components/specModal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_33_1()
var t5K=_mz(z,'PopupPro',['bindafterClose',0,'bindafterShow',1,'closable',1,'id',2,'visible',3,'zIndex',4],[],e,s,gg)
var e6K=_n('view')
_rz(z,e6K,'class',6,e,s,gg)
var b7K=_n('view')
_rz(z,b7K,'class',7,e,s,gg)
var o0K=_mz(z,'ImagePro',['class',8,'src',1],[],e,s,gg)
_(b7K,o0K)
var o8K=_v()
_(b7K,o8K)
if(_oz(z,10,e,s,gg)){o8K.wxVkey=1
}
var x9K=_v()
_(b7K,x9K)
if(_oz(z,11,e,s,gg)){x9K.wxVkey=1
}
o8K.wxXCkey=1
x9K.wxXCkey=1
_(e6K,b7K)
var fAL=_mz(z,'scroll-view',['class',12,'scrollY',1],[],e,s,gg)
var hCL=_v()
_(fAL,hCL)
var oDL=function(oFL,cEL,lGL,gg){
var tIL=_v()
_(lGL,tIL)
if(_oz(z,17,oFL,cEL,gg)){tIL.wxVkey=1
}
tIL.wxXCkey=1
return lGL
}
hCL.wxXCkey=2
_2z(z,15,oDL,e,s,gg,hCL,'item','groupindex','groupindex')
var cBL=_v()
_(fAL,cBL)
if(_oz(z,18,e,s,gg)){cBL.wxVkey=1
}
cBL.wxXCkey=1
_(e6K,fAL)
_(t5K,e6K)
_(r,t5K)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/specModal/index.wxml'] = [$gwx23_XC_33, './pages/mendian_taro/components/specModal/index.wxml'];else __wxAppCode__['pages/mendian_taro/components/specModal/index.wxml'] = $gwx23_XC_33( './pages/mendian_taro/components/specModal/index.wxml' );
	;__wxRoute = "pages/mendian_taro/components/specModal/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/specModal/index.js";define("pages/mendian_taro/components/specModal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){return t&&t.__esModule?t:{default:t}}function a(t){if(Array.isArray(t)){for(var a=0,e=Array(t.length);a<t.length;a++)e[a]=t[a];return e}return Array.from(t)}var e=Object.assign||function(t){for(var a=1;a<arguments.length;a++){var e=arguments[a];for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&(t[i]=e[i])}return t},i=require("../../../../bases/component"),s=t(require("../../service/item")),o=t(require("../../service/cartLayer")),r=require("./format"),n=require("./flatten"),u=require("../../model/basedata"),l=t(require("../../../../common/wxcontext.js"));new i.JDComponent({externalClasses:["out-class"],properties:{data:{type:Object,observer:function(t){this.data.initFlag&&(this.formatFirstData(t),this.setData({initFlag:!1}))}},showSpecModal:{type:Boolean,observer:function(t){this.cartCrtl=null,t&&this.getCartInfo(),this.setData({showModal:t}),this.data.showSpecModal=!t}},query:{type:Object,observer:function(t){var a=this;t.skuId&&(this.data.data&&this.data.data!=={}||(this.setData({initFlag:!0}),this.getSpecData().then(function(){a.setData({initFlag:!1})})))}},resetOnClose:{type:Boolean,value:!1}},data:{initFlag:!0,selected:[],showModal:!1,baseInfo:{},state:1,stockState:1,availableNum:-1,limitNum:null,limitDesc:null,colorSizeMoreList:[],cartNum:1,addDisabled:!1,reduceDisabled:!0,confirmDisabled:!1,cartCanAdd:!0},attached:function(){this.max=200,this.min=1,this.stockoutList={},this.lastSelectGroupIndex=-1,this.maxCartNum={},this.tinySkuInfos=null,this.skuInfoMap={},this.cartCrtl=null},methods:{getCartParams:function(){var t=(0,u.getGlobalData)(),a=t.appId,e=t.storeId,i=t.cartUUId,s=t.locationId,o=t.orderLat;return{appId:a,storeId:e,uuid:i,locationId:s,orderLng:t.orderLng,orderLat:o,detailFlag:"0",skuOperList:[{skuId:this.data.query.skuId,skuNum:this.data.cartNum}]}},getModifuCartParams:function(){var t=this.skuInfoMap[this.data.query.skuId],a=this.getCartParams();return t?(Object.assign(a.skuOperList[0],{skuUuid:t.skuUuid,skuNum:t.skuNum+this.data.cartNum}),a):a},getCartInfo:function(){var t=this;o.default.getCart(this.getCartParams()).then(function(a){var e=a.body,i=e.tinySkuInfos,s=t.max;if(t.skuInfoMap={},Array.isArray(i)){t.setData({cartCanAdd:!(1===e.tipTypeCode||22===e.tipTypeCode)});for(var o=0;o<i.length;o++){var r=i[o].skuId;r.toString()===t.data.query.skuId&&i[o].maxCartNum&&(s=i[o].maxCartNum),t.skuInfoMap[r]=i[o],t.maxCartNum[r]=i[o].maxCartNum}t.max=s}t.cartCrtl&&t.cartCrtl(),t.cartCrtl=!0}).catch(function(a){console.error(a),t.cartCrtl&&t.cartCrtl(),t.cartCrtl=!0})},getSpecData:function(){var t=this,a=this.data.query.skuId;return a?s.default.getWareGetAttrs(a).then(function(a){a.body&&(console.log("specData:",a.body),t.data.initFlag?t.formatFirstData(a.body):t.formatData(a.body))}).catch(function(){}):Promise.reject({message:"no skuId"})},specClickHandle:function(t){var a=this,e=this.data,i=e.colorSizeMoreList,s=e.selected,o=t.currentTarget.dataset,r=o.groupindex,u=o.index;0===o.stock&&this.triggerEvent("clickStockoutSpec",{sku:this.data.query.skuId,cartNum:this.data.cartNum});var l=parseInt(r),c=parseInt(u),d=i[l].buttons[c].selected,h=i[l];"selected"===d?(h.buttons[s[l]].selected="",s[l]=null):(null!==s[l]&&(h.buttons[s[l]].selected=""),h.buttons[c].selected="selected",s[l]=c),this.setData({selected:s,colorSizeMoreList:this.calcSpecDisabled(i,s)});for(var m=[],f=0;f<s.length;f++)null!==s[f]&&m.push(i[f].buttons[s[f]].skuList);if(s.includes(null))if(1===s.filter(function(t){return null===t}).length){var v=s.findIndex(function(t){return null===t});this.lastSelectGroupIndex!==v&&(this.resetStock(),this.lastSelectGroupIndex=v),this.setStockInfo((0,n.flatten)(m).join(","),!0)}else this.resetStock();else{var g=void 0,I=this.data.stockState;if(this.groupLength<=0)wx.showToast({title:"系统繁忙，请稍后再试",icon:"none",duration:3e3}),console.warn("colorSizeMoreList数据异常，长度小于1");else if(g=1===this.groupLength?i[0].buttons[s[0]].skuList.join(""):this.getSku(m),this.data.query.skuId=g,this.getSpecData(),this.max=this.maxCartNum[g]||this.max,this.triggerEvent("changeSpec",{sku:g,cartNum:1}),this.lastSelectGroupIndex===r){var b=this.stockoutList[g];if(!b)return;var k=b.stockState,N=b.availableNum;I=0===N||0===k?0:1,this.setData({availableNum:N,stockState:I},function(){a.showModifyNumCtrl(a.min,!0)})}else this.resetStock(),this.setStockInfo(g,!1).then(function(){var t=a.stockoutList[g];if(t){var e=t.stockState,i=t.availableNum;I=0===i||0===e?0:1,a.setData({availableNum:i,stockState:I},function(){a.showModifyNumCtrl(a.min,!0)})}})}},getSku:function(t){var e=[].concat(a(t)),i=e.shift(),s=e.shift(),o=this.getInsertSection(i,s);return 0===e.length?o[0]:this.getSku(e.unshift(o))},setStockInfo:function(t,e){var i=this;return!e&&this.setData({confirmDisabled:!0}),s.default.getWareBatchStoreNum(this.data.query.skuId,t).then(function(t){var s=t.body;if(i.stockoutList=s,e){for(var o=[].concat(a(i.data.colorSizeMoreList)),r=i.data.selected.findIndex(function(t){return null===t}),n=o[r>=0?r:0].buttons,u=0;u<n.length;u++){var l=n[u].skuList;"disabled"!==n[u].disabled&&(n[u].stock=l.some(function(t){if(!s[t])return!1;var a=s[t],e=a.stockState;return 0!==a.availableNum&&0!==e})?1:0)}i.setData({colorSizeMoreList:o})}i.setData({confirmDisabled:!1})}).catch(function(){i.setData({confirmDisabled:!1})})},confirmValidate:function(){var t=this.skuInfoMap[this.data.query.skuId],a=(t?t.skuNum:0)+1,e=this.data.selected.findIndex(function(t){return null===t});return e>-1?(wx.showToast({title:"请选择"+this.data.colorSizeTitleMap[this.data.colorSizeMoreList[e].title],icon:"none",duration:2e3}),!1):"0"==this.data.baseInfo.state?(this.toast.show({icon:this.toast.ICON.ERROR,content:"加入失败，该商品暂无报价"}),!1):-1!=this.data.availableNum&&a>this.data.availableNum?(this.toast.show({icon:this.toast.ICON.ERROR,content:"加入失败，该商品库存不足",duration:3e3}),!1):null!=this.data.limitNum&&a>this.data.limitNum?(this.toast.show({icon:this.toast.ICON.ERROR,content:"加入失败，超过限购数量",duration:3e3}),!1):!(a>this.max)||(this.toast.show({icon:this.toast.ICON.ERROR,content:"加入失败，该商品一次最多可以购买 "+this.max+" 件",duration:3e3}),!1)},confirmHandle:function(){var t=this;if(this.confirmValidate()){this.setData({confirmDisabled:!0});var a=o.default.getAddData,e=this.getCartParams();this.skuInfoMap[this.data.query.skuId]&&(a=o.default.updateCartNum,e=this.getModifuCartParams()),a(e).then(function(a){var e=a.body.tinySkuInfos;t.setData({confirmDisabled:!1,showModal:!1});for(var i=0;i<e.length;i++)e[i].skuId.toString()===t.data.query.skuId&&e[i].maxCartNum&&(t.max=e[i].maxCartNum),t.maxCartNum[e[i].skuId]=e[i].maxCartNum;l.default.JD.events.trigger("cartrefresh"),t.triggerEvent("addCartSuccess",{sku:t.data.query.skuId,skuNum:t.data.cartNum,maxCartNum:t.maxCartNum[t.data.query.skuId],spec:t.data.selected.map(function(a,e){return t.data.colorSizeMoreList[e].buttons[a]})})}).catch(function(a){var e=a.error,i=a.msg;console.warn("加车失败："+e),wx.showToast({title:i||"加入购物车失败",icon:"none",duration:2e3}),t.setData({confirmDisabled:!1})})}},reduceHandle:function(){this.showModifyNumCtrl(this.data.cartNum-1)},addHandle:function(){this.showModifyNumCtrl(this.data.cartNum+1)},inputHandle:function(t){var a=t.detail.value,e=parseInt(a);this.showModifyNumCtrl(e)},waitForCartData:function(){var t=this;return!0===this.cartCrtl?Promise.resolve():new Promise(function(a){t.cartCrtl=a})},showModifyNumCtrl:function(t,a){var e=this;this.waitForCartData().then(function(){var i=t||e.data.cartNum,s=e.skuInfoMap[e.data.query.skuId],o=s?s.skuNum:0,r={reduceDisabled:!1,addDisabled:!1,cartNum:i};if(0==e.data.baseInfo.stockState||0==e.data.baseInfo.state)r.reduceDisabled=!0,r.addDisabled=!0;else if(a)r.reduceDisabled=!0,r.addDisabled=!1;else{if(-1!=e.data.availableNum&&i>e.data.availableNum-o){r.addDisabled=!0,r.cartNum=e.data.availableNum-o;var n="";n=o>0?o>=e.data.availableNum?"库存紧张，已加车 "+o+" 件，不能再购买了哦":"库存紧张，已加车 "+o+" 件，最多还能买 "+(e.data.availableNum-o)+" 件哦":"库存紧张，最多只能买 "+e.data.availableNum+" 件哦！",e.toast.show({icon:e.toast.ICON.ERROR,content:n,duration:3e3})}else if(null!=e.data.limitNum&&i>e.data.limitNum-o){r.addDisabled=!0,r.cartNum=e.data.limitNum-o;var u="";u=o>0?o>=e.data.limitNum?"商品限购中，已加车 "+o+" 件，不能再购买了哦":"商品限购中，已加车 "+o+" 件，最多还能买 "+(e.data.limitNum-o)+" 件哦":"商品限购中，最多只能买 "+e.data.limitNum+" 件哦！",e.toast.show({icon:e.toast.ICON.ERROR,content:u,duration:3e3})}else i>e.max&&(r.addDisabled=!0,r.cartNum=e.max,e.toast.show({icon:e.toast.ICON.ERROR,content:"商品最多只能买 "+e.max+" 件哦！"}));r.cartNum-e.min<=0&&(r.reduceDisabled=!0,r.cartNum=e.min)}e.setData(r)})},afterShow:function(){this.triggerEvent("afterShow")},afterClose:function(){this.data.resetOnClose&&this.setData({cartNum:1,addDisabled:!1,reduceDisabled:!0}),this.triggerEvent("afterClose",{cartNum:this.data.cartNum,sku:this.data.query.skuId})},resetStock:function(){for(var t=this.data.colorSizeMoreList,a=0;a<t.length;a++)for(var e=t[a].buttons,i=0;i<e.length;i++)e[i].stock=1;this.setData({colorSizeMoreList:t})},formatData:function(t){var a=(0,r.format)(t.baseInfo);this.setData({limitNum:t.limitPromotionInfo&&t.limitPromotionInfo.limitNum?t.limitPromotionInfo.limitNum:null,limitDesc:t.limitPromotionInfo&&t.limitPromotionInfo.purchasingInfo?t.limitPromotionInfo.purchasingInfo:null}),this.setData({baseInfo:a,availableNum:parseInt(a.availableNum),state:a.state,stockState:a.stockState})},formatFirstData:function(t){var a=(0,r.format)(t.baseInfo),e=t.colorSizeMoreList;if(1===(e=t.colorSizeMoreList?this.formatSpecData(t.colorSizeMoreList,this.data.query.skuId):[]).length){var i=[];i=e[0].buttons.map(function(t){return t.skuList}),i=(0,n.flatten)(i),this.setStockInfo(i.join(","),!0)}this.setData({limitNum:t.limitPromotionInfo&&t.limitPromotionInfo.limitNum?t.limitPromotionInfo.limitNum:null,limitDesc:t.limitPromotionInfo&&t.limitPromotionInfo.purchasingInfo?t.limitPromotionInfo.purchasingInfo:null}),this.setData({baseInfo:a,availableNum:parseInt(a.availableNum),state:a.state,stockState:a.stockState,colorSizeMoreList:e,colorSizeTitleMap:t.colorSizeTitleMap}),this.groupLength=this.data.colorSizeMoreList.length},formatSpecData:function(t,i){for(var s=this,o=[].concat(a(t)),r=[],n=0;n<o.length;n++){for(var u=o[n].buttons,l=0;l<u.length;l++)!function(t){var a=u[t].skuList;u[t].selected=a.some(function(a){return a===i&&(r.push(t),s.setData({selected:r}),!0)})?"selected":""}(l);o[n]=e({},o[n],{buttons:u})}return this.calcSpecDisabled(o,r)},calcSpecDisabled:function(t,i){for(var s=this,o=[].concat(a(t)),r=function(t,a){for(var e=a.buttons,i=0;i<e.length;i++){var o=e[i];s.getInsertSection(t,o.skuList).length>0?o.disabled="":(o.disabled="disabled",o.stock=1)}return a},n=function(t){for(var a=t.buttons,e=0;e<a.length;e++)a[e].disabled=""},u=0;u<i.length-1;u++)if(null!==i[u])for(var l=o[u].buttons[i[u]].skuList,c=u+1;c<i.length;c++)o[c]=e({},o[c],r(l,o[c]));else for(var d=u+1;d<i.length;d++)n(o[d]);for(var h=i.length-1;h>0;h--)if(null!==i[h])for(var m=o[h].buttons[i[h]].skuList,f=h-1;f>=0;f--)o[f]=e({},o[f],r(m,o[f]));else for(var v=h-1;v>=0;v--)n(o[v]);return o},getInsertSection:function(t,a){var e=[];if(t&&a&&t.length>0&&a.length>0){if(!(t.length>=a.length))return this.getInsertSection(a,t);for(var i=[],s=0;s<t.length;s++)i[t[s]]=1;for(var o=0;o<a.length;o++)void 0!==i[a[o]]&&e.push(a[o])}return e}}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/specModal/index.js'});require("pages/mendian_taro/components/specModal/index.js");$gwx23_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_34 || [];
function gz$gwx23_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeButton'])
Z([3,'store-rest'])
Z([3,'storeList'])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_34=true;
var x=['./pages/mendian_taro/components/storeLayer/storeLayer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_34_1()
var bKL=_mz(z,'view',['catchtap',0,'class',1],[],e,s,gg)
var oLL=_n('storeTip-comp')
_rz(z,oLL,'showInformation',2,e,s,gg)
_(bKL,oLL)
_(r,bKL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/storeLayer/storeLayer.wxml'] = [$gwx23_XC_34, './pages/mendian_taro/components/storeLayer/storeLayer.wxml'];else __wxAppCode__['pages/mendian_taro/components/storeLayer/storeLayer.wxml'] = $gwx23_XC_34( './pages/mendian_taro/components/storeLayer/storeLayer.wxml' );
	;__wxRoute = "pages/mendian_taro/components/storeLayer/storeLayer";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/storeLayer/storeLayer.js";define("pages/mendian_taro/components/storeLayer/storeLayer.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../bases/component").JDComponent)({methods:{closeButton:function(){this.triggerEvent("close")}}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/storeLayer/storeLayer.js'});require("pages/mendian_taro/components/storeLayer/storeLayer.js");$gwx23_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_35 || [];
function gz$gwx23_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'store-show'])
Z([[2,'=='],[[6],[[7],[3,'receiveKey']],[3,'type']],[1,0]])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'receiveKey']],[3,'type']],[1,1]],[[2,'=='],[[6],[[7],[3,'receiveKey']],[3,'type']],[1,2]]])
Z([[2,'=='],[[6],[[7],[3,'receiveKey']],[3,'type']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_35=true;
var x=['./pages/mendian_taro/components/storeTip/storeTip.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_35_1()
var oNL=_n('view')
_rz(z,oNL,'class',0,e,s,gg)
var fOL=_v()
_(oNL,fOL)
if(_oz(z,1,e,s,gg)){fOL.wxVkey=1
}
var cPL=_v()
_(oNL,cPL)
if(_oz(z,2,e,s,gg)){cPL.wxVkey=1
}
var hQL=_v()
_(oNL,hQL)
if(_oz(z,3,e,s,gg)){hQL.wxVkey=1
}
fOL.wxXCkey=1
cPL.wxXCkey=1
hQL.wxXCkey=1
_(r,oNL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/storeTip/storeTip.wxml'] = [$gwx23_XC_35, './pages/mendian_taro/components/storeTip/storeTip.wxml'];else __wxAppCode__['pages/mendian_taro/components/storeTip/storeTip.wxml'] = $gwx23_XC_35( './pages/mendian_taro/components/storeTip/storeTip.wxml' );
	;__wxRoute = "pages/mendian_taro/components/storeTip/storeTip";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/storeTip/storeTip.js";define("pages/mendian_taro/components/storeTip/storeTip.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../utils/biz"),e=require("../../../../bases/component"),i=require("../../utils/util");new e.JDComponent({properties:{showInformation:String},data:{receiveKey:"",noStore:{src:(0,i.isJingXi)()?"https://img10.360buyimg.com/img/s308x308_jfs/t1/159902/17/17169/18448/606e6d63Ef402283e/1083eef651928eda.png":"https://storage.360buyimg.com/static-common/daojia/store_stop.png",word:"门店不存在或已关闭",tip:"看看别的门店吧",type:0},netless:{src:(0,i.isJingXi)()?"https://img10.360buyimg.com/img/s308x308_jfs/t1/161911/17/17061/23515/606e6d5fE88663c82/78ee718e02ceb382.png":"//img12.360buyimg.com/img/s308x308_jfs/t1/119970/34/12833/10253/5f633ae4Ec13a4def/011f2a80497dc745.png",tip:"网络走失了，刷新试试",button:"刷新",type:1},classless:{src:(0,i.isJingXi)()?"https://img10.360buyimg.com/img/s308x308_jfs/t1/161911/17/17061/23515/606e6d5fE88663c82/78ee718e02ceb382.png":"//img12.360buyimg.com/img/s308x308_jfs/t1/119970/34/12833/10253/5f633ae4Ec13a4def/011f2a80497dc745.png",tip:"服务器繁忙，请稍后再试",button:"刷新",type:1},noGood:{src:(0,i.isJingXi)()?"https://img10.360buyimg.com/img/s308x308_jfs/t1/159902/17/17169/18448/606e6d63Ef402283e/1083eef651928eda.png":"https://storage.360buyimg.com/static-common/daojia/store_stop.png",tip:"店内暂无商品",type:2},noResult:{src:(0,i.isJingXi)()?"https://img10.360buyimg.com/img/s308x308_jfs/t1/159902/17/17169/18448/606e6d63Ef402283e/1083eef651928eda.png":"https://storage.360buyimg.com/static-common/daojia/store_stop.png",tip:"没有找到符合的商品",type:2},storeList:{src:(0,i.isJingXi)()?"https://img12.360buyimg.com/img/s308x308_jfs/t1/175884/4/2574/15922/606e6d63E6a666285/3a1a2093f62c1020.png":"https://storage.360buyimg.com/static-common/daojia/store_picture.png",word:"门店休息中",tip:"暂不接受新的订单哦",type:0,rest:!0}},methods:{childButton:function(){this.triggerEvent("event")}},attached:function(){var e=this.properties.showInformation;this.setData({receiveKey:this.data[e]}),t.bizHelper.exceptionReport(t.bizHelper.excIds.errorPage,{message:"type: "+e})}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/storeTip/storeTip.js'});require("pages/mendian_taro/components/storeTip/storeTip.js");$gwx23_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_36 || [];
function gz$gwx23_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[7],[3,'infoNetStatus']],[1,false]])
Z([3,'store-close'])
Z([[7],[3,'netlessStatus']])
Z([3,'refreshBaseInfo'])
Z([3,'netless'])
Z([[7],[3,'noStoreStatus']])
Z([3,'noStore'])
Z([[2,'!'],[[7],[3,'noStoreStatus']]])
Z([3,'goBack'])
Z([3,'getnavinfo'])
Z(z[8])
Z([[7],[3,'customNavbarData']])
Z([[2,'&&'],[[2,'=='],[[7],[3,'infoNetLoad']],[1,true]],[[2,'=='],[[7],[3,'showContent']],[1,true]]])
Z(z[12])
Z([[2,'||'],[[2,'||'],[[2,'&&'],[[2,'=='],[[7],[3,'infoNetStatus']],[1,true]],[[2,'=='],[[6],[[7],[3,'baseInfoData']],[3,'status']],[1,1]]],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'baseInfoData']],[3,'status']],[1,4]],[[2,'=='],[[7],[3,'infoNetStatus']],[1,true]]]],[[2,'=='],[[7],[3,'infoNetStatus']],[1,true]]])
Z([a,[3,'product-whole '],[[2,'?:'],[[7],[3,'isCouponScroll']],[1,'page-noscroll'],[1,'']]])
Z([a,[3,'padding-top:'],[[7],[3,'navHeight']],[3,'px']])
Z([3,'touchEndPage'])
Z([3,'touchStartPage'])
Z([3,'product-global'])
Z([a,[3,'transform:'],[[2,'?:'],[[2,'=='],[[7],[3,'slideDirect']],[1,'up']],[[2,'+'],[[2,'+'],[1,'translateY(-'],[[2,'+'],[[7],[3,'headHeight']],[[7],[3,'headMagin']]]],[1,'px)']],[1,'translateY(0)']]])
Z([3,'touchMovePage'])
Z([3,'headHeight'])
Z([3,'addressError'])
Z([3,'onLocationClick'])
Z([3,'updateAddressHandler'])
Z([3,'location'])
Z([[7],[3,'baseInfoData']])
Z([3,'showCouponBase'])
Z([3,'storeToggle'])
Z([3,'product-title'])
Z([[7],[3,'hasAddressError']])
Z([3,'baseInfo'])
Z([[7],[3,'infoNetLoad']])
Z([3,'product-good'])
Z([a,[3,'height: calc(100vh - '],z[16][2],[3,'px);']])
Z(z[28])
Z(z[21])
Z([3,'tabChange'])
Z([[7],[3,'currentTab']])
Z([[2,'&&'],[[2,'=='],[[7],[3,'slideDirect']],[1,'up']],[[2,'||'],[[2,'>'],[[6],[[6],[[7],[3,'baseInfoData']],[3,'promotion']],[3,'length']],[1,0]],[[2,'>'],[[6],[[6],[[7],[3,'baseInfoData']],[3,'coupon']],[3,'length']],[1,0]]]])
Z([a,[3,'product-list '],[[2,'?:'],[[2,'=='],[[7],[3,'currentTab']],[1,0]],[1,''],[1,'hide']],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'=='],[[7],[3,'slideDirect']],[1,'up']],[[2,'=='],[[6],[[7],[3,'baseInfoData']],[3,'isClose']],[1,1]]],[1,'pt70'],[1,'']]])
Z([a,[3,'height:calc(100vh - 88rpx - '],z[16][2],z[35][3]])
Z([[7],[3,'categoryError']])
Z(z[3])
Z([3,'classless'])
Z([[2,'&&'],[[7],[3,'catetoryLoaded']],[[2,'=='],[[6],[[7],[3,'categoryList']],[3,'length']],[1,0]]])
Z([3,'noGood'])
Z([[2,'&&'],[[2,'=='],[[7],[3,'slideDirect']],[1,'up']],[[2,'=='],[[6],[[7],[3,'baseInfoData']],[3,'isClose']],[1,1]]])
Z([3,'slideDown'])
Z([3,'tapLeftMenu'])
Z([[7],[3,'categoryList']])
Z([3,'leftMenu'])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'baseInfoData']],[3,'isClose']],[1,'1']],[[6],[[7],[3,'baseInfoData']],[3,'closeStoreInfo']]])
Z([[2,'!'],[[7],[3,'catetoryLoaded']]])
Z([3,'index'])
Z([3,'onCartUpdate'])
Z([3,'onJumpDetail'])
Z(z[3])
Z(z[49])
Z([3,'rightListReady'])
Z([3,'showSpec'])
Z([3,'onTapSortChange'])
Z([3,'onTapTabChangeCatetory'])
Z([3,'onTapToggleCateMenu'])
Z([3,'updateLeftMenuCurrent'])
Z([[7],[3,'cartInfo']])
Z(z[51])
Z([3,'rightList'])
Z(z[53])
Z([1,0])
Z([[2,'=='],[[7],[3,'currentTab']],[1,1]])
Z([3,'dotDownEnd'])
Z([3,'cartDot'])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'baseInfoData']],[3,'status']],[1,4]],[[2,'=='],[[7],[3,'storeRest']],[1,true]]])
Z([3,'closeLayer'])
Z([[2,'&&'],[[2,'=='],[[7],[3,'currentTab']],[1,0]],[[2,'=='],[[7],[3,'infoNetStatus']],[1,true]]])
Z([3,'heightevent'])
Z([3,'initAddress'])
Z([3,'changePlace'])
Z([3,'bottomShow'])
Z([[7],[3,'bottomData']])
Z([3,'bottom-tab'])
Z([3,'layerCloseBase'])
Z([3,'couponMoreExpScroll'])
Z([1,true])
Z([3,'couponBaseLayer'])
Z([3,'layer-count'])
Z([[2,'=='],[[7],[3,'couponBaseStatus']],[1,true]])
Z([3,'getCouponDataBase'])
Z(z[83])
Z([3,'couponBase'])
Z([3,'basemore'])
Z([[2,'&&'],[[7],[3,'infoNetStatus']],[[2,'!='],[[7],[3,'currentTab']],[1,1]]])
Z(z[78])
Z(z[79])
Z(z[56])
Z(z[66])
Z([3,'carts'])
Z([3,'addCartSuccess'])
Z([[7],[3,'query']])
Z([3,'true'])
Z([[7],[3,'showSpecModal']])
Z([[2,'=='],[[7],[3,'closeStatus']],[1,true]])
Z(z[6])
Z([3,'addressLayer'])
Z([[7],[3,'loginLayerData']])
Z([3,'newCouponLayer'])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_36=true;
var x=['./pages/mendian_taro/pages/index/index.wxml','../../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_36_1()
var cSL=e_[x[0]].i
var oTL=_v()
_(r,oTL)
if(_oz(z,0,e,s,gg)){oTL.wxVkey=1
var eXL=_n('view')
_rz(z,eXL,'class',1,e,s,gg)
var bYL=_v()
_(eXL,bYL)
if(_oz(z,2,e,s,gg)){bYL.wxVkey=1
var x1L=_mz(z,'storeTip-comp',['bind:event',3,'showInformation',1],[],e,s,gg)
_(bYL,x1L)
}
var oZL=_v()
_(eXL,oZL)
if(_oz(z,5,e,s,gg)){oZL.wxVkey=1
var o2L=_n('storeTip-comp')
_rz(z,o2L,'showInformation',6,e,s,gg)
_(oZL,o2L)
}
bYL.wxXCkey=1
bYL.wxXCkey=3
oZL.wxXCkey=1
oZL.wxXCkey=3
_(oTL,eXL)
}
var lUL=_v()
_(r,lUL)
if(_oz(z,7,e,s,gg)){lUL.wxVkey=1
var f3L=_mz(z,'nav-bar',['bind:clickleft',8,'bind:getnavinfo',1,'bind:triggernavback',2,'navBarData',3],[],e,s,gg)
var c4L=_v()
_(f3L,c4L)
if(_oz(z,12,e,s,gg)){c4L.wxVkey=1
}
c4L.wxXCkey=1
_(lUL,f3L)
}
var aVL=_v()
_(r,aVL)
if(_oz(z,13,e,s,gg)){aVL.wxVkey=1
var h5L=_v()
_(aVL,h5L)
if(_oz(z,14,e,s,gg)){h5L.wxVkey=1
var c7L=_mz(z,'view',['class',15,'style',1],[],e,s,gg)
var a0L=_mz(z,'view',['bindtouchend',17,'bindtouchstart',1,'class',2,'style',3],[],e,s,gg)
var tAM=_mz(z,'view',['bindtouchmove',21,'class',1],[],e,s,gg)
var eBM=_mz(z,'location',['bind:addressError',23,'bind:locationClick',1,'bind:updateAddressHandler',2,'id',3],[],e,s,gg)
_(tAM,eBM)
var bCM=_mz(z,'baseInfo',['baseInfoData',27,'bind:couponMore',1,'bind:storeToggle',2,'class',3,'hasAddressError',4,'id',5,'infoNetLoad',6],[],e,s,gg)
_(tAM,bCM)
_(a0L,tAM)
var oDM=_mz(z,'view',['class',34,'style',1],[],e,s,gg)
var oFM=_mz(z,'tab',['bind:showCouponPop',36,'bindtouchmove',1,'catch:tabChange',2,'currentTab',3,'showCouponBtn',4],[],e,s,gg)
_(oDM,oFM)
var fGM=_mz(z,'view',['class',41,'style',1],[],e,s,gg)
var cHM=_v()
_(fGM,cHM)
if(_oz(z,43,e,s,gg)){cHM.wxVkey=1
var hIM=_mz(z,'storeTip-comp',['bindevent',44,'showInformation',1],[],e,s,gg)
_(cHM,hIM)
}
else if(_oz(z,46,e,s,gg)){cHM.wxVkey=2
var oJM=_n('storeTip-comp')
_rz(z,oJM,'showInformation',47,e,s,gg)
_(cHM,oJM)
}
else{cHM.wxVkey=3
var cKM=_v()
_(cHM,cKM)
if(_oz(z,48,e,s,gg)){cKM.wxVkey=1
}
var lMM=_mz(z,'left-menu',['bind:pageDown',49,'bind:tapLeftMenu',1,'categoryList',2,'id',3,'isShowRing',4],[],e,s,gg)
_(cHM,lMM)
var oLM=_v()
_(cHM,oLM)
if(_oz(z,54,e,s,gg)){oLM.wxVkey=1
var aNM=_n('skeleton')
_rz(z,aNM,'type',55,e,s,gg)
_(oLM,aNM)
}
else{oLM.wxVkey=2
var tOM=_mz(z,'right-list',['bind:cartUpdate',56,'bind:jumpDetail',1,'bind:listRefresh',2,'bind:pageDown',3,'bind:ready',4,'bind:showSpec',5,'bind:tapSortChange',6,'bind:tapTabChangeCatetory',7,'bind:tapToggleCateMenu',8,'bind:updateLeftMenuCurrent',9,'cartInfo',10,'categoryList',11,'id',12,'isShowRing',13,'leftCurrent',14],[],e,s,gg)
_(oLM,tOM)
}
cKM.wxXCkey=1
oLM.wxXCkey=1
oLM.wxXCkey=3
oLM.wxXCkey=3
}
cHM.wxXCkey=1
cHM.wxXCkey=3
cHM.wxXCkey=3
cHM.wxXCkey=3
_(oDM,fGM)
var xEM=_v()
_(oDM,xEM)
if(_oz(z,71,e,s,gg)){xEM.wxVkey=1
var ePM=_n('businessInfo')
_(xEM,ePM)
}
xEM.wxXCkey=1
xEM.wxXCkey=3
_(a0L,oDM)
_(c7L,a0L)
var bQM=_mz(z,'cart-dot',['bind:downEnd',72,'id',1],[],e,s,gg)
_(c7L,bQM)
var o8L=_v()
_(c7L,o8L)
if(_oz(z,74,e,s,gg)){o8L.wxVkey=1
var oRM=_n('storeLayer-comp')
_rz(z,oRM,'bindclose',75,e,s,gg)
_(o8L,oRM)
}
var l9L=_v()
_(c7L,l9L)
if(_oz(z,76,e,s,gg)){l9L.wxVkey=1
var xSM=_mz(z,'bottom-tab',['bind:heightevent',77,'bind:refreshPageData',1,'bindchangeplace',2,'bindshowevent',3,'bottomData',4,'id',5],[],e,s,gg)
_(l9L,xSM)
}
o8L.wxXCkey=1
o8L.wxXCkey=3
l9L.wxXCkey=1
l9L.wxXCkey=3
_(h5L,c7L)
}
var oTM=_mz(z,'baseMoreLayer',['bind:layerCloseOut',83,'bind:layerScrollEvent',1,'closeStatus',2,'id',3],[],e,s,gg)
var fUM=_n('view')
_rz(z,fUM,'slot',87,e,s,gg)
var cVM=_v()
_(fUM,cVM)
if(_oz(z,88,e,s,gg)){cVM.wxVkey=1
var hWM=_mz(z,'baseMore',['bind:getCouponData',89,'bind:layerCloseOut',1,'couponScene',2,'id',3],[],e,s,gg)
_(cVM,hWM)
}
cVM.wxXCkey=1
cVM.wxXCkey=3
_(oTM,fUM)
_(aVL,oTM)
var o6L=_v()
_(aVL,o6L)
if(_oz(z,93,e,s,gg)){o6L.wxVkey=1
var oXM=_mz(z,'carts',['bind:refreshPageData',94,'bindchangeplace',1,'bindupdate',2,'cartInfo',3,'id',4],[],e,s,gg)
_(o6L,oXM)
}
h5L.wxXCkey=1
h5L.wxXCkey=3
o6L.wxXCkey=1
o6L.wxXCkey=3
}
var cYM=_mz(z,'spec-modal',['bindaddCartSuccess',99,'query',1,'resetOnClose',2,'showSpecModal',3],[],e,s,gg)
_(r,cYM)
var tWL=_v()
_(r,tWL)
if(_oz(z,103,e,s,gg)){tWL.wxVkey=1
var oZM=_n('storeTip-comp')
_rz(z,oZM,'showInformation',104,e,s,gg)
_(tWL,oZM)
}
var l1M=_n('address-layer')
_rz(z,l1M,'id',105,e,s,gg)
_(r,l1M)
var a2M=_n('login-layer')
_rz(z,a2M,'loginLayerData',106,e,s,gg)
_(r,a2M)
var t3M=_n('newCouponLayer')
_rz(z,t3M,'id',107,e,s,gg)
_(r,t3M)
_ai(cSL,x[1],e_,x[0],123,2)
var e4M=_v()
_(r,e4M)
var b5M=_oz(z,109,e,s,gg)
var o6M=_gd(x[0],b5M,e_,d_)
if(o6M){
var x7M=_1z(z,108,e,s,gg) || {}
var cur_globalf=gg.f
e4M.wxXCkey=3
o6M(x7M,x7M,e4M,gg)
gg.f=cur_globalf
}
else _w(b5M,x[0],124,14)
oTL.wxXCkey=1
oTL.wxXCkey=3
lUL.wxXCkey=1
lUL.wxXCkey=3
aVL.wxXCkey=1
aVL.wxXCkey=3
tWL.wxXCkey=1
tWL.wxXCkey=3
cSL.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/pages/index/index.wxml'] = [$gwx23_XC_36, './pages/mendian_taro/pages/index/index.wxml'];else __wxAppCode__['pages/mendian_taro/pages/index/index.wxml'] = $gwx23_XC_36( './pages/mendian_taro/pages/index/index.wxml' );
	;__wxRoute = "pages/mendian_taro/pages/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/pages/index/index.js";define("pages/mendian_taro/pages/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../bases/page"),e=function(t){return t&&t.__esModule?t:{default:t}}(require("../../service/api")),a=require("../../utils/util"),o=require("../../utils/biz"),s=require("../../store/index"),n=require("../../utils/locationHelper"),r=require("../../model/basedata"),i=require("./ptag"),l=require("../../utils/sfcCheck"),d=require("../../report/report"),c=require("../../report/constant"),u=!0;new t.JDPage((0,s.bindStore)((0,s.combineModules)(s.home,s.cartLayer))({distance:0,serverData:["cartInfo"],actions:["getAllCategory","getCategory","getGoodsList","getCartInfo","getAddData","getProductSelect"],mutations:["updataProduct","updateSort"],data:{loginLayerData:{hasImportLoginComponents:!0,isHideCloseLayerButton:!1},customNavbarData:{pageKey:"mendianIndex",isCustom:!0,capsuleMarginTop:/ios/i.test((0,r.getGlobalData)().systemInfo.system)?4:8},query:{},capsuleHeight:32,infoNetLoad:!1,infoNetStatus:!0,isShowPopup:!1,currentTab:0,isCouponScroll:!1,baseInfoData:{},isIphoneX:!1,noStoreStatus:!1,netlessStatus:!1,couponBaseStatus:!1,categoryList:[],storeRest:!1,closeStatus:!1,showContent:!0,hasBottom:!1,hasAddressError:!1,startY:0,iphonex:(0,r.getGlobalData)().systemInfo.notch,shopId:"",hasLoginNo2Yes:!1,platform:(0,r.getGlobalData)().systemInfo.platform,headMagin:.048*(0,r.getGlobalData)().systemInfo.windowWidth,showSpecModal:!1,specEvent:null},heightevent:function(t){this.setData({accountHeight:t.detail})},closeLayer:function(){this.setData({storeRest:!1})},bottomShow:function(t){this.setData({hasBottom:t.detail.isShow}),this.setPtClass(),console.log("是否显示底部",t.detail.isShow)},changePlace:function(t){console.log("底部状态栏切换地址，更新底部状态栏",t);var e=t.detail,a=e.orderLng,o=e.orderLat,s=e.locationId,n=e.addressText;(0,r.setGlobalData)({orderLng:a,orderLat:o,locationId:s,addressText:n}),this.updateAddressText(),this.updateAddressHandler(t)},isClose:function(t){0!=t.status&&3!=t.status&&99!=t.status||this.setData({closeStatus:!0,showContent:!1})},restShow:function(t,e){4==t.status&&0==this.data.storeRest&&this.setData({storeRest:e})},restLayer:function(t){""==this.data.shopId?(this.setData({shopId:t.storeId}),this.restShow(t,!0)):this.data.shopId==t.storeId?(this.restShow(t,!1),console.log("相同门店----------------"+this.data.shopId+"-"+t.storeId)):(this.setData({shopId:t.storeId}),this.restShow(t,!0),console.log("不同门店----------------"+this.data.shopId+"-"+t.storeId))},onShareAppMessage:function(){return(0,r.getShareInfo)()},onLoad:function(t){var e=this;u=!0,o.bizHelper.pageViewReport(o.bizHelper.pageIds.index,{pageQuery:t}),(0,r.defaultQuery)(t,{init:!0}),(0,r.extendQuery)(t),wx.showLoading({title:"加载中..."}),(0,r.waitForDataInit)().then(function(){e.initLoad()}),(0,i.addExposure)(i.EXP_PTAG.index)},onShow:function(){var t=this;if((0,r.getGlobalData)().hasCheckedStore&&((0,r.closeSwitchStoreFlag)(),this.updateCateNum(),this.updatePageData(!0)),(0,r.getGlobalData)().updateCartNum?((0,r.closeJumpFlag)(),this.initLocation().then(function(){t.updateBottomTab(),t.updateCateNum()})):(0,r.getGlobalData)().onShowCarried&&((0,r.closeJumpFlag)(),this.updateBottomTab(!1),this.updateCateNum()),(0,r.getGlobalData)().afterLoginTodoRequest){var e=(0,r.getGlobalData)("afterLoginTodoRequestNextCtrl");e&&e(),(0,r.closeLoginFlag)()}d.REPORT.pv({pageId:c.HOME_PV_PAGE_ID,pname:"门店详情页",pparam:{venderid:(0,r.getGlobalData)().venderId,storeid:(0,r.getGlobalData)().storeId}}),console.log("getGlobalData(",(0,r.getGlobalData)())},onReady:function(){},onHide:function(){var t=this.selectComponent("#rightList");t&&t.exposureProducts()},onUnload:function(){var t=this.selectComponent("#rightList");t&&t.exposureProducts()},initLoad:function(){this.initPageData(),(0,r.getGlobalData)().systemInfo.notch&&this.setData({isIphoneX:!0})},initLocation:function(){return(0,n.getAddress)().then(function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.lng,a=t.lat,o=t.locationId,s=t.addressText;return(0,r.setGlobalData)({orderLng:e,orderLat:a,locationId:o,addressText:s}),!0}).catch(function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.noLocation;return null==(void 0===e?null:e)&&(console.error("地址异常",t),o.bizHelper.exceptionReport(o.bizHelper.excIds.getAddressError,{error:t})),(0,r.setGlobalData)({noLocationAuthorize:!0}),!1})},initPageData:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]&&arguments[0];this.initLocation().then(function(a){t.getStoreInfo().then(function(){u&&t.speedMark(4).speedReport(),u=!1,t.initCategory(e),a&&t.updateAddressText(),t.updateBottomTab(),t.offsetElement(),t.updateCateNum()})})},updatePageData:function(t){this.getStoreInfo(),this.updateBottomTab(),t&&(this.initCategory(!0),this.setData({currentTab:0}))},getStoreInfo:function(){var t=this;return new Promise(function(a,o){e.default.getBaseInfoData().then(function(e){var s=e.body,n=s.errorCode,i=s.isWithin;if(n)t.setData({noStoreStatus:!0,netlessStatus:!1,infoNetStatus:!1});else{var d=e.body;if(t.setData({baseInfoData:d,infoNetLoad:!0,infoNetStatus:!0}),!1===i&&""===(0,r.getGlobalData)().storeId&&("ios"===(0,r.getGlobalData)().systemInfo.platform?t.jump("/pages/mendian_taro/pages/store/changeStoreNav/changeStore?locationActive=true"):t.$goto("/pages/mendian_taro/pages/store/changeStoreNav/changeStore?locationActive=true","redirectTo")),t.getShopPopupStoreCoupon(),(0,r.setGlobalData)({venderId:d.venderId.toString(),storeId:d.storeId.toString(),venderSource:d.venderSource,storeStatus:d.status,storeName:d.name,channelType:d.channelType,isSfc:1==d.scfTag,jumpToNewProductDetailPageSwitch:d.newGoods}),(0,r.saveStoreImg)(d.logoUrl),(0,l.checkSfcStore)())return t.setData({noStoreStatus:!0,netlessStatus:!1,infoNetStatus:!1}),o();t.offsetElement(),t.restLayer(e.body),t.isClose(e.body),a()}}).catch(function(e){console.error(e),t.setData({noStoreStatus:!1,netlessStatus:!0,infoNetStatus:!1})})})},refreshBaseInfo:function(){this.initPageData(!0)},onLocationClick:function(){(0,i.addClickPtag)(i.CLICK_PTAG.addrCtrl)},tabChange:function(t){var e=t.detail.currentTarget.dataset.index;0===e?(0,i.addClickPtag)(i.CLICK_PTAG.tab_all):1===e&&(0,i.addClickPtag)(i.CLICK_PTAG.tab_storeInfo),e!==this.data.currentTab&&this.setData({currentTab:e})},storeToggle:function(){(0,i.addClickPtag)(i.CLICK_PTAG.switchStore),this.jump("/pages/mendian_taro/pages/store/changeStore/changeStore")},getCouponDataBase:function(){var t=this;this.setData({couponBaseStatus:!1}),this.$setTimeout(function(){t.setData({couponBaseStatus:!0})},100)},showCouponBase:function(t){var e=this;(0,i.addClickPtag)(i.CLICK_PTAG.couponTag),this.setData({couponBaseStatus:!0});this.selectComponent("#couponBaseLayer").layerShow(function(){return e.$setTimeout(function(){e.selectComponent("#basemore")&&e.selectComponent("#basemore").couponMoreExp()},500)})},layerCloseBase:function(){this.selectComponent("#couponBaseLayer").layerCloseOut(),this.setData({couponBaseStatus:!1})},couponMoreExpScroll:function(t){this.selectComponent("#basemore")&&this.selectComponent("#basemore").couponMoreExpScroll(t)},jump:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e=(arguments.length>1&&void 0!==arguments[1]?arguments[1]:{}).backRefresh,a=void 0!==e&&e;(0,r.setGlobalData)({onShowCarried:a}),this.$goto(t,"navigateTo")},updateAddressHandler:function(t){this.updatePageData(!1)},updateAddressText:function(){var t=this.selectComponent("#location"),e=(0,r.getGlobalData)().addressText;e&&t&&t.updateAddressText(e)},updateCateNum:function(){},cartLayerHide:function(t){t&&this.data.cartInfo.cartGroup&&0==this.data.cartInfo.cartGroup.length&&t.data.cartLayerShow&&null!=t&&(t.cartLayerStatus(),(0,r.setGlobalData)({clearSuccess:!0}))},updateBottomTab:function(){var t=this,e={},a=this.selectComponent("#carts");a&&a.data.cartLayerShow&&(e={detailFlag:1}),this.getCartInfo(this,e,function(){1==t.data.cartInfo.tipTypeCode?t.setData({range:!1}):t.setData({range:!0}),t.setPtClass(),t.cartLayerHide(a)})},addressError:function(t){console.error("--- yun --- address error",t.detail),this.setData({hasAddressError:t.detail})},getnavinfo:function(t){var e=t.detail,a=e.navHeight,o=e.capsuleHeight;this.setData({navHeight:a,capsuleHeight:o}),(0,r.setGlobalData)({navHeight:a,capsuleHeight:o})},goSearch:function(){(0,i.addClickPtag)(i.CLICK_PTAG.searchBar),this.jump("/pages/mendian_taro/pages/store/search/search")},touchStartPage:function(t){this.setData({startY:t.touches[0].clientY})},touchMovePage:function(t){if(0!=this.data.categoryList.length){var e=t.touches[0].clientY-this.data.startY;e<-50?(this.setData({slideDirect:"up"}),this.selectComponent("#leftMenu").setData({scrollEnable:!0}),this.selectComponent("#rightList").setData({scrollEnable:!0})):e>50&&(this.setData({slideDirect:"down"}),this.selectComponent("#leftMenu").setData({scrollEnable:!1}),this.selectComponent("#rightList").setData({scrollEnable:!1}))}},touchEndPage:function(t){0!=this.data.categoryList.length&&t.changedTouches[0].clientY-this.data.startY<-50&&(this.setData({slideDirect:"up"}),this.selectComponent("#leftMenu")&&this.selectComponent("#leftMenu").setData({scrollEnable:!0}),this.selectComponent("#rightList")&&this.selectComponent("#rightList").updateArriveBottom(!0))},initCategory:function(t){this.getAllCategoryData(t)},getCategoryData:function(t){var e=this,a={appId:(0,r.getGlobalData)().venderId,storeId:(0,r.getGlobalData)().storeId,cateType:"",cateId:""};this.getCategory(this,a,function(){e.setData({catetoryLoaded:!0}),t&&e.selectComponent("#leftMenu").setData({current:0,tabScrollTop:0,categoryList:e.data.categoryList}),e.selectComponent("#rightList").initData(!1,t,e.data.categoryList)})},getAllCategoryData:function(t){var e=this,a={appId:(0,r.getGlobalData)().venderId,storeId:(0,r.getGlobalData)().storeId};this.getAllCategory(this,a,function(){e.setData({categoryError:!1,catetoryLoaded:!0}),e.data.categoryList.length>0&&(t&&e.selectComponent("#leftMenu").setData({current:0,tabScrollTop:0,categoryList:e.data.categoryList}),e.selectComponent("#rightList")&&e.selectComponent("#rightList").initData(!0,t,e.data.categoryList),t&&e.setPtClass())},function(t){e.setData({categoryError:!0})})},tapLeftMenu:function(t){var e=t.detail,a=e.index,o=e.item;0===o.cateType?(0,i.addClickPtag)(i.CLICK_PTAG.category1):1===o.cateType?(0,i.addClickPtag)(i.CLICK_PTAG.tab_sale):2===o.cateType&&(0,i.addClickPtag)(i.CLICK_PTAG.tab_cutPrice),this.selectComponent("#rightList").tapLeftMenu(a)},updateLeftMenuCurrent:function(t){this.selectComponent("#leftMenu").updateCurrent(t.detail.index)},onTapTabChangeCatetory:function(){return(0,i.addClickPtag)(i.CLICK_PTAG.category2)},onTapToggleCateMenu:function(){return(0,i.addClickPtag)(i.CLICK_PTAG.category2Btn_more)},onTapSortChange:function(t){var e=t.detail.sortType;e&&(0,i.addClickPtag)(i.CLICK_PTAG["sort_"+e])},onJumpDetail:function(t){var e=t.detail,o=e.skuId,s=e.prodName,n=e.imageUrl,l=e.originalPrice,d=e.jdPrice,c=e.promotionLabels,u={skuid:o,price:d,saleinfo:c&&c.length>0?c.toString():"",storeid:(0,r.getGlobalData)().storeId,venderid:(0,r.getGlobalData)().venderId,rec_broker:(0,r.getGlobalData)().rec_broker,source_rd:(0,r.getGlobalData)().source_rd};(0,i.addClickPtag)(i.CLICK_PTAG.goods,u),(0,r.getGlobalData)().jumpToNewProductDetailPageSwitch?(0,a.gotoNewProductDetailPage)(o,(0,r.getGlobalData)().storeId,(0,r.getGlobalData)().venderId):(0,a.gotoMendianItem)(o,{name:s,imgUrl:n,originalPrice:l,jdPrice:d})},slideDown:function(){this.setData({slideDirect:"down"}),this.selectComponent("#leftMenu")&&this.selectComponent("#leftMenu").setData({scrollEnable:!1}),this.selectComponent("#rightList")&&this.selectComponent("#rightList").updateArriveBottom(!1)},offsetElement:function(){(0,a.elementProperty)(this,".headHeight","headHeight","height")},rightListReady:function(){void 0!==this.data.range&&this.setPtClass()},setPtClass:function(){var t=this.data,e=t.isIphoneX,a=t.hasBottom,o=t.range;100!=(0,r.getGlobalData)().featureFlag&&(a=!0);var s=a?e?"pt180":"pt140":e?"pt80":"",n={storeStatus:(0,r.getGlobalData)().storeStatus,ptClass:s};void 0!==o&&(n.range=o),this.selectComponent("#rightList")&&this.selectComponent("#rightList").setData(n)},touchEndRightList:function(t){var e=t.changedTouches[0].clientY-this.data.startY;this.scrollDirect=e},onCartUpdate:function(t){var e=t.detail,a=e.type,o=e.cartInfo,s=e.cartPop,n=e.newSkuInfo;if("clearCart"!=a)if(o&&this.setData({cartInfo:o}),"add"!=a&&"modifyAdd"!=a||1==s||this.selectComponent("#cartDot").addToCart(t.detail.e),"add"==a||"modifyAdd"==a){var l={};if(n){var d=n.skuId,c=n.jdPrice,u=n.promotionLabels;l={skuid:d,price:c,saleinfo:u&&u.length>0?u.toString():"",storeid:(0,r.getGlobalData)().storeId,venderid:(0,r.getGlobalData)().venderId,rec_broker:(0,r.getGlobalData)().rec_broker,source_rd:(0,r.getGlobalData)().source_rd}}(0,i.addClickPtag)(i.CLICK_PTAG.addCart,l)}else"minus"==a&&(0,i.addClickPtag)(i.CLICK_PTAG.reduceCart);else this.updateBottomTab(),this.updateCateNum()},dotDownEnd:function(){this.selectComponent("#carts").dotDownEnd()},showSpec:function(t){this.setData({showSpecModal:!0,specEvent:t.detail.parentEv||t,query:{skuId:t.detail.skuId,storeId:(0,r.getGlobalData)().storeId,appId:(0,r.getGlobalData)().appId,locationId:(0,r.getGlobalData)().locationId,orderLng:(0,r.getGlobalData)().orderLng,orderLat:(0,r.getGlobalData)().orderLat}})},addCartSuccess:function(t){this.updateBottomTab(),this.selectComponent("#cartDot").addToCart(this.data.specEvent)},getShopPopupStoreCoupon:function(){var t=this.selectComponent("#newCouponLayer");t&&t.getShopPopupStoreCoupon()}}));
},{isPage:true,isComponent:true,currentFile:'pages/mendian_taro/pages/index/index.js'});require("pages/mendian_taro/pages/index/index.js");$gwx23_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_37 || [];
function gz$gwx23_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'netlessStatus']])
Z([3,'refresh'])
Z([3,'netless'])
Z([3,'goBack'])
Z([3,'getnavinfo'])
Z(z[3])
Z([[7],[3,'customNavbarData']])
Z([[2,'?:'],[[7],[3,'netlessStatus']],[1,'display: none'],[1,'']])
Z([1,false])
Z([3,'detail_item'])
Z([[7],[3,'skuId']])
Z([3,'detail_item_main item_floor'])
Z([3,'detail_item_main_pic'])
Z([3,'navItem'])
Z([[2,'>'],[[6],[[6],[[7],[3,'itemData']],[3,'imgUrlList']],[3,'length']],[1,1]])
Z([3,'onSwiperChange'])
Z([3,'pic_content'])
Z([[6],[[7],[3,'itemData']],[3,'imgUrlList']])
Z([3,'index'])
Z([[7],[3,'item']])
Z(z[14])
Z([3,'detail_item_main_pirce-box'])
Z([3,'detail_item_main_pirce-box_price'])
Z([[6],[[7],[3,'itemData']],[3,'jdPrice']])
Z([[2,'&&'],[[6],[[7],[3,'itemData']],[3,'originalPrice']],[[2,'>'],[[6],[[7],[3,'itemData']],[3,'originalPrice']],[[6],[[7],[3,'itemData']],[3,'jdPrice']]]])
Z([[2,'&&'],[[7],[3,'cartDesc']],[[2,'!'],[[7],[3,'hasSpec']]]])
Z([3,'onAddFail'])
Z([3,'showSpec'])
Z([3,'onCartAddUpdate'])
Z([1,true])
Z([[7],[3,'itemData']])
Z([3,'cartNum'])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'!='],[[6],[[7],[3,'storeInfo']],[3,'status']],[1,1]],[[6],[[7],[3,'cartDesc']],[3,'outRange']]],[[6],[[7],[3,'cartDesc']],[3,'canNotBill']]],[[2,'!'],[[6],[[7],[3,'itemData']],[3,'hasStock']]]])
Z([[7],[3,'hasSpec']])
Z([[7],[3,'skuCartInfo']])
Z(z[10])
Z(z[33])
Z([[6],[[7],[3,'itemData']],[3,'adWord']])
Z([[2,'||'],[[6],[[7],[3,'couponInfo']],[3,'couponTag']],[[6],[[7],[3,'promotionInfo']],[3,'benefits']]])
Z([3,'showCouponBase'])
Z([3,'detail_item_discount item_floor'])
Z([3,'detail_item_discount_info'])
Z([[6],[[7],[3,'couponInfo']],[3,'couponTag']])
Z([[6],[[7],[3,'promotionInfo']],[3,'benefits']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'cartDesc']],[[7],[3,'hasSpec']]],[[6],[[7],[3,'itemData']],[3,'currSpecText']]])
Z([[6],[[7],[3,'storeInfo']],[3,'storeName']])
Z([[7],[3,'businessNetLoad']])
Z([[6],[[6],[[7],[3,'itemDetailInfo']],[3,'introduce']],[3,'length']])
Z([[6],[[7],[3,'itemDetailInfo']],[3,'introduce']])
Z(z[18])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,'images']])
Z([[6],[[6],[[7],[3,'itemDetailInfo']],[3,'service']],[3,'length']])
Z([[6],[[7],[3,'itemDetailInfo']],[3,'service']])
Z(z[18])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'label']],[[2,'!='],[[6],[[7],[3,'item']],[3,'type']],[1,'null']]])
Z([3,'info_content'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,'text']])
Z(z[50])
Z([3,'layerCloseBase'])
Z(z[29])
Z([3,'couponBaseLayer'])
Z([[2,'=='],[[7],[3,'couponBaseStatus']],[1,true]])
Z([3,'layer-count'])
Z([3,'onDrawCouponSuss'])
Z([3,'onCouponNeedUpdate'])
Z([[7],[3,'couponInfo']])
Z([3,'couponItem'])
Z([[7],[3,'couponDrawPtag']])
Z([3,'coupon'])
Z([[7],[3,'promotionInfo']])
Z([3,'promotion'])
Z(z[69])
Z([3,'promotionItem'])
Z([3,'closeCartLayer'])
Z(z[1])
Z([3,'openCartLayer'])
Z([3,'changePlace'])
Z([3,'onCartUpdate'])
Z([[7],[3,'cartInfo']])
Z([3,'carts'])
Z([3,'onAddCartSuccess'])
Z([3,'afterSpecModelClose'])
Z([[7],[3,'query']])
Z([3,'true'])
Z([[7],[3,'showSpecModal']])
Z([3,'dotDownEnd'])
Z([3,'cartDot'])
Z([3,'right'])
Z([3,'productCountTips'])
Z([[6],[[7],[3,'skuCartInfo']],[3,'promotionLimitNum']])
Z([[6],[[7],[3,'skuCartInfo']],[3,'promotionLimitType']])
Z([[6],[[7],[3,'skuCartInfo']],[3,'stockNum']])
Z([3,'addressLayer'])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_37=true;
var x=['./pages/mendian_taro/pages/item/item.wxml','../../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_37_1()
var f9M=_v()
_(r,f9M)
if(_oz(z,0,e,s,gg)){f9M.wxVkey=1
var c0M=_mz(z,'storeTip-comp',['bind:event',1,'showInformation',1],[],e,s,gg)
_(f9M,c0M)
}
var hAN=_mz(z,'nav-bar',['bind:clickleft',3,'bind:getnavinfo',1,'bind:triggernavback',2,'navBarData',3],[],e,s,gg)
_(r,hAN)
var oBN=_n('view')
_rz(z,oBN,'style',7,e,s,gg)
var cCN=e_[x[0]].i
var oDN=_v()
_(oBN,oDN)
if(_oz(z,8,e,s,gg)){oDN.wxVkey=1
}
var lEN=_mz(z,'view',['class',9,'data-sku-id',1],[],e,s,gg)
var xKN=_n('view')
_rz(z,xKN,'class',11,e,s,gg)
var fMN=_mz(z,'view',['class',12,'id',1],[],e,s,gg)
var cNN=_v()
_(fMN,cNN)
if(_oz(z,14,e,s,gg)){cNN.wxVkey=1
var oPN=_mz(z,'swiper',['bindchange',15,'class',1],[],e,s,gg)
var cQN=_v()
_(oPN,cQN)
var oRN=function(aTN,lSN,tUN,gg){
var bWN=_v()
_(tUN,bWN)
if(_oz(z,19,aTN,lSN,gg)){bWN.wxVkey=1
}
bWN.wxXCkey=1
return tUN
}
cQN.wxXCkey=2
_2z(z,17,oRN,e,s,gg,cQN,'item','index','index')
_(cNN,oPN)
}
else{cNN.wxVkey=2
}
var hON=_v()
_(fMN,hON)
if(_oz(z,20,e,s,gg)){hON.wxVkey=1
}
cNN.wxXCkey=1
hON.wxXCkey=1
_(xKN,fMN)
var oXN=_n('view')
_rz(z,oXN,'class',21,e,s,gg)
var oZN=_n('view')
_rz(z,oZN,'class',22,e,s,gg)
var f1N=_v()
_(oZN,f1N)
if(_oz(z,23,e,s,gg)){f1N.wxVkey=1
}
var c2N=_v()
_(oZN,c2N)
if(_oz(z,24,e,s,gg)){c2N.wxVkey=1
}
f1N.wxXCkey=1
c2N.wxXCkey=1
_(oXN,oZN)
var xYN=_v()
_(oXN,xYN)
if(_oz(z,25,e,s,gg)){xYN.wxVkey=1
var h3N=_mz(z,'cart-num',['bind:addFail',26,'bind:showSpec',1,'bind:update',2,'custom',3,'data-item',4,'data-target',5,'disabled',6,'hasSales',7,'item',8,'skuId',9],[],e,s,gg)
_(xYN,h3N)
}
else if(_oz(z,36,e,s,gg)){xYN.wxVkey=2
}
xYN.wxXCkey=1
xYN.wxXCkey=3
_(xKN,oXN)
var oLN=_v()
_(xKN,oLN)
if(_oz(z,37,e,s,gg)){oLN.wxVkey=1
}
oLN.wxXCkey=1
_(lEN,xKN)
var aFN=_v()
_(lEN,aFN)
if(_oz(z,38,e,s,gg)){aFN.wxVkey=1
var o4N=_mz(z,'view',['bind:tap',39,'class',1],[],e,s,gg)
var c5N=_n('view')
_rz(z,c5N,'class',41,e,s,gg)
var o6N=_v()
_(c5N,o6N)
if(_oz(z,42,e,s,gg)){o6N.wxVkey=1
}
var l7N=_v()
_(c5N,l7N)
if(_oz(z,43,e,s,gg)){l7N.wxVkey=1
}
o6N.wxXCkey=1
l7N.wxXCkey=1
_(o4N,c5N)
_(aFN,o4N)
}
var tGN=_v()
_(lEN,tGN)
if(_oz(z,44,e,s,gg)){tGN.wxVkey=1
}
var eHN=_v()
_(lEN,eHN)
if(_oz(z,45,e,s,gg)){eHN.wxVkey=1
var a8N=_v()
_(eHN,a8N)
if(_oz(z,46,e,s,gg)){a8N.wxVkey=1
}
a8N.wxXCkey=1
}
var bIN=_v()
_(lEN,bIN)
if(_oz(z,47,e,s,gg)){bIN.wxVkey=1
var t9N=_v()
_(bIN,t9N)
var e0N=function(oBO,bAO,xCO,gg){
var fEO=_v()
_(xCO,fEO)
if(_oz(z,50,oBO,bAO,gg)){fEO.wxVkey=1
}
fEO.wxXCkey=1
return xCO
}
t9N.wxXCkey=2
_2z(z,48,e0N,e,s,gg,t9N,'item','index','index')
}
var oJN=_v()
_(lEN,oJN)
if(_oz(z,51,e,s,gg)){oJN.wxVkey=1
var cFO=_v()
_(oJN,cFO)
var hGO=function(cIO,oHO,oJO,gg){
var aLO=_v()
_(oJO,aLO)
if(_oz(z,54,cIO,oHO,gg)){aLO.wxVkey=1
var tMO=_n('view')
_rz(z,tMO,'class',55,cIO,oHO,gg)
var eNO=_v()
_(tMO,eNO)
if(_oz(z,56,cIO,oHO,gg)){eNO.wxVkey=1
}
var bOO=_v()
_(tMO,bOO)
if(_oz(z,57,cIO,oHO,gg)){bOO.wxVkey=1
}
eNO.wxXCkey=1
bOO.wxXCkey=1
_(aLO,tMO)
}
aLO.wxXCkey=1
return oJO
}
cFO.wxXCkey=2
_2z(z,52,hGO,e,s,gg,cFO,'item','index','index')
}
aFN.wxXCkey=1
tGN.wxXCkey=1
eHN.wxXCkey=1
bIN.wxXCkey=1
oJN.wxXCkey=1
_(oBN,lEN)
var oPO=_mz(z,'baseMoreLayer',['bind:layerCloseOut',58,'closeStatus',1,'id',2],[],e,s,gg)
var xQO=_v()
_(oPO,xQO)
if(_oz(z,61,e,s,gg)){xQO.wxVkey=1
var oRO=_n('view')
_rz(z,oRO,'slot',62,e,s,gg)
var cTO=_mz(z,'coupon',['bind:drawCouponSuss',63,'bind:needUpdate',1,'couponInfo',2,'couponScene',3,'drawPtag',4,'id',5],[],e,s,gg)
_(oRO,cTO)
var fSO=_v()
_(oRO,fSO)
if(_oz(z,69,e,s,gg)){fSO.wxVkey=1
var hUO=_mz(z,'promotion',['id',70,'promotionInfo',1,'promotionScene',2],[],e,s,gg)
_(fSO,hUO)
}
fSO.wxXCkey=1
fSO.wxXCkey=3
_(xQO,oRO)
}
xQO.wxXCkey=1
xQO.wxXCkey=3
_(oBN,oPO)
var oVO=_mz(z,'carts',['bind:closeCartLayer',73,'bind:refreshPageData',1,'bind:showCartPop',2,'bindchangeplace',3,'bindupdate',4,'cartInfo',5,'id',6],[],e,s,gg)
_(oBN,oVO)
var cWO=_mz(z,'spec-modal',['bindaddCartSuccess',80,'bindafterClose',1,'query',2,'resetOnClose',3,'showSpecModal',4],[],e,s,gg)
_(oBN,cWO)
var oXO=_mz(z,'cart-dot',['bind:downEnd',85,'id',1],[],e,s,gg)
_(oBN,oXO)
var lYO=_mz(z,'product-count-tips',['arrowType',87,'id',1,'promotionLimitNum',2,'promotionLimitType',3,'stockLimit',4],[],e,s,gg)
_(oBN,lYO)
var aZO=_n('address-layer')
_rz(z,aZO,'id',92,e,s,gg)
_(oBN,aZO)
_ai(cCN,x[1],e_,x[0],191,4)
var t1O=_v()
_(oBN,t1O)
var e2O=_oz(z,94,e,s,gg)
var b3O=_gd(x[0],e2O,e_,d_)
if(b3O){
var o4O=_1z(z,93,e,s,gg) || {}
var cur_globalf=gg.f
t1O.wxXCkey=3
b3O(o4O,o4O,t1O,gg)
gg.f=cur_globalf
}
else _w(e2O,x[0],192,16)
oDN.wxXCkey=1
cCN.pop()
_(r,oBN)
f9M.wxXCkey=1
f9M.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/pages/item/item.wxml'] = [$gwx23_XC_37, './pages/mendian_taro/pages/item/item.wxml'];else __wxAppCode__['pages/mendian_taro/pages/item/item.wxml'] = $gwx23_XC_37( './pages/mendian_taro/pages/item/item.wxml' );
	;__wxRoute = "pages/mendian_taro/pages/item/item";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/pages/item/item.js";define("pages/mendian_taro/pages/item/item.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=Object.assign||function(t){for(var a=1;a<arguments.length;a++){var e=arguments[a];for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o])}return t},a=require("../../../../bases/page"),e=require("../../model/basedata"),o=function(t){return t&&t.__esModule?t:{default:t}}(require("../../service/api")),n=require("../../store/index"),i=require("../../utils/locationHelper"),s=require("../../utils/util"),r=require("../../utils/biz"),d=require("./ptag"),u=require("../../report/report"),l=require("../../report/constant"),c=(0,e.getGlobalData)().systemInfo.windowWidth;new a.JDPage((0,n.bindStore)((0,n.combineModules)(n.home,n.mergeOrder,n.cartLayer,n.item))({serverData:["cartInfo","cartDesc","itemData","couponInfo","promotionInfo","itemDetailInfo"],actions:["getMergeTips","getCartInfo","updateCartDesc","getStoreInfo","getWareInfo","getWareDetailInfo","markDrawnCoupon"],data:{skuId:"",customNavbarData:{pageKey:"mendianItem",mainContentOpacity:"0",backgroundValue:"rgba(255, 255, 255, 0)"},storeInfo:{storeName:null,storeImg:null,storeDesc:null,status:null},navTabInfo:[{dtype:"navItem",name:"商品",offset:null,cur:!0},{dtype:"navDetail",name:"详情",offset:null,cur:!1}],query:{},specCurrNum:1,navHeight:88,headerOpacity:0,skuCartInfo:null,currentImgIndex:0,couponBaseStatus:!1,businessNetStatus:!0,businessNetLoad:!1,customerPhone:"",storeTelephone:"",storeMobilePhone:"",isLoading:!0,range:!0,isScroll:!0,netlessStatus:!1,couponDrawPtag:d.CLICK_PTAG.drawCoupon,showSpecModal:!1,specEvent:null},onLoad:function(t){var a=this;r.bizHelper.pageViewReport(r.bizHelper.pageIds.item,{pageQuery:{sku:t.sku}}),(0,e.defaultQuery)(t),this.preSetItemData(t),wx.showLoading({title:"加载中..."}),(0,e.extendQuery)(t),(0,e.waitForDataInit)().then(function(){a.initData()})},onShow:function(){if(this.init||((0,d.addExposure)(),this.init=!0),(0,e.getGlobalData)().updateCartNum){(0,e.closeJumpFlag)();var t=this.selectComponent("#cart");t&&t.updatedCartNum(),this.updateBottomTab()}if((0,e.getGlobalData)().afterLoginTodoRequest){var a=(0,e.getGlobalData)("afterLoginTodoRequestNextCtrl");a&&a(),(0,e.closeLoginFlag)()}u.REPORT.pv({pageId:l.ITEM_PAGE_ID,pname:"商详一级页",pparam:{labellist:{awardType:""},venderid:(0,e.getGlobalData)().venderId,storeid:(0,e.getGlobalData)().storeId,mainsku:this.data.skuId}})},onUnload:function(){(0,e.jumpInnerPage)()},onPageScroll:function(t){var a=t.scrollTop;this.setHeaderOpacity(a),this.setNavTabCur(a)},updateNavPosition:function(){function t(t,a){return new Promise(function(e,o){wx.createSelectorQuery().select("#"+a.dtype).boundingClientRect(function(o){t&&o?(a.offset=o.top+t.scrollTop,e()):console.error("未获取到dom定位！")}).exec()})}var a=this;0!=this.data.itemDetailInfo.introduce.length&&wx.createSelectorQuery().selectViewport().scrollOffset(function(e){Promise.all(a.data.navTabInfo.map(function(a){return t(e,a)})).then(function(){a.setData({navTabInfo:a.data.navTabInfo})})}).exec()},preSetItemData:function(t){var a=this.data.itemData,e={skuId:t.sku||t.skuId,itemData:a},o=["imgUrl","name","jdPrice","name","originalPrice"],n=!0,i=!1,s=void 0;try{for(var r,d=o[Symbol.iterator]();!(n=(r=d.next()).done);n=!0){var u=r.value;t[u]&&(a[u]=t[u],delete t[u])}}catch(t){i=!0,s=t}finally{try{!n&&d.return&&d.return()}finally{if(i)throw s}}this.setData(e)},initData:function(){this.getStoreData(),this.getBusinessInfo(),this.updateBottomTab(),this.getItemData()},getStoreData:function(){var a=this;this.getStoreInfo(this,t({source:1},(0,e.getShopInfoForApiInfo)(),(0,e.getLocationForApiInfo)()),function(t){var o=t.name,n=t.serviceText,i=t.logoUrl,r=t.channelType,d=t.status,u="https:"+(0,s.parseImgUrl)(i,"100x100",!1);(0,e.setGlobalData)({channelType:r,storeName:o}),(0,e.saveStoreImg)(i),a.setData({storeInfo:{storeName:o,storeDesc:n,storeImg:u,status:d}})})},getItemData:function(){var t=this,a=this.data.skuId;Promise.all([this.getWareInfo(a),this.getWareDetailInfo(a)]).then(function(a){t.loaded()}).catch(function(a){console.error(a),t.setData({netlessStatus:!0})})},getBusinessInfo:function(){o.default.getBusinessInfoData(this)},getBottomTab:function(){var t=this,a={},e=this.selectComponent("#carts");e&&e.data.cartLayerShow&&(a={detailFlag:1}),this.getCartInfo(this,a,function(){1==t.data.cartInfo.tipTypeCode?t.setData({range:!1}):t.setData({range:!0}),t.cartLayerHide(e),t.setSkuCartInfo()})},setSkuCartInfo:function(){var t=this,a=(this.data.cartInfo&&this.data.cartInfo.tinySkuInfos||[]).find(function(a){return a.skuId==t.data.skuId});this.setData({skuCartInfo:a||null})},getnavinfo:function(t){var a=t.detail.navHeight;this.setData({navHeight:a}),(0,e.setGlobalData)({navHeight:a})},updateBottomTab:function(){var t=this;!(arguments.length>0&&void 0!==arguments[0])||arguments[0]?(0,i.getAddress)().then(function(a){var o=a.lng,n=a.lat,i=a.locationId;(0,e.setGlobalData)({orderLng:o,orderLat:n,locationId:i}),t.getBottomTab()}).catch(function(){var a=(arguments.length>0&&void 0!==arguments[0]?arguments[0]:{}).errMsg;(void 0===a?"":a).includes("authorize:fail")&&(0,e.setGlobalData)({noLocationAuthorize:!0}),t.getBottomTab()}):this.getBottomTab()},updateAddressHandler:function(t){var a=t.detail,o=a.orderLng,n=a.orderLat,i=a.locationId,s=a.addressText;(0,e.setGlobalData)({orderLng:o,orderLat:n,locationId:i,addressText:s}),this.updateBottomTab(!1)},onCartUpdate:function(t){var a=t.detail,e=a.type,o=a.cartInfo,n=a.cartPop;"clearCart"==e?this.updateBottomTab():(o&&(this.setData({cartInfo:o},this.setSkuCartInfo.bind(this)),this.updateCartDesc()),"add"!=e&&"modifyAdd"!=e||1==n||this.selectComponent("#cartDot").addToCart(t.detail.e))},onCartAddUpdate:function(t){this.onCartUpdate(t),u.REPORT.click({eid:l.ITEM_ADD,eparam:{venderid:(0,e.getGlobalData)().venderId,storeid:(0,e.getGlobalData)().storeId,mainsku:this.data.skuId}}),"clearCart"!=t.detail.type&&(0,d.addClickPtag)(d.CLICK_PTAG.addCart)},onAddCartSuccess:function(t){this.updateBottomTab();var a=t.detail,e=a.skuNum,o=a.maxCartNum;this.selectComponent("#cartDot").addToCart(this.data.specEvent),this.selectComponent("#productCountTips").updateStatus(e,o)},afterSpecModelClose:function(t){var a=this,e=t.detail,o=e.sku,n=e.cartNum;o!=this.data.skuId?this.setData({skuId:o,specCurrNum:n},function(){a.getItemData()}):this.data.specCurrNum!=n&&this.setData({specCurrNum:n})},onCouponNeedUpdate:function(t){var a=t.detail.next;this.getWareInfo(this.data.skuId).then(function(){a&&a()})},cartLayerHide:function(t){this.data.cartInfo.cartGroup&&0==this.data.cartInfo.cartGroup.length&&t.data.cartLayerShow&&null!=t&&(t.cartLayerStatus(),(0,e.setGlobalData)({clearSuccess:!0}))},onAddFail:function(t){this.data.skuCartInfo&&(this.data.skuCartInfo.skuNum==this.data.skuCartInfo.stockNum?this.toast.show({icon:this.toast.ICON.ERROR,content:"加入失败，该商品库存不足",page:this}):this.data.skuCartInfo.skuNum==this.data.skuCartInfo.promotionLimitNum?this.toast.show({icon:this.toast.ICON.ERROR,content:"加入失败，超过限购数量",page:this}):this.data.skuCartInfo.skuNum>=this.data.skuCartInfo.maxCartNum&&this.toast.show({icon:this.toast.ICON.ERROR,content:"加入失败，该商品一次最多可以购买"+this.data.skuCartInfo.maxCartNum+"件",page:this}))},onDrawCouponSuss:function(t){var a=t.detail||{};if(a.target||a.target.dataset){var e=a.target.dataset.index,o=void 0===e?null:e;null!=o&&this.markDrawnCoupon(o)}},onMainImageError:function(t){var a="https://img12.360buyimg.com/img/s350x350_jfs/t1/138597/15/16593/7043/5fc7614bEbea3be82/a6187d2043f457a3.png",e=t.currentTarget.dataset,o=e.src,n=e.index,i=void 0===n?0:n;if(o.includes("wqimg.jd.com"))this.data.itemData.imgUrlList.length>1?this.data.itemData.imgUrlList.splice(i,1):this.data.itemData.imgUrlList[i]=a;else{var r=(0,s.recoveryImg)(o);r?(this.data.itemData.imgUrlList[i]=r,console.info("图片加载失败，重试加载，index编号: "+i)):this.data.itemData.imgUrlList[i]=a}this.setData({itemData:this.data.itemData})},onInfoImageDidLoad:function(t){var a=t.detail,e=a.width,o=a.height,n=a.naturalWidth,i=a.naturalHeight,s=t.target.dataset,r=s.index,d=s.imageIndex,u=e||n,l=o||i,h=c/u;u=c,l*=h,this.data.itemDetailInfo.introduce[r].width[d]=u+"px",this.data.itemDetailInfo.introduce[r].height[d]=l+"px",this.setData({itemDetailInfo:this.data.itemDetailInfo})},dotDownEnd:function(){this.selectComponent("#carts").dotDownEnd()},showCouponBase:function(t){(0,d.addClickPtag)(d.CLICK_PTAG.saleFloor),this.setData({couponBaseStatus:!0}),this.selectComponent("#couponBaseLayer").layerShow()},layerCloseBase:function(){this.selectComponent("#couponBaseLayer").layerCloseOut(),this.setData({couponBaseStatus:!1})},changePlace:function(t){this.updateAddressHandler(t)},setHeaderOpacity:(0,s.throttle)(function(t){if(!(t>187&&1==this.data.headerOpacity)){var a=(t/187).toFixed(2);a=a>"1"?"1":a,this.setData({headerOpacity:a,customNavbarData:{pageKey:"mendian",mainContentOpacity:a,backgroundValue:"rgba(255, 255, 255, "+a}})}},50),setNavTabCur:(0,s.throttle)(function(t){for(var a=this.data.navTabInfo,e=this.data.navHeight,o=a.length-1;o>=0;o--){var n=a[o],i=n.offset-e-38;if(null!=n.offset&&t>=i){n.cur||(a.forEach(function(t){return t.cur=!1}),n.cur=!0,this.setData({navTabInfo:a}));break}}},300),refresh:function(t){var a=this;this.data.netlessStatus?this.setData({netlessStatus:!1},function(){a.initData()}):this.initData()},onNavTabClick:function(t){var a=t.target.dataset.dtype;a&&this.scrollToBlock(a)},onSwiperChange:function(t){var a=t.detail.current;this.setData({currentImgIndex:a})},openCartLayer:function(){this.setData({isScroll:!1})},closeCartLayer:function(){this.setData({isScroll:!0})},callMeLayer:function(){(0,d.addClickPtag)(d.CLICK_PTAG.callShop);var t=this.data,a=t.customerPhone,e=t.storeTelephone,o=t.storeMobilePhone;(0,s.makeCall)([a,e,o],{multiSelectCb:function(){(0,d.addClickPtag)(d.CLICK_PTAG.callShop_multiPhones)},phoneCallCb:function(){(0,d.addClickPtag)(d.CLICK_PTAG.callShop_confirm)}})},scrollToBlock:function(t){var a=this.data.navHeight,e=this.data.navTabInfo.find(function(a){return a.dtype==t});e&&wx.pageScrollTo({scrollTop:e.offset-a-38,duration:0})},loaded:function(t){wx.hideLoading(),this.setData({isLoading:!1}),t&&("-1"==t?this.setData({noData:"netless"}):this.setData({noData:"noStore"}))},goStoreHome:function(){(0,d.addClickPtag)(d.CLICK_PTAG.gotoShop);var t=getCurrentPages(),a=t.length,o=(0,e.getGlobalData)(),n=o.venderId,i=o.storeId,s="/pages/mendian_taro/pages/index/index";a>1&&s.includes(t[a-2].route)?wx.navigateBack({delta:1}):this.$goto(s,{storeId:i,venderId:n,skuId:this.data.skuId},"redirectTo")},showSpec:function(t){var a=this.data,o=a.storeInfo,n=void 0===o?{}:o,i=a.cartDesc,s=void 0===i?{}:i,r=a.itemData,d=void 0===r?{}:r;1!=n.status||s.outRange||s.canNotBill||!d.hasStock||this.setData({showSpecModal:!0,specEvent:t.detail.parentEv||t,query:{skuId:this.data.skuId,storeId:(0,e.getGlobalData)().storeId,appId:(0,e.getGlobalData)().appId,locationId:(0,e.getGlobalData)().locationId,orderLng:(0,e.getGlobalData)().orderLng,orderLat:(0,e.getGlobalData)().orderLat}})},goBack:function(){wx.navigateBack()},onShareAppMessage:function(){return(0,e.getShareInfo)({title:this.data.itemData.name,imageUrl:(0,s.formatMainImgUrl)(this.data.itemData.imgUrl,"500x400"),sku:this.data.skuId})}}));
},{isPage:true,isComponent:true,currentFile:'pages/mendian_taro/pages/item/item.js'});require("pages/mendian_taro/pages/item/item.js");$gwx23_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_38 || [];
function gz$gwx23_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'noStoreStatus']])
Z(z[0])
Z([3,'noStore'])
Z([[2,'!'],[[7],[3,'noStoreStatus']]])
Z([3,'merge-page'])
Z([a,[3,'padding-top:'],[[2,'+'],[[7],[3,'navHeight']],[[7],[3,'tipBarHeight']]],[3,'px']])
Z(z[3])
Z([3,'goBack'])
Z([3,'getnavinfo'])
Z(z[7])
Z([[7],[3,'customNavbarData']])
Z([[2,'&&'],[[7],[3,'mergeTip']],[[6],[[7],[3,'mergeTip']],[3,'showTip']]])
Z([3,'tabChange'])
Z([3,'sort'])
Z([a,[3,'top:calc('],z[5][2],[3,'px)']])
Z([[2,'>'],[[6],[[7],[3,'goodsList']],[3,'length']],[1,0]])
Z([3,'loadMoreData'])
Z([3,'list'])
Z([3,'60'])
Z([[7],[3,'isScroll']])
Z([a,[3,'height: calc(100vh - '],[[2,'+'],[[7],[3,'navHeight']],[[7],[3,'tipBarHeight']]],[3,'px - 86rpx );']])
Z([3,'productItem'])
Z([[7],[3,'goodsList']])
Z([3,'skuId'])
Z([3,'onCartUpdate'])
Z([3,'showKeyboard'])
Z([3,'showSpec'])
Z([3,'jumpDetail'])
Z([[7],[3,'range']])
Z([3,'search'])
Z([[7],[3,'productItem']])
Z([[2,'?:'],[[6],[[7],[3,'productItem']],[3,'hasSales']],[[6],[[7],[3,'specNums']],[[6],[[7],[3,'productItem']],[3,'productId']]],[[6],[[7],[3,'skuNums']],[[6],[[7],[3,'productItem']],[3,'skuId']]]])
Z([[7],[3,'storeStatus']])
Z([[2,'&&'],[[7],[3,'cartInfo']],[[6],[[7],[3,'cartInfo']],[3,'tipTypeCode']]])
Z([[7],[3,'hasMore']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isLoading']]],[[2,'=='],[[6],[[7],[3,'goodsList']],[3,'length']],[1,0]]])
Z([3,'refresh'])
Z([[7],[3,'noData']])
Z([3,'changePlace'])
Z([3,'onShowStatus'])
Z([[7],[3,'bottomData']])
Z([3,'dotDownEnd'])
Z([3,'cartDot'])
Z([3,'closeCartLayer'])
Z(z[36])
Z([3,'openCartLayer'])
Z(z[38])
Z(z[24])
Z([[7],[3,'cartInfo']])
Z([3,'carts'])
Z([[7],[3,'keyboardShow']])
Z([3,'addressLayer'])
Z([[7],[3,'loginLayerData']])
Z([3,'addCartSuccess'])
Z([[7],[3,'query']])
Z([3,'true'])
Z([[7],[3,'showSpecModal']])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_38=true;
var x=['./pages/mendian_taro/pages/mergeOrder/mergeOrder.wxml','../../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_38_1()
var o6O=_v()
_(r,o6O)
if(_oz(z,0,e,s,gg)){o6O.wxVkey=1
var c8O=_v()
_(o6O,c8O)
if(_oz(z,1,e,s,gg)){c8O.wxVkey=1
var h9O=_n('storeTip-comp')
_rz(z,h9O,'showInformation',2,e,s,gg)
_(c8O,h9O)
}
c8O.wxXCkey=1
c8O.wxXCkey=3
}
var f7O=_v()
_(r,f7O)
if(_oz(z,3,e,s,gg)){f7O.wxVkey=1
var o0O=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var cAP=e_[x[0]].i
var oBP=_v()
_(o0O,oBP)
if(_oz(z,6,e,s,gg)){oBP.wxVkey=1
var eFP=_mz(z,'nav-bar',['bind:clickleft',7,'bind:getnavinfo',1,'bind:triggernavback',2,'navBarData',3],[],e,s,gg)
_(oBP,eFP)
}
var lCP=_v()
_(o0O,lCP)
if(_oz(z,11,e,s,gg)){lCP.wxVkey=1
}
var bGP=_mz(z,'sort',['bind:tabChange',12,'class',1,'style',2],[],e,s,gg)
_(o0O,bGP)
var aDP=_v()
_(o0O,aDP)
if(_oz(z,15,e,s,gg)){aDP.wxVkey=1
var oHP=_mz(z,'scroll-view',['bindscrolltolower',16,'class',1,'lowerThreshold',2,'scrollY',3,'style',4],[],e,s,gg)
var oJP=_v()
_(oHP,oJP)
var fKP=function(hMP,cLP,oNP,gg){
var oPP=_mz(z,'pro-item',['bind:cartUpdate',24,'bind:showKeyboard',1,'bind:showSpec',2,'binddetail',3,'deliveryRange',4,'pageType',5,'productItem',6,'skuNumItem',7,'storeStatus',8,'tipTypeCode',9],[],hMP,cLP,gg)
_(oNP,oPP)
return oNP
}
oJP.wxXCkey=4
_2z(z,22,fKP,e,s,gg,oJP,'productItem','index','skuId')
var xIP=_v()
_(oHP,xIP)
if(_oz(z,34,e,s,gg)){xIP.wxVkey=1
var lQP=_n('mloading')
_(xIP,lQP)
}
else{xIP.wxVkey=2
var aRP=_n('no-more')
_(xIP,aRP)
}
xIP.wxXCkey=1
xIP.wxXCkey=3
xIP.wxXCkey=3
_(aDP,oHP)
}
else if(_oz(z,35,e,s,gg)){aDP.wxVkey=2
var tSP=_mz(z,'no-data',['bindevent',36,'showInformation',1],[],e,s,gg)
_(aDP,tSP)
}
var eTP=_mz(z,'bottom-tab',['bindchangeplace',38,'bindshowevent',1,'bottomData',2],[],e,s,gg)
_(o0O,eTP)
var bUP=_mz(z,'cart-dot',['bind:downEnd',41,'id',1],[],e,s,gg)
_(o0O,bUP)
var oVP=_mz(z,'carts',['bind:closeCartLayer',43,'bind:refreshPageData',1,'bind:showCartPop',2,'bindchangeplace',3,'bindupdate',4,'cartInfo',5,'id',6],[],e,s,gg)
_(o0O,oVP)
var tEP=_v()
_(o0O,tEP)
if(_oz(z,50,e,s,gg)){tEP.wxVkey=1
}
var xWP=_n('address-layer')
_rz(z,xWP,'id',51,e,s,gg)
_(o0O,xWP)
var oXP=_n('login-layer')
_rz(z,oXP,'loginLayerData',52,e,s,gg)
_(o0O,oXP)
var fYP=_mz(z,'spec-modal',['bindaddCartSuccess',53,'query',1,'resetOnClose',2,'showSpecModal',3],[],e,s,gg)
_(o0O,fYP)
_ai(cAP,x[1],e_,x[0],63,4)
var cZP=_v()
_(o0O,cZP)
var h1P=_oz(z,58,e,s,gg)
var o2P=_gd(x[0],h1P,e_,d_)
if(o2P){
var c3P=_1z(z,57,e,s,gg) || {}
var cur_globalf=gg.f
cZP.wxXCkey=3
o2P(c3P,c3P,cZP,gg)
gg.f=cur_globalf
}
else _w(h1P,x[0],64,16)
oBP.wxXCkey=1
oBP.wxXCkey=3
lCP.wxXCkey=1
aDP.wxXCkey=1
aDP.wxXCkey=3
aDP.wxXCkey=3
tEP.wxXCkey=1
cAP.pop()
_(f7O,o0O)
}
o6O.wxXCkey=1
o6O.wxXCkey=3
f7O.wxXCkey=1
f7O.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/pages/mergeOrder/mergeOrder.wxml'] = [$gwx23_XC_38, './pages/mendian_taro/pages/mergeOrder/mergeOrder.wxml'];else __wxAppCode__['pages/mendian_taro/pages/mergeOrder/mergeOrder.wxml'] = $gwx23_XC_38( './pages/mendian_taro/pages/mergeOrder/mergeOrder.wxml' );
	;__wxRoute = "pages/mendian_taro/pages/mergeOrder/mergeOrder";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/pages/mergeOrder/mergeOrder.js";define("pages/mendian_taro/pages/mergeOrder/mergeOrder.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=Object.assign||function(t){for(var a=1;a<arguments.length;a++){var e=arguments[a];for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o])}return t},a=require("../../../../bases/page"),e=require("../../store/index"),o=require("../../utils/locationHelper"),r=require("../../utils/util"),i=require("../../utils/biz"),n=require("../../model/basedata"),s=require("./ptag"),d=require("../../utils/sfcCheck"),l=require("../../report/report"),c=require("../../report/constant");new a.JDPage((0,e.bindStore)((0,e.combineModules)(e.mergeOrder,e.cartLayer))({data:{loginLayerData:{hasImportLoginComponents:!0,isHideCloseLayerButton:!1},customNavbarData:{title:"",isCustom:!0,pageKey:"mendianSale",capsuleType:"miniReturn"},noStoreStatus:!1,pageNum:1,pageSize:10,hasMore:!1,noData:"noResult",isLoading:!0,showBtm:!1,range:!0,isIphoneX:(0,n.getGlobalData)().systemInfo.notch,isScroll:!0,tipBarHeight:0,promotionType:1,showSpecModal:!1,skuNums:{},specNums:{},specEvent:null},serverData:["goodsList","mergeTip","storeInfo","cartInfo"],actions:["getGoodsList","getMergeTips","getStoreInfo","getCartInfo"],onLoad:function(t){var a=this;i.bizHelper.pageViewReport(i.bizHelper.pageIds.mergeOrder,{pageQuery:{promotionId:t.promotionId,promotionType:t.promotionType,cartPop:t.cartPop}}),(0,n.defaultQuery)(t),wx.showLoading({title:"加载中..."}),(0,n.extendQuery)(t);var e=(0,n.getGlobalData)(),o=e.couponId,r=e.promotionId,s=1,d=0;o?(r=o,s=2):s=1,t.promotionType?(r=t.promotionId,s=t.promotionType):this.setData({formApp:!0}),t.cartPop&&(d=1),this.setData({promotionId:r,promotionType:s,fromCartPop:d}),(0,n.waitForDataInit)().then(function(){a.initData()})},onShow:function(){if((0,n.getGlobalData)().updateCartNum){(0,n.closeJumpFlag)();var t=this.selectComponent("#cart");t&&t.updatedCartNum(),this.updateBottomTab(),this.getMergeOrderTips()}else(0,n.getGlobalData)().onShowCarried&&((0,n.closeJumpFlag)(),this.updateBottomTab(!1));if((0,n.getGlobalData)().afterLoginTodoRequest){var a=(0,n.getGlobalData)("afterLoginTodoRequestNextCtrl");a&&a(),(0,n.closeLoginFlag)()}l.REPORT.pv({pageId:c.MERGE_PAGE_ID,pname:"凑单页"})},onUnload:function(){(0,n.jumpInnerPage)()},formatNumObj:function(t){var a={},e={};t&&Array.isArray(t)&&(t.forEach(function(t){a[t.skuId]=t;var o=t.productId;e[o]||(e[o]={list:[],skuNum:0}),e[o].list.push(t),e[o].skuNum+=t.skuNum,e[o].productId=t.productId}),this.setData({skuNums:a,specNums:e}))},initData:function(){var t=this,a=(0,n.getGlobalData)(),e=a.storeId,o=a.appId,r=a.venderId,i=a.orderLng,s=a.orderLat,l=a.locationId;this.getStoreInfo(this,{source:1,venderId:r,storeId:e,appId:o,orderLng:i,orderLat:s,locationId:l},function(a){var e=a.name,o=a.status,r=a.logoUrl,i=a.channelType,s=a.scfTag,l=a.newGoods;(0,n.setGlobalData)({channelType:i,storeName:e,isSfc:1==s,jumpToNewProductDetailPageSwitch:l}),(0,n.saveStoreImg)(r),(0,d.checkSfcStore)()?t.setData({noStoreStatus:!0}):(t.setData({storeStatus:o,storeName:e,customNavbarData:Object.assign(t.data.customNavbarData,{title:e})}),t.getMergeOrderTips(),t.updateBottomTab())}),this.getDataList()},getDataList:function(){var a=this,e=this.data,o=e.pageNum,r=e.pageSize,i=e.promotionId,s=e.promotionType,d=(0,n.getGlobalData)(),l=d.storeId,c=d.appId;this.getGoodsList(this,t({pageNum:o,pageSize:r,promotionId:i,promotionType:s,storeId:l,appId:c},this.sortParam),function(){a.loaded()},function(t){a.loaded(t)})},changePlace:function(t){this.updateAddressHandler(t)},getMergeOrderTips:function(){var t=this,a=this.data,e=a.promotionId,o=a.promotionType,r=(0,n.getGlobalData)(),i=r.storeId,s=r.appId,d=r.locationId,l=r.orderLng,c=r.orderLat,p=r.cartUUId,u=0;1==this.data.fromCartPop&&(u=1),this.getMergeTips(this,{uuid:p,promotionId:e,promotionType:o,storeId:i,appId:s,locationId:d,orderLng:l,orderLat:c,requestType:u},function(){wx.createSelectorQuery().select(".tip-bar").boundingClientRect(function(a){a&&t.setData({tipBarHeight:a.height})}).exec()})},loadMoreData:function(){var a=this;if(!this.loadedMore&&(this.loadedMore=!0,this.data.hasMore)){var e=(0,n.getGlobalData)(),o=e.storeId,r=e.appId,i=this.data,s=i.pageNum,d=i.pageSize,l=i.promotionId,c=i.promotionType;this.getGoodsList(this,t({pageNum:s,pageSize:d,promotionId:l,promotionType:c,storeId:o,appId:r},this.sortParam),function(){a.loadedMore=!1},function(){a.loadedMore=!1})}},loaded:function(t){wx.hideLoading(),this.setData({isLoading:!1}),t?"-1"==t?this.setData({noData:"netless"}):this.setData({noData:"noStore"}):0==this.data.goodsList.length&&this.setData({noData:"noResult"})},refresh:function(t){this.initData()},jumpDetail:(0,r.throttle)(function(t){var a=t.detail,e=a.skuId,o=a.prodName,i=a.imageUrl,d=a.originalPrice,l=a.jdPrice,c=a.promotionLabels,p={skuid:e,price:l,saleinfo:c&&c.length>0?c.toString():"",storeid:(0,n.getGlobalData)().storeId,venderid:(0,n.getGlobalData)().venderId,rec_broker:(0,n.getGlobalData)().rec_broker,source_rd:(0,n.getGlobalData)().source_rd};(0,s.addClickPtag)(s.CLICK_PTAG.goods,this.data.promotionType,p),(0,n.getGlobalData)().jumpToNewProductDetailPageSwitch?(0,r.gotoNewProductDetailPage)(e,(0,n.getGlobalData)().storeId,(0,n.getGlobalData)().venderId):(0,r.gotoMendianItem)(e,{name:o,imgUrl:i,originalPrice:d,jdPrice:l})},300),onShowStatus:function(t){console.log("底部组件显示状态",t.detail.isShow),this.setData({showBtm:t.detail.isShow})},updateAddressHandler:function(t){console.log("--- mergeOrder update address: ",t);var a=t.detail,e=a.orderLng,o=a.orderLat,r=a.locationId,i=a.addressText;(0,n.setGlobalData)({orderLng:e,orderLat:o,locationId:r,addressText:i}),this.updateBottomTab(!1)},updateBottomTab:function(){var t=this;!(arguments.length>0&&void 0!==arguments[0])||arguments[0]?(0,o.getAddress)().then(function(a){var e=a.lng,o=a.lat,r=a.locationId;(0,n.setGlobalData)({orderLng:e,orderLat:o,locationId:r}),t.getBottomTab()}).catch(function(){var a=(arguments.length>0&&void 0!==arguments[0]?arguments[0]:{}).errMsg;(void 0===a?"":a).includes("authorize:fail")&&(0,n.setGlobalData)({noLocationAuthorize:!0}),t.getBottomTab()}):this.getBottomTab()},cartLayerHide:function(t){this.data.cartInfo.cartGroup&&0==this.data.cartInfo.cartGroup.length&&t.data.cartLayerShow&&null!=t&&(t.cartLayerStatus(),(0,n.setGlobalData)({clearSuccess:!0}))},getBottomTab:function(){var t=this,a={},e=this.selectComponent("#carts");e&&e.data.cartLayerShow&&(a={detailFlag:1}),this.getCartInfo(this,a,function(){var a=t.data.cartInfo;a&&a.tinySkuInfos&&t.formatNumObj(a.tinySkuInfos),1==a.tipTypeCode?t.setData({range:!1}):t.setData({range:!0}),t.cartLayerHide(e)})},closeCartLayer:function(){this.setData({isScroll:!0})},openCartLayer:function(){this.setData({isScroll:!1})},onCartUpdate:function(t){var a=t.detail,e=a.type,o=a.cartInfo,r=a.cartPop;"clearCart"==e?this.updateBottomTab():(o&&(this.setData({cartInfo:o}),!o.tinySkuInfos||"1"!==o.cartPop&&"cartNum"===o.triggerSource||this.formatNumObj(o.tinySkuInfos)),"add"!=e&&"modifyAdd"!=e||1==r||(this.selectComponent("#cartDot").addToCart(t.detail.e),(0,s.addClickPtag)(s.CLICK_PTAG.addCart,this.data.promotionType))),this.getMergeOrderTips()},dotDownEnd:function(){this.selectComponent("#carts").dotDownEnd()},showKeyboard:function(){this.setData({keyboardShow:!0})},hideKeyboard:function(){this.setData({keyboardShow:!1})},getnavinfo:function(t){var a=t.detail.navHeight;this.setData({navHeight:a}),(0,n.setGlobalData)({navHeight:a})},goBack:function(){wx.navigateBack()},tabChange:function(t){"default"==t.detail.sortType?this.sortParam={}:this.sortParam=t.detail,(0,s.addClickPtag)(s.CLICK_PTAG["tab_"+t.detail.sortType],this.data.promotionType),this.setData({pageNum:1,hasMore:!1,noData:"noResult",isLoading:!0,goodsList:[]}),this.getDataList()},showSpec:function(t){this.setData({showSpecModal:!0,specEvent:t.detail.parentEv||t,query:{skuId:t.detail.skuId,storeId:(0,n.getGlobalData)().storeId,appId:(0,n.getGlobalData)().appId,locationId:(0,n.getGlobalData)().locationId,orderLng:(0,n.getGlobalData)().orderLng,orderLat:(0,n.getGlobalData)().orderLat}}),(0,s.addClickPtag)(s.CLICK_PTAG.selectSpec)},addCartSuccess:function(){(0,s.addClickPtag)(s.CLICK_PTAG.addCart),this.updateBottomTab(),this.selectComponent("#cartDot").addToCart(this.data.specEvent)},onShareAppMessage:function(){return(0,n.getShareInfo)()}}));
},{isPage:true,isComponent:true,currentFile:'pages/mendian_taro/pages/mergeOrder/mergeOrder.js'});require("pages/mendian_taro/pages/mergeOrder/mergeOrder.js");$gwx23_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_39 || [];
function gz$gwx23_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[7],[3,'qualificationNetStatus']],[1,false]])
Z([3,'refreshQua'])
Z([3,'netless'])
Z([[2,'=='],[[7],[3,'qualificationNetStatus']],[1,true]])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_39=true;
var x=['./pages/mendian_taro/pages/store/businessQualification/businessQualification.wxml','../../../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_39_1()
var l5P=e_[x[0]].i
var a6P=_v()
_(r,a6P)
if(_oz(z,0,e,s,gg)){a6P.wxVkey=1
var e8P=_mz(z,'storeTip-comp',['bindevent',1,'showInformation',1],[],e,s,gg)
_(a6P,e8P)
}
var t7P=_v()
_(r,t7P)
if(_oz(z,3,e,s,gg)){t7P.wxVkey=1
}
_ai(l5P,x[1],e_,x[0],28,2)
var b9P=_v()
_(r,b9P)
var o0P=_oz(z,5,e,s,gg)
var xAQ=_gd(x[0],o0P,e_,d_)
if(xAQ){
var oBQ=_1z(z,4,e,s,gg) || {}
var cur_globalf=gg.f
b9P.wxXCkey=3
xAQ(oBQ,oBQ,b9P,gg)
gg.f=cur_globalf
}
else _w(o0P,x[0],29,14)
a6P.wxXCkey=1
a6P.wxXCkey=3
t7P.wxXCkey=1
l5P.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/pages/store/businessQualification/businessQualification.wxml'] = [$gwx23_XC_39, './pages/mendian_taro/pages/store/businessQualification/businessQualification.wxml'];else __wxAppCode__['pages/mendian_taro/pages/store/businessQualification/businessQualification.wxml'] = $gwx23_XC_39( './pages/mendian_taro/pages/store/businessQualification/businessQualification.wxml' );
	;__wxRoute = "pages/mendian_taro/pages/store/businessQualification/businessQualification";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/pages/store/businessQualification/businessQualification.js";define("pages/mendian_taro/pages/store/businessQualification/businessQualification.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../bases/page"),a=require("../../../model/basedata"),i=require("../../../utils/biz"),t=require("../../../store/index");new e.JDPage((0,t.bindStore)(t.businessQualification)({data:{current:0,autoplay:!1,nextMargin:0,indicatorDots:!0,vertical:!1,circular:!1,interval:2e3,duration:500,previousMargin:0},serverData:["qualificationData","qualificationNetStatus"],actions:["getQualificationData"],onLoad:function(e){i.bizHelper.pageViewReport(i.bizHelper.pageIds.businessQualification,{pageQuery:e});var t=this;(0,a.extendQuery)(e),t.getQualificationData(t)},onShow:function(){this.setData({current:0})},onShareAppMessage:function(){return(0,a.getShareInfo)()},swiperChange:function(e){var a=this;"touch"==e.detail.source&&a.setData({current:e.detail.current})},refreshQua:function(){this.getQualificationData(this)}}));
},{isPage:true,isComponent:true,currentFile:'pages/mendian_taro/pages/store/businessQualification/businessQualification.js'});require("pages/mendian_taro/pages/store/businessQualification/businessQualification.js");$gwx23_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_40 || [];
function gz$gwx23_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'shopList']],[[2,'!'],[[7],[3,'isShowError']]]])
Z([3,'shopList'])
Z([[7],[3,'locationActive']])
Z([3,'updateAddressHandler'])
Z([[7],[3,'addressText']])
Z([3,'start'])
Z([1,true])
Z([3,'black'])
Z(z[4])
Z([3,'shop-list-box'])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'shopList']],[3,'range']]],[[2,'<='],[[6],[[6],[[7],[3,'shopList']],[3,'range']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'shopList']],[3,'range']])
Z([3,'index'])
Z([3,'goStoreHome'])
Z([a,[3,'shop-list-item '],[[2,'&&'],[[2,'=='],[[2,'-'],[[6],[[6],[[7],[3,'shopList']],[3,'range']],[3,'length']],[1,1]],[[7],[3,'index']]],[1,'line']]])
Z([[6],[[7],[3,'item']],[3,'storeId']])
Z([3,'shop-info'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'current']],[1,1]])
Z([[6],[[7],[3,'item']],[3,'distance']])
Z([[2,'&&'],[[7],[3,'shopList']],[[2,'>'],[[6],[[6],[[7],[3,'shopList']],[3,'out']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'shopList']],[3,'out']])
Z(z[12])
Z(z[13])
Z([a,z[14][1],[[2,'&&'],[[2,'=='],[[2,'-'],[[6],[[6],[[7],[3,'shopList']],[3,'out']],[3,'length']],[1,1]],[[7],[3,'index']]],[1,'line']]])
Z(z[15])
Z(z[18])
Z([[2,'>'],[[6],[[6],[[7],[3,'shopList']],[3,'out']],[3,'length']],[1,0]])
Z([[7],[3,'isShowError']])
Z([3,'refresh'])
Z([3,'netless'])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_40=true;
var x=['./pages/mendian_taro/pages/store/changeStore/changeStore.wxml','../../../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_40_1()
var cDQ=e_[x[0]].i
var hEQ=_v()
_(r,hEQ)
if(_oz(z,0,e,s,gg)){hEQ.wxVkey=1
var cGQ=_n('view')
_rz(z,cGQ,'class',1,e,s,gg)
var oHQ=_v()
_(cGQ,oHQ)
if(_oz(z,2,e,s,gg)){oHQ.wxVkey=1
var aJQ=_mz(z,'location',['bind:updateAddressHandler',3,'defaultText',1,'position',2,'showAll',3,'theme',4],[],e,s,gg)
_(oHQ,aJQ)
}
else{oHQ.wxVkey=2
var tKQ=_v()
_(oHQ,tKQ)
if(_oz(z,8,e,s,gg)){tKQ.wxVkey=1
}
tKQ.wxXCkey=1
}
var eLQ=_n('view')
_rz(z,eLQ,'class',9,e,s,gg)
var bMQ=_v()
_(eLQ,bMQ)
if(_oz(z,10,e,s,gg)){bMQ.wxVkey=1
}
var oNQ=_v()
_(eLQ,oNQ)
var xOQ=function(fQQ,oPQ,cRQ,gg){
var oTQ=_mz(z,'view',['bindtap',13,'class',1,'data-storeId',2],[],fQQ,oPQ,gg)
var cUQ=_n('view')
_rz(z,cUQ,'class',16,fQQ,oPQ,gg)
var oVQ=_v()
_(cUQ,oVQ)
if(_oz(z,17,fQQ,oPQ,gg)){oVQ.wxVkey=1
}
var lWQ=_v()
_(cUQ,lWQ)
if(_oz(z,18,fQQ,oPQ,gg)){lWQ.wxVkey=1
}
oVQ.wxXCkey=1
lWQ.wxXCkey=1
_(oTQ,cUQ)
_(cRQ,oTQ)
return cRQ
}
oNQ.wxXCkey=2
_2z(z,11,xOQ,e,s,gg,oNQ,'item','index','index')
bMQ.wxXCkey=1
_(cGQ,eLQ)
var lIQ=_v()
_(cGQ,lIQ)
if(_oz(z,19,e,s,gg)){lIQ.wxVkey=1
var aXQ=_v()
_(lIQ,aXQ)
var tYQ=function(b1Q,eZQ,o2Q,gg){
var f5Q=_mz(z,'view',['bindtap',22,'class',1,'data-storeId',2],[],b1Q,eZQ,gg)
var c6Q=_v()
_(f5Q,c6Q)
if(_oz(z,25,b1Q,eZQ,gg)){c6Q.wxVkey=1
}
c6Q.wxXCkey=1
_(o2Q,f5Q)
var o4Q=_v()
_(o2Q,o4Q)
if(_oz(z,26,b1Q,eZQ,gg)){o4Q.wxVkey=1
}
o4Q.wxXCkey=1
return o2Q
}
aXQ.wxXCkey=2
_2z(z,20,tYQ,e,s,gg,aXQ,'item','index','index')
}
else{lIQ.wxVkey=2
}
oHQ.wxXCkey=1
oHQ.wxXCkey=3
lIQ.wxXCkey=1
_(hEQ,cGQ)
}
var oFQ=_v()
_(r,oFQ)
if(_oz(z,27,e,s,gg)){oFQ.wxVkey=1
var h7Q=_mz(z,'storeTip',['bindevent',28,'showInformation',1],[],e,s,gg)
_(oFQ,h7Q)
}
_ai(cDQ,x[1],e_,x[0],68,2)
var o8Q=_v()
_(r,o8Q)
var c9Q=_oz(z,31,e,s,gg)
var o0Q=_gd(x[0],c9Q,e_,d_)
if(o0Q){
var lAR=_1z(z,30,e,s,gg) || {}
var cur_globalf=gg.f
o8Q.wxXCkey=3
o0Q(lAR,lAR,o8Q,gg)
gg.f=cur_globalf
}
else _w(c9Q,x[0],69,14)
hEQ.wxXCkey=1
hEQ.wxXCkey=3
oFQ.wxXCkey=1
oFQ.wxXCkey=3
cDQ.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/pages/store/changeStore/changeStore.wxml'] = [$gwx23_XC_40, './pages/mendian_taro/pages/store/changeStore/changeStore.wxml'];else __wxAppCode__['pages/mendian_taro/pages/store/changeStore/changeStore.wxml'] = $gwx23_XC_40( './pages/mendian_taro/pages/store/changeStore/changeStore.wxml' );
	;__wxRoute = "pages/mendian_taro/pages/store/changeStore/changeStore";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/pages/store/changeStore/changeStore.js";define("pages/mendian_taro/pages/store/changeStore/changeStore.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../bases/page"),t=require("../../../model/basedata"),a=require("../../../store/index"),r=require("../../../utils/biz");new e.JDPage((0,a.bindStore)(a.shopPage)({data:{addressText:"",isShowError:!1,noStoreIdTip:"",locationActive:!1,homeUrl:"/pages/mendian_taro/pages/index/index"},serverData:["shopList"],actions:["getShopList","getData"],mutations:["updateData"],onLoad:function(e){var a=this;r.bizHelper.pageViewReport(r.bizHelper.pageIds.changeStore),(0,t.extendQuery)(e);var o=(0,t.getGlobalData)().addressText;this.setData({addressText:o,noStoreIdTip:e&&e.locationActive?"，切换地址试试":"",locationActive:!(!e||!e.locationActive)}),(0,t.waitForDataInit)().then(function(){a.loadShopList()})},loadShopList:function(){var e=(0,t.getGlobalData)(),a=e.venderId,r=e.storeId,o=e.locationId,d=e.appId,i=e.orderLng,n=e.orderLat;this.getShopList(this,{venderId:a,storeId:r,locationId:o,appId:d,orderLng:i,orderLat:n})},goStoreHome:function(e){var a=e.currentTarget.dataset.storeid;a!==(0,t.getGlobalData)().storeId&&((0,t.setGlobalData)({storeId:a}),(0,t.markSwitchStore)());var r=getCurrentPages(),o=r.length;o>1&&this.data.homeUrl.includes(r[o-2].route)?wx.navigateBack({delta:1}):this.$goto(this.data.homeUrl,{storeId:a,venderId:(0,t.getGlobalData)("venderId")},"redirectTo")},updateAddressHandler:function(){var e=this,a=(0,t.getGlobalData)(),r={venderId:a.venderId,storeId:a.storeId,locationId:a.locationId,appId:a.appId,orderLng:a.orderLng,orderLat:a.orderLat};e.getShopList(e,r)},onShareAppMessage:function(){return(0,t.getShareInfo)()},refresh:function(){this.loadShopList()}}));
},{isPage:true,isComponent:true,currentFile:'pages/mendian_taro/pages/store/changeStore/changeStore.js'});require("pages/mendian_taro/pages/store/changeStore/changeStore.js");$gwx23_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_41 || [];
function gz$gwx23_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'shopList']],[[2,'!'],[[7],[3,'isShowError']]]])
Z([3,'shopList'])
Z([[7],[3,'locationActive']])
Z([3,'updateAddressHandler'])
Z([[7],[3,'addressText']])
Z([3,'start'])
Z([1,true])
Z([3,'black'])
Z(z[4])
Z([3,'shop-list-box'])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'shopList']],[3,'range']]],[[2,'<='],[[6],[[6],[[7],[3,'shopList']],[3,'range']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'shopList']],[3,'range']])
Z([3,'index'])
Z([3,'goStoreHome'])
Z([a,[3,'shop-list-item '],[[2,'&&'],[[2,'=='],[[2,'-'],[[6],[[6],[[7],[3,'shopList']],[3,'range']],[3,'length']],[1,1]],[[7],[3,'index']]],[1,'line']]])
Z([[6],[[7],[3,'item']],[3,'storeId']])
Z([3,'shop-info'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'current']],[1,1]])
Z([[6],[[7],[3,'item']],[3,'distance']])
Z([[2,'&&'],[[7],[3,'shopList']],[[2,'>'],[[6],[[6],[[7],[3,'shopList']],[3,'out']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'shopList']],[3,'out']])
Z(z[12])
Z(z[13])
Z([a,z[14][1],[[2,'&&'],[[2,'=='],[[2,'-'],[[6],[[6],[[7],[3,'shopList']],[3,'out']],[3,'length']],[1,1]],[[7],[3,'index']]],[1,'line']]])
Z(z[15])
Z(z[18])
Z([[2,'>'],[[6],[[6],[[7],[3,'shopList']],[3,'out']],[3,'length']],[1,0]])
Z([[7],[3,'isShowError']])
Z([3,'refresh'])
Z([3,'netless'])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_41=true;
var x=['./pages/mendian_taro/pages/store/changeStoreNav/changeStore.wxml','../../../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_41_1()
var tCR=e_[x[0]].i
var eDR=_v()
_(r,eDR)
if(_oz(z,0,e,s,gg)){eDR.wxVkey=1
var oFR=_n('view')
_rz(z,oFR,'class',1,e,s,gg)
var xGR=_v()
_(oFR,xGR)
if(_oz(z,2,e,s,gg)){xGR.wxVkey=1
var fIR=_mz(z,'location',['bind:updateAddressHandler',3,'defaultText',1,'position',2,'showAll',3,'theme',4],[],e,s,gg)
_(xGR,fIR)
}
else{xGR.wxVkey=2
var cJR=_v()
_(xGR,cJR)
if(_oz(z,8,e,s,gg)){cJR.wxVkey=1
}
cJR.wxXCkey=1
}
var hKR=_n('view')
_rz(z,hKR,'class',9,e,s,gg)
var oLR=_v()
_(hKR,oLR)
if(_oz(z,10,e,s,gg)){oLR.wxVkey=1
}
var cMR=_v()
_(hKR,cMR)
var oNR=function(aPR,lOR,tQR,gg){
var bSR=_mz(z,'view',['bindtap',13,'class',1,'data-storeId',2],[],aPR,lOR,gg)
var oTR=_n('view')
_rz(z,oTR,'class',16,aPR,lOR,gg)
var xUR=_v()
_(oTR,xUR)
if(_oz(z,17,aPR,lOR,gg)){xUR.wxVkey=1
}
var oVR=_v()
_(oTR,oVR)
if(_oz(z,18,aPR,lOR,gg)){oVR.wxVkey=1
}
xUR.wxXCkey=1
oVR.wxXCkey=1
_(bSR,oTR)
_(tQR,bSR)
return tQR
}
cMR.wxXCkey=2
_2z(z,11,oNR,e,s,gg,cMR,'item','index','index')
oLR.wxXCkey=1
_(oFR,hKR)
var oHR=_v()
_(oFR,oHR)
if(_oz(z,19,e,s,gg)){oHR.wxVkey=1
var fWR=_v()
_(oHR,fWR)
var cXR=function(oZR,hYR,c1R,gg){
var a4R=_mz(z,'view',['bindtap',22,'class',1,'data-storeId',2],[],oZR,hYR,gg)
var t5R=_v()
_(a4R,t5R)
if(_oz(z,25,oZR,hYR,gg)){t5R.wxVkey=1
}
t5R.wxXCkey=1
_(c1R,a4R)
var l3R=_v()
_(c1R,l3R)
if(_oz(z,26,oZR,hYR,gg)){l3R.wxVkey=1
}
l3R.wxXCkey=1
return c1R
}
fWR.wxXCkey=2
_2z(z,20,cXR,e,s,gg,fWR,'item','index','index')
}
else{oHR.wxVkey=2
}
xGR.wxXCkey=1
xGR.wxXCkey=3
oHR.wxXCkey=1
_(eDR,oFR)
}
var bER=_v()
_(r,bER)
if(_oz(z,27,e,s,gg)){bER.wxVkey=1
var e6R=_mz(z,'storeTip',['bindevent',28,'showInformation',1],[],e,s,gg)
_(bER,e6R)
}
_ai(tCR,x[1],e_,x[0],69,2)
var b7R=_v()
_(r,b7R)
var o8R=_oz(z,31,e,s,gg)
var x9R=_gd(x[0],o8R,e_,d_)
if(x9R){
var o0R=_1z(z,30,e,s,gg) || {}
var cur_globalf=gg.f
b7R.wxXCkey=3
x9R(o0R,o0R,b7R,gg)
gg.f=cur_globalf
}
else _w(o8R,x[0],70,14)
eDR.wxXCkey=1
eDR.wxXCkey=3
bER.wxXCkey=1
bER.wxXCkey=3
tCR.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/pages/store/changeStoreNav/changeStore.wxml'] = [$gwx23_XC_41, './pages/mendian_taro/pages/store/changeStoreNav/changeStore.wxml'];else __wxAppCode__['pages/mendian_taro/pages/store/changeStoreNav/changeStore.wxml'] = $gwx23_XC_41( './pages/mendian_taro/pages/store/changeStoreNav/changeStore.wxml' );
	;__wxRoute = "pages/mendian_taro/pages/store/changeStoreNav/changeStore";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/pages/store/changeStoreNav/changeStore.js";define("pages/mendian_taro/pages/store/changeStoreNav/changeStore.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../bases/page"),t=require("../../../model/basedata"),a=require("../../../store/index"),o=require("../../../utils/biz");new e.JDPage((0,a.bindStore)(a.shopPage)({data:{addressText:"",isShowError:!1,noStoreIdTip:"",locationActive:!1,homeUrl:"/pages/mendian_taro/pages/index/index"},serverData:["shopList"],actions:["getShopList","getData"],mutations:["updateData"],onLoad:function(e){var a=this;o.bizHelper.pageViewReport(o.bizHelper.pageIds.changeStoreNav,{pageQuery:e}),(0,t.extendQuery)(e);var r=(0,t.getGlobalData)().addressText,d=(0,t.getGlobalData)().systemInfo,s=d.statusBarHeight,i=d.system,n=(s=s||0)+(/ios/i.test(i)?44:48);this.setData({addressText:r,noStoreIdTip:e&&e.locationActive?"，切换地址试试":"",locationActive:!(!e||!e.locationActive),navHeight:n}),(0,t.waitForDataInit)().then(function(){a.loadShopList()})},loadShopList:function(){var e=(0,t.getGlobalData)(),a=e.venderId,o=e.storeId,r=e.locationId,d=e.appId,s=e.orderLng,i=e.orderLat;this.getShopList(this,{venderId:a,storeId:o,locationId:r,appId:d,orderLng:s,orderLat:i})},goStoreHome:function(e){var a=e.currentTarget.dataset.storeid;a!==(0,t.getGlobalData)().storeId&&((0,t.setGlobalData)({storeId:a}),"ios"===(0,t.getGlobalData)().systemInfo.platform&&(0,t.jumpInnerPage)());var o=getCurrentPages(),r=o.length;r>1&&this.data.homeUrl.includes(o[r-2].route)?wx.navigateBack({delta:1}):this.$goto(this.data.homeUrl,{storeId:a,venderId:(0,t.getGlobalData)("venderId")},"redirectTo")},updateAddressHandler:function(){var e=this,a=(0,t.getGlobalData)(),o={venderId:a.venderId,storeId:a.storeId,locationId:a.locationId,appId:a.appId,orderLng:a.orderLng,orderLat:a.orderLat};e.getShopList(e,o)},onShareAppMessage:function(){return(0,t.getShareInfo)()},refresh:function(){this.loadShopList()}}));
},{isPage:true,isComponent:true,currentFile:'pages/mendian_taro/pages/store/changeStoreNav/changeStore.js'});require("pages/mendian_taro/pages/store/changeStoreNav/changeStore.js");$gwx23_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_42 || [];
function gz$gwx23_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'search-con'])
Z([3,'onFocus'])
Z([3,'onKeyInput'])
Z([3,'searchData'])
Z([3,'search'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'keyWords']]],[[2,'!'],[[7],[3,'showSearchData']]]])
Z([3,'search-keys'])
Z([[2,'&&'],[[7],[3,'keyHistory']],[[2,'>'],[[6],[[7],[3,'keyHistory']],[3,'length']],[1,0]]])
Z([[7],[3,'keyHistory']])
Z([3,'index'])
Z([[2,'<'],[[7],[3,'index']],[1,12]])
Z([[2,'&&'],[[7],[3,'hotWords']],[[2,'>'],[[6],[[7],[3,'hotWords']],[3,'length']],[1,0]]])
Z([[7],[3,'hotWords']])
Z(z[9])
Z([[2,'<'],[[7],[3,'index']],[1,10]])
Z([[7],[3,'showSearchData']])
Z([3,'result-con'])
Z([[2,'>'],[[6],[[7],[3,'prodList']],[3,'length']],[1,0]])
Z([3,'tabChange'])
Z([3,'sort'])
Z(z[17])
Z([3,'loadMoreData'])
Z([3,'list'])
Z([3,'60'])
Z([[7],[3,'scrollTop']])
Z([[7],[3,'isScroll']])
Z([3,'productItem'])
Z([[7],[3,'prodList']])
Z([3,'skuId'])
Z([3,'onCartUpdate'])
Z([3,'showKeyboard'])
Z([3,'showSpec'])
Z([3,'jumpDetail'])
Z([[7],[3,'range']])
Z(z[4])
Z([[7],[3,'productItem']])
Z([[2,'?:'],[[6],[[7],[3,'productItem']],[3,'hasSales']],[[6],[[7],[3,'specNums']],[[6],[[7],[3,'productItem']],[3,'productId']]],[[6],[[7],[3,'skuNums']],[[6],[[7],[3,'productItem']],[3,'skuId']]]])
Z([[7],[3,'storeStatus']])
Z([[2,'&&'],[[7],[3,'cartInfo']],[[6],[[7],[3,'cartInfo']],[3,'tipTypeCode']]])
Z([[7],[3,'hasMore']])
Z([3,'changePlace'])
Z([3,'onShowStatus'])
Z([[7],[3,'bottomData']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isLoading']]],[[2,'=='],[[6],[[7],[3,'prodList']],[3,'length']],[1,0]]])
Z([3,'refresh'])
Z([[7],[3,'noData']])
Z([3,'dotDownEnd'])
Z([3,'cartDot'])
Z([3,'closeCartLayer'])
Z([3,'openCartLayer'])
Z(z[40])
Z(z[29])
Z([[7],[3,'cartInfo']])
Z([3,'carts'])
Z([[7],[3,'keyboardShow']])
Z([3,'addressLayer'])
Z([3,'addCartSuccess'])
Z([[7],[3,'query']])
Z([3,'true'])
Z([[7],[3,'showSpecModal']])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_42=true;
var x=['./pages/mendian_taro/pages/store/search/search.wxml','../../../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_42_1()
var cBS=_n('view')
_rz(z,cBS,'class',0,e,s,gg)
var hCS=e_[x[0]].i
var oFS=_mz(z,'search',['bindfocus',1,'bindinput',1,'bindsearch',2,'id',3],[],e,s,gg)
_(cBS,oFS)
var oDS=_v()
_(cBS,oDS)
if(_oz(z,5,e,s,gg)){oDS.wxVkey=1
var lGS=_n('view')
_rz(z,lGS,'class',6,e,s,gg)
var aHS=_v()
_(lGS,aHS)
if(_oz(z,7,e,s,gg)){aHS.wxVkey=1
var eJS=_v()
_(aHS,eJS)
var bKS=function(xMS,oLS,oNS,gg){
var cPS=_v()
_(oNS,cPS)
if(_oz(z,10,xMS,oLS,gg)){cPS.wxVkey=1
}
cPS.wxXCkey=1
return oNS
}
eJS.wxXCkey=2
_2z(z,8,bKS,e,s,gg,eJS,'item','index','index')
}
var tIS=_v()
_(lGS,tIS)
if(_oz(z,11,e,s,gg)){tIS.wxVkey=1
var hQS=_v()
_(tIS,hQS)
var oRS=function(oTS,cSS,lUS,gg){
var tWS=_v()
_(lUS,tWS)
if(_oz(z,14,oTS,cSS,gg)){tWS.wxVkey=1
}
tWS.wxXCkey=1
return lUS
}
hQS.wxXCkey=2
_2z(z,12,oRS,e,s,gg,hQS,'item','index','index')
}
aHS.wxXCkey=1
tIS.wxXCkey=1
_(oDS,lGS)
}
var cES=_v()
_(cBS,cES)
if(_oz(z,15,e,s,gg)){cES.wxVkey=1
var eXS=_n('view')
_rz(z,eXS,'class',16,e,s,gg)
var bYS=_v()
_(eXS,bYS)
if(_oz(z,17,e,s,gg)){bYS.wxVkey=1
var f3S=_mz(z,'sort',['bind:tabChange',18,'class',1],[],e,s,gg)
_(bYS,f3S)
}
var oZS=_v()
_(eXS,oZS)
if(_oz(z,20,e,s,gg)){oZS.wxVkey=1
var c4S=_mz(z,'scroll-view',['bindscrolltolower',21,'class',1,'lowerThreshold',2,'scrollTop',3,'scrollY',4],[],e,s,gg)
var o6S=_v()
_(c4S,o6S)
var c7S=function(l9S,o8S,a0S,gg){
var eBT=_mz(z,'pro-item',['bind:cartUpdate',29,'bind:showKeyboard',1,'bind:showSpec',2,'binddetail',3,'deliveryRange',4,'pageType',5,'productItem',6,'skuNumItem',7,'storeStatus',8,'tipTypeCode',9],[],l9S,o8S,gg)
_(a0S,eBT)
return a0S
}
o6S.wxXCkey=4
_2z(z,27,c7S,e,s,gg,o6S,'productItem','index','skuId')
var h5S=_v()
_(c4S,h5S)
if(_oz(z,39,e,s,gg)){h5S.wxVkey=1
var bCT=_n('mloading')
_(h5S,bCT)
}
else{h5S.wxVkey=2
var oDT=_n('no-more')
_(h5S,oDT)
}
h5S.wxXCkey=1
h5S.wxXCkey=3
h5S.wxXCkey=3
_(oZS,c4S)
}
var xET=_mz(z,'bottom-tab',['bindchangeplace',40,'bindshowevent',1,'bottomData',2],[],e,s,gg)
_(eXS,xET)
var x1S=_v()
_(eXS,x1S)
if(_oz(z,43,e,s,gg)){x1S.wxVkey=1
var oFT=_mz(z,'no-data',['bindevent',44,'showInformation',1],[],e,s,gg)
_(x1S,oFT)
}
var fGT=_mz(z,'cart-dot',['bind:downEnd',46,'id',1],[],e,s,gg)
_(eXS,fGT)
var cHT=_mz(z,'carts',['bind:closeCartLayer',48,'bind:showCartPop',1,'bindchangeplace',2,'bindupdate',3,'cartInfo',4,'id',5],[],e,s,gg)
_(eXS,cHT)
var o2S=_v()
_(eXS,o2S)
if(_oz(z,54,e,s,gg)){o2S.wxVkey=1
}
bYS.wxXCkey=1
bYS.wxXCkey=3
oZS.wxXCkey=1
oZS.wxXCkey=3
x1S.wxXCkey=1
x1S.wxXCkey=3
o2S.wxXCkey=1
_(cES,eXS)
}
var hIT=_n('address-layer')
_rz(z,hIT,'id',55,e,s,gg)
_(cBS,hIT)
var oJT=_mz(z,'spec-modal',['bindaddCartSuccess',56,'query',1,'resetOnClose',2,'showSpecModal',3],[],e,s,gg)
_(cBS,oJT)
_ai(hCS,x[1],e_,x[0],68,4)
var cKT=_v()
_(cBS,cKT)
var oLT=_oz(z,61,e,s,gg)
var lMT=_gd(x[0],oLT,e_,d_)
if(lMT){
var aNT=_1z(z,60,e,s,gg) || {}
var cur_globalf=gg.f
cKT.wxXCkey=3
lMT(aNT,aNT,cKT,gg)
gg.f=cur_globalf
}
else _w(oLT,x[0],69,16)
oDS.wxXCkey=1
cES.wxXCkey=1
cES.wxXCkey=3
hCS.pop()
_(r,cBS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/pages/store/search/search.wxml'] = [$gwx23_XC_42, './pages/mendian_taro/pages/store/search/search.wxml'];else __wxAppCode__['pages/mendian_taro/pages/store/search/search.wxml'] = $gwx23_XC_42( './pages/mendian_taro/pages/store/search/search.wxml' );
	;__wxRoute = "pages/mendian_taro/pages/store/search/search";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/pages/store/search/search.js";define("pages/mendian_taro/pages/store/search/search.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=Object.assign||function(t){for(var a=1;a<arguments.length;a++){var e=arguments[a];for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o])}return t},a=require("../../../store/index"),e=require("../../../utils/locationHelper"),o=require("../../../utils/util"),s=require("../../../utils/biz"),r=require("../../../model/basedata"),i=require("./ptag"),n=require("../../../../../bases/page"),d=require("../../../report/report"),c=require("../../../report/constant");new n.JDPage((0,a.bindStore)((0,a.combineModules)(a.search,a.cartLayer))({data:{noData:"noResult",pageNum:1,pageSize:10,hasMore:!1,isLoading:!0,showBtm:!1,range:!0,isIphoneX:(0,r.getGlobalData)().systemInfo.notch,scrollTop:0,isScroll:!0,showSpecModal:!1,skuNums:{},specNums:{},specEvent:null},serverData:["cartInfo","suggestList","keyHistory","hotWords","prodList","hasMore"],actions:["getSearchDataList","getSuggestion","getHotWord","getSearchHistory","saveSearchHistory","getCartInfo"],onLoad:function(t){s.bizHelper.pageViewReport(s.bizHelper.pageIds.search),this.initData(),(0,r.extendQuery)(t),this.initFocusNext=null},onShow:function(){if((0,r.getGlobalData)().updateCartNum){(0,r.closeJumpFlag)();var t=this.selectComponent("#cart");t&&t.updatedCartNum(),this.updateBottomTab()}else(0,r.getGlobalData)().onShowCarried&&((0,r.closeJumpFlag)(),this.updateBottomTab(!1));if((0,r.getGlobalData)().afterLoginTodoRequest){var a=(0,r.getGlobalData)("afterLoginTodoRequestNextCtrl");a&&a(),(0,r.closeLoginFlag)()}var e=this.selectComponent("#carts");e&&e.couponCartStatusUpdate(),d.REPORT.pv({pageId:c.SEARCH_PAGE_ID,pname:"门店搜索结果页"})},searchBoxBlur:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:function(){};this.selectComponent("#search").setData({isFocus:!1},t)},onHide:function(){this.searchBoxBlur()},onUnload:function(){(0,r.jumpInnerPage)()},formatNumObj:function(t){var a={},e={};t&&Array.isArray(t)&&(t.forEach(function(t){a[t.skuId]=t;var o=t.productId;e[o]||(e[o]={list:[],skuNum:0}),e[o].list.push(t),e[o].skuNum+=t.skuNum,e[o].productId=t.productId}),this.setData({skuNums:a,specNums:e}))},initData:function(){var t=(0,r.getGlobalData)(),a=t.storeId,e=t.deviceUUId,o=t.storeStatus,s=t.appId;this.setData({storeStatus:o}),this.searchComp=this.selectComponent("#search"),this.getSearchHistory(this,{storeId:a,uuid:e,appId:s}),this.updateBottomTab()},onKeyInput:function(t){var a=t.detail.value;this.setData({keyWords:a})},delHistory:function(){var t=this;(0,i.addClickPtag)(i.CLICK_PTAG.clearHistory),wx.showModal({title:"",content:"确定清空全部搜索历史吗",success:function(a){if(a.confirm){var e=(0,r.getGlobalData)(),o=e.storeId,s=e.deviceUUId,i=e.appId;t.getSearchHistory(t,{storeId:o,uuid:s,delall:1,appId:i})}else a.cancel&&console.log("用户点击取消")}})},selectKey:function(t){var a=this;wx.showLoading({title:"加载中..."}),this.waitAfterFocus().then(function(){var e=t.target.dataset,o=e.type,s=e.value;(0,i.addClickPtag)(i.CLICK_PTAG.searchHistory),a.setData({keyWords:s}),a.searchData(o),a.$setTimeout(function(){a.searchComp.setData({keyWords:s,showSuggest:!1,showClose:!1})},50)})},searchData:function(a){var e=this;wx.showLoading({title:"加载中..."}),(0,i.addClickPtag)(i.CLICK_PTAG.doSearch);var o=(0,r.getGlobalData)(),s=o.storeId,n=o.appId,d=this.data,c=d.keyWords,l=d.pageSize,u=!1;a&&a.detail&&(c=a.detail.value,u=a.detail.needClearSort),this.setData({pageNum:1,keyWords:c,showSearchData:!0,scrollTop:0,showSpecModal:!1}),u&&(this.sortParam={}),this.getSearchDataList(this,t({pageNum:1,pageSize:l,key:c,appId:n,storeId:s},this.sortParam),function(){e.loaded(),e.saveSearchHistory(e,c)},function(){e.loaded("exp")})},onFocus:function(){var t=this;this.setData({pageNum:1,showSearchData:!1,prodList:[],isLoading:!0}),this.$setTimeout(function(){"function"==typeof t.initFocusNext?t.initFocusNext():t.initFocusNext=!0},0)},waitAfterFocus:function(){var t=this;return new Promise(function(a){t.initFocusNext?a():t.initFocusNext=a})},loadMoreData:function(){var a=this;if(!this.loadedMore&&this.data.hasMore){this.loadedMore=!0;var e=(0,r.getGlobalData)(),o=e.storeId,s=e.appId,i=this.data,n=i.pageNum,d=i.pageSize,c=i.keyWords;this.getSearchDataList(this,t({pageNum:n,pageSize:d,key:c,appId:s,storeId:o},this.sortParam),function(){a.loadedMore=!1},function(){a.loadedMore=!1})}},loaded:function(t){wx.hideLoading(),this.searchBoxBlur(),this.setData({isLoading:!1}),"exp"==t?this.setData({noData:"netless"}):0==this.data.prodList.length&&((0,i.addExposure)(i.EXPOSURE_PTAG.noRes),this.setData({noData:"noResult"}))},changePlace:function(t){this.updateAddressHandler(t)},refresh:function(t){this.searchData()},jumpDetail:(0,o.throttle)(function(t){var a=t.detail,e=a.skuId,s=a.prodName,i=a.imageUrl,n=a.originalPrice,d=a.jdPrice;(0,r.getGlobalData)().jumpToNewProductDetailPageSwitch?(0,o.gotoNewProductDetailPage)(e,(0,r.getGlobalData)().storeId,(0,r.getGlobalData)().venderId):(0,o.gotoMendianItem)(e,{name:s,imgUrl:i,originalPrice:n,jdPrice:d})},300),onShowStatus:function(t){console.log("底部组件显示状态",t.detail.isShow),this.setData({showBtm:t.detail.isShow})},updateAddressHandler:function(t){console.log("--- search update address: ",t);var a=t.detail,e=a.orderLng,o=a.orderLat,s=a.locationId,i=a.addressText;(0,r.setGlobalData)({orderLng:e,orderLat:o,locationId:s,addressText:i}),this.updateBottomTab(!1)},updateBottomTab:function(){var t=this;!(arguments.length>0&&void 0!==arguments[0])||arguments[0]?(0,e.getAddress)().then(function(a){var e=a.lng,o=a.lat,s=a.locationId;(0,r.setGlobalData)({orderLng:e,orderLat:o,locationId:s}),t.getBottomTab()}).catch(function(){var a=(arguments.length>0&&void 0!==arguments[0]?arguments[0]:{}).errMsg;(void 0===a?"":a).includes("authorize:fail")&&(0,r.setGlobalData)({noLocationAuthorize:!0}),t.getBottomTab()}):this.getBottomTab()},cartLayerHide:function(t){this.data.cartInfo.cartGroup&&0==this.data.cartInfo.cartGroup.length&&null!=t&&t.data.cartLayerShow&&(t.cartLayerStatus(),(0,r.setGlobalData)({clearSuccess:!0}))},getBottomTab:function(){var t=this,a={},e=this.selectComponent("#carts");e&&e.data.cartLayerShow&&(a={detailFlag:1}),this.getCartInfo(this,a,function(){var a=t.data.cartInfo;a&&a.tinySkuInfos&&t.formatNumObj(a.tinySkuInfos),1==a.tipTypeCode?t.setData({range:!1}):t.setData({range:!0}),t.cartLayerHide(e)})},onShareAppMessage:function(){return(0,r.getShareInfo)()},closeCartLayer:function(){this.setData({isScroll:!0})},openCartLayer:function(){this.setData({isScroll:!1})},onCartUpdate:function(t){var a=t.detail,e=a.type,o=a.cartInfo,s=a.cartPop;"clearCart"==e?this.updateBottomTab():(o&&(this.setData({cartInfo:o}),!o.tinySkuInfos||"1"!==o.cartPop&&"cartNum"===o.triggerSource||this.formatNumObj(o.tinySkuInfos)),"add"!=e&&"modifyAdd"!=e||1==s||(this.selectComponent("#cartDot").addToCart(t.detail.e),(0,i.addClickPtag)(i.CLICK_PTAG.addCart)))},dotDownEnd:function(){this.selectComponent("#carts").dotDownEnd()},showCartModal:function(){this.data.cartLayerShow?this.setData({cartLayerShow:!1}):this.setData({cartLayerShow:!0})},showKeyboard:function(){this.setData({keyboardShow:!0})},hideKeyboard:function(){this.setData({keyboardShow:!1})},tabChange:function(t){"default"==t.detail.sortType?this.sortParam={}:this.sortParam=t.detail,this.searchData()},showSpec:function(t){this.setData({showSpecModal:!0,specEvent:t.detail.parentEv||t,query:{skuId:t.detail.skuId,storeId:(0,r.getGlobalData)().storeId,appId:(0,r.getGlobalData)().appId,locationId:(0,r.getGlobalData)().locationId,orderLng:(0,r.getGlobalData)().orderLng,orderLat:(0,r.getGlobalData)().orderLat}}),(0,i.addClickPtag)(i.CLICK_PTAG.selectSpec)},addCartSuccess:function(){(0,i.addClickPtag)(i.CLICK_PTAG.addCart),this.updateBottomTab(),this.selectComponent("#cartDot").addToCart(this.data.specEvent)}}));
},{isPage:true,isComponent:true,currentFile:'pages/mendian_taro/pages/store/search/search.js'});require("pages/mendian_taro/pages/store/search/search.js");