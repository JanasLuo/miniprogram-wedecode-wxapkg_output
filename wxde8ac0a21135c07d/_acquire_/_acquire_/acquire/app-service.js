var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('acquire/caster/com-collect-modal/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('acquire/caster/com-comment-modal/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('acquire/caster/com-coupon-empty/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('acquire/caster/com-ctr-modal/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('acquire/caster/com-env-change/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('acquire/caster/com-fans-toast/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('acquire/caster/com-group-explain-modal/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('acquire/caster/com-group-module/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('acquire/caster/com-guide-modal/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('acquire/caster/com-login-guide/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('acquire/caster/com-marketing-modal/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('acquire/caster/com-merchant-list/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('acquire/caster/com-network-error/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('acquire/caster/com-ticket-modal/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('acquire/caster/com-ticket-module/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('acquire/caster/page-evaluate-auth/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('acquire/caster/page-marketing-code/index',{"usingComponents":{"com-comment-modal":"../com-comment-modal/index","com-marketing-modal":"../com-marketing-modal/index","com-collect-modal":"../com-collect-modal/index","com-network-error":"../com-network-error/index","com-login-guide":"../com-login-guide/index"}});__wxCodeSpace__.addComponentStaticConfig('acquire/caster/page-near-recommend/index',{"usingComponents":{"com-ticket-modal":"../com-ticket-modal/index","com-ticket-module":"../com-ticket-module/index","com-merchant-list":"../com-merchant-list/index"}});__wxCodeSpace__.addComponentStaticConfig('acquire/caster/page-pay-result/index',{"usingComponents":{"com-group-module":"../com-group-module/index","com-coupon-empty":"../com-coupon-empty/index","com-ctr-modal":"../com-ctr-modal/index","com-fans-toast":"../com-fans-toast/index","com-group-explain-modal":"../com-group-explain-modal/index","com-comment-modal":"../com-comment-modal/index","com-network-error":"../com-network-error/index","com-guide-modal":"../com-guide-modal/index","com-login-guide":"../com-login-guide/index","com-env-change":"../com-env-change/index"}});__wxCodeSpace__.addComponentStaticConfig('acquire/caster/page-webview-h5/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('acquire/components/keyboard/keyboard',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('acquire/components/payErrorModal/payErrorModal',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('acquire/pages/dynamic/index',{"usingComponents":{"dynamic":"../../../dynamic/dynamic"},"enablePullDownRefresh":true});__wxCodeSpace__.addComponentStaticConfig('acquire/pages/pay/index',{"navigationBarBackgroundColor":"#FFD100","navigationBarTextStyle":"black","navigationBarTitleText":"向商家付款","backgroundColor":"#ffd100","disableScroll":true,"usingComponents":{"keyboard":"../../components/keyboard/keyboard","pay-error-modal":"../../components/payErrorModal/payErrorModal"}});/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx84=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx84 || [];
__WXML_GLOBAL__.ops_set.$gwx84=z;
__WXML_GLOBAL__.ops_init.$gwx84=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx84";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx84();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("acquire/api/marketingApis.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../config/host"),t=require("../util/request"),r=t.get,c=t.post;module.exports={getMerchantNameApi:function(t){return r("".concat(e.SERVER_HOST,"/sdptcashier/pay/mchname"),t)},createPayOrderApi:function(t){return c("".concat(e.SERVER_HOST,"/sdptcashier/pay/precreate"),t)},reportUserActionApi:function(t){return c("".concat(e.SERVER_HOST,"/notify/userActionNotify"),t)}};
},{isPage:false,isComponent:false,currentFile:'acquire/api/marketingApis.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("acquire/caster/js-api-marketing-code/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../js-util-request/index");module.exports={addFavorites:function(e){return t.post("/marketing/favorite/addbatch",e)},receiveMchCoupon:function(e){return t.post("/marketing/adxcoupon/receive",e)},getMarketingInfo:function(e){return t.post("/marketing/qrcode/query",e)},updateMTEvaluate:function(e){return t.post("/comment/mt_recommend_push",e)},authCallback:function(e){return t.post("/comment/auth/callback",e)},resultCallback:function(e){return t.post("/comment/result/callback",e)},getMerchantInfo:function(e){return t.post("/marketing/mch_info/query",e)}};
},{isPage:false,isComponent:false,currentFile:'acquire/caster/js-api-marketing-code/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("acquire/caster/js-api-near-recommend/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../js-util-request/index");module.exports={getNearRecommendInfoApi:function(r){return e.post("/mkt/rec/near",r)}};
},{isPage:false,isComponent:false,currentFile:'acquire/caster/js-api-near-recommend/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("acquire/caster/js-api-pay-result/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../js-util-request/index");module.exports={getPaymentResult:function(e){return t.get("/query/unified_result",e)},addFansGroup:function(e){return t.post("/marketing/fansgroup/join",e)},addFavorites:function(e){return t.post("/marketing/favorite/addbatch",e)},receiveMchCoupon:function(e){return t.post("/marketing/coupon/receive",e)},updateMTEvaluate:function(e){return t.post("/comment/mt_recommend_push",e)},authCallback:function(e){return t.post("/comment/auth/callback",e)},resultCallback:function(e){return t.post("/comment/result/callback",e)},queryAuth:function(e){return t.post("/comment/auth/query",e)}};
},{isPage:false,isComponent:false,currentFile:'acquire/caster/js-api-pay-result/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("acquire/caster/js-config-appid/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={KE_MAN_MAN:"wx2474b0aaa92636f1",DIAN_PING:"wx734c1ad7b3562129",WRITE_DIAN_PING:"wxd2dc491d7e28fe28"};
},{isPage:false,isComponent:false,currentFile:'acquire/caster/js-config-appid/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("acquire/caster/js-config-host/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={host:"https://sdptcashier-pay.meituan.com"};
},{isPage:false,isComponent:false,currentFile:'acquire/caster/js-config-host/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("acquire/caster/js-config-monitor/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={paymentPagePV:"payment_page_pv",paymentResultPV:"payment_result_pv",launchPayment:"launch_payment",paymentFail:"payment_fail",toResultPage:"to_result_page"};
},{isPage:false,isComponent:false,currentFile:'acquire/caster/js-config-monitor/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("acquire/caster/js-config-pagePath/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../@babel/runtime/helpers/createClass"),i=(require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("acquire",{privacyMode:!1}),require("../js-util/index")),a=i.getEnv,u=i.isMMP,r=new(function(){function i(){e(this,i),this.key=u()?"mmp":"wx"}return t(i,[{key:"couponPage",value:function(){var e=a();return{wx:"/my-coupon/pages/coupons/coupons",mmp:["test","dev"].includes(e)?"imeituan://www.meituan.com/web?notitlebar=1&url=http%3A%2F%2Fssr.fe.test.sankuai.com%2Fmeituan-voucher%2Fhome.html":"imeituan://www.meituan.com/web?notitlebar=1&url=https%3A%2F%2Fcoupon.meituan.com%2Fvoucher%2Fhome.html"}[this.key]}},{key:"wmPoiPage",value:function(e){return{wx:"/waimai/packages/restaurant_bak/restaurant/restaurant?poi_id=".concat(e),mmp:"imeituan://www.meituan.com/takeout/foods?poi_id=".concat(e)}[this.key]}}]),i}());module.exports=r;
},{isPage:false,isComponent:false,currentFile:'acquire/caster/js-config-pagePath/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("acquire/caster/js-lx-config/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={pagePayResult:{PV:"c_offline_payment_a1jykyh8",couponModule:{MV:"b_offline_payment_hfwuv0lp_mv",MC:"b_offline_payment_hfwuv0lp_mc"},fansGroupModule:{MV:"b_offline_payment_wst7es3w_mv",MC:"b_offline_payment_wst7es3w_mc"},rightsMainBtnModule:{MV:"b_offline_payment_2qk88ofg_mv",MC:"b_offline_payment_2qk88ofg_mc"},commentModule:{MV:"b_offline_payment_yt6dcgbi_mv",MC:"b_offline_payment_yt6dcgbi_mc"},collectModule:{MV:"b_offline_payment_x2pxhe2l_mv",MC:"b_offline_payment_x2pxhe2l_mc"},adModule:{MV:"b_offline_payment_oef7toy2_mv",MC:"b_offline_payment_oef7toy2_mc"},CTRModal:{MV:"b_offline_payment_mkqj7t0j_mv",MC:"b_offline_payment_mkqj7t0j_mc"},CTRModalCloseBtn:{MC:"b_offline_payment_mkz7kxh7_mc"},couponEntranceModal:{MV:"b_offline_payment_itc41duk_mv",MC:"b_offline_payment_itc41duk_mc",closeBtn:{MC:"b_offline_payment_j11upsn0_mc"}},couponEntrancePage:{MV:"b_offline_payment_xxhpqrd2_mv",MC:"b_offline_payment_xxhpqrd2_mc"},loginGuideBtn:{MV:"b_offline_payment_s28ms5d6_mv",MC:"b_offline_payment_s28ms5d6_mc"}},pageNearRecommend:{PV:"c_offline_payment_9g6r8iqy",couponModal:{MV:"b_offline_payment_t9mtm2ed_mv",getCouponBtn:{MC:"b_offline_payment_p2k3aano_mc"},coupon:{MV:"b_offline_payment_x2avq5yd_mv"},closeBtn:{MC:"b_offline_payment_q1vrv3d8_mc"}},couponModule:{MV:"b_offline_payment_3bfhi9ul_mv",MC:"b_offline_payment_3bfhi9ul_mc"},merchantList:{MV:"b_offline_payment_vk4wf3hm_mv",MC:"b_offline_payment_vk4wf3hm_mc"}},pageMarketingCode:{PV:"c_offline_payment_gjdk16kt",couponModal:{MV:"b_offline_payment_7b5c9tsv_mv",MC:"b_offline_payment_7b5c9tsv_mc"},merchantInfo:{MC:"b_offline_payment_6izdxgr6_mc"},couponModule:{MV:"b_offline_payment_giq0ade4_mv",MC:"b_offline_payment_giq0ade4_mc"},pageRightsMainBtn:{MV:"b_offline_payment_1qon3du4_mv",MC:"b_offline_payment_1qon3du4_mc"},collectModule:{MV:"b_offline_payment_7rfsn62c_mv",MC:"b_offline_payment_7rfsn62c_mc"},commentModule:{MV:"b_offline_payment_s8lehg9y_mv",MC:"b_offline_payment_s8lehg9y_mc"},activityEntry:{MC:"b_offline_payment_utlgme9w_mc"},loginGuideModal:{MV:"b_offline_payment_4cbbvdkl_mv",MC:"b_offline_payment_4cbbvdkl_mc"},loginGuideBtn:{MV:"b_offline_payment_4vvh85hy_mv",MC:"b_offline_payment_4vvh85hy_mc"}}};
},{isPage:false,isComponent:false,currentFile:'acquire/caster/js-lx-config/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("acquire/caster/js-lx/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/classCallCheck"),n=require("../../../@babel/runtime/helpers/createClass"),a=require("../js-util/index").log,i=getApp().lx,o=new(function(){function o(){t(this,o)}return n(o,[{key:"pv",value:function(t){var n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},o={custom:e({},n)};a.info("LX页面PV",t,o),i.pageView(t,o,{category:"offline_payment"})}},{key:"pd",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},n={custom:e({},t)};a.info("LX页面PD",n),i.pageDisappear(n,{category:"offline_payment"})}},{key:"mc",value:function(t){var n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},o=e({},n);a.info("LX模块mc",t,o),i.moduleClick(t,o,{category:"offline_payment"})}},{key:"mv",value:function(t){var n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},o=e({},n);a.info("LX模块mv",t,o),i.moduleView(t,o,{category:"offline_payment"})}},{key:"setTagWithCtx",value:function(e,t,n){a.info("LX 设置tag",t,n),i.setTagWithCtx(e,t,n)}},{key:"clearTag",value:function(e){a.info("LX 清除tag"),i.clearTag(e)}}]),o}());module.exports={LX:o};
},{isPage:false,isComponent:false,currentFile:'acquire/caster/js-lx/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("acquire/caster/js-monitor/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,r=require("../../../@babel/runtime/helpers/objectSpread2"),o=require("../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../@babel/runtime/helpers/createClass"),i=require("../js-util/index"),n=getApp(),s=new(function(){function s(){o(this,s),n.owl&&(this.isDev="production"!==i.getEnv(),this.init())}return t(s,[{key:"init",value:function(){var r={project:"com.sankuai.fspfepayresource.paymarketing.miniapp",devMode:this.isDev,resource:{sample:1,errSample:1,delay:0,sampleApi:1},autoCatch:{pv:!1,console:!0}};e||(e=new n.owl.OWL(r))}},{key:"reportError",value:function(o){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},n=arguments.length>3&&void 0!==arguments[3]?arguments[3]:{};e&&e.error.pushError({content:JSON.stringify(i),category:o,sec_category:t,level:"error",resourceUrl:n.url||"",tags:r({},n)},!0)}},{key:"reportAjaxError",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};this.reportError("ajaxError",e,r,o)}},{key:"reportJsError",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};this.reportError("jsError",e,r,o)}},{key:"reportCustomError",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};this.reportError("customError",e,r,o)}},{key:"reportMetric",value:function(r,o,t){e&&e.setMetric(r,o||0,t)}},{key:"reportApi",value:function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};e&&e.resource.addApi({name:r.name,networkCode:r.networkCode,statusCode:r.statusCode,responseTime:r.responseTime})}}]),s}());module.exports=s;
},{isPage:false,isComponent:false,currentFile:'acquire/caster/js-monitor/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("acquire/caster/js-mv-observer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../@babel/runtime/helpers/createClass"),s=function(){function s(t){var r=t.context,o=t.name;e(this,s),this.context=r,this.name=o,this.observerMap={},console.log("[dev] [js-mv-observer]".concat(this.name," MVObserverStore init"))}return t(s,[{key:"register",value:function(e){var t=this,s=e.selector,r=e.thresholds,o=void 0===r?[0]:r,a=e.callback;console.log("[dev] 创建-曝光监听事件-".concat(this.name));var i=this.observerMap[this.name];i&&this.clear(),i={};var n=this.context.createIntersectionObserver({observeAll:!0,thresholds:o});i.observer=n,i.exposedList=[],i.observer.relativeToViewport().observe(s,(function(e){var r;r=t.context.getDatasetBySelector?t.context.getDatasetBySelector(e.dataset.selector,e.dataset):e.dataset,!i.exposedList.includes(r.item.index)&&e.intersectionRatio>o[0]&&(console.log("[dev] [js-mv-observer] ".concat(t.name," ").concat(s," 曝光项").concat(r.item.index)),a&&a({dataset:r}),i.exposedList.push(r.item.index),console.log("this.this.observerMap",t.observerMap))})),this.observerMap[this.name]=i}},{key:"clear",value:function(){console.log("[dev]清除-曝光监听事件-".concat(this.name)),this.observerMap[this.name].observer.disconnect(),this.observerMap[this.name]=null}}]),s}();module.exports=s;
},{isPage:false,isComponent:false,currentFile:'acquire/caster/js-mv-observer/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("acquire/caster/js-util-request/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../dynamic/config").default.injections.apiSDK,r=require("../js-config-host/index"),o=require("../js-monitor/index");function n(e){return"[object Error]"===Object.prototype.toString.call(e)}function i(e){var t;return"10000"===(null==e||null===(t=e.data)||void 0===t?void 0:t.retCode)?null==e?void 0:e.data:Promise.reject(e)}function u(e){return Promise.reject((null==e?void 0:e.data)||e)}var a=function(a,l){var s=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"get",d=Date.now(),c={};return"get"===s?c.query=l:c.data=l,t.request(e(e({url:"".concat(r.host).concat(a)},c),{},{method:s.toLocaleUpperCase()})).then((function(e){var t,r=Date.now()-d;return d=null,o.reportApi({name:a,networkCode:(null==e?void 0:e.statusCode)||-1,statusCode:parseInt((null==e||null===(t=e.data)||void 0===t?void 0:t.retCode)||-1),responseTime:r}),i(e)})).catch((function(e){var t,r,i,s,c=Date.now()-d;return d&&o.reportApi({name:a,networkCode:(null===(t=res)||void 0===t?void 0:t.statusCode)||-1,statusCode:parseInt((null===(r=res)||void 0===r||null===(i=r.data)||void 0===i?void 0:i.retCode)||-1),responseTime:c}),o.reportAjaxError(n(e)&&null!==(s=e.message)&&void 0!==s&&s.includes("timeout")?"接口超时":"接口异常",n(e)?e.stack:"",{req:l,url:a,response:e}),u(e)}))};module.exports={get:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return console.log("请求参数",t),a(e,t,"get")},post:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return console.log("请求参数",t),a(e,t,"post")}};
},{isPage:false,isComponent:false,currentFile:'acquire/caster/js-util-request/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("acquire/caster/js-util/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var n=require("../../../@babel/runtime/helpers/typeof");require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("acquire",{privacyMode:!1}),t=require("../../../dynamic/config").default.injections.apiSDK;var o=new function(){this.info=function(n){for(var e=(new Date).toLocaleTimeString(),t=arguments.length,o=new Array(t>1?t-1:0),r=1;r<t;r++)o[r-1]=arguments[r];var i=["%c [PCM:".concat(e,":").concat(n,"]"),"color:green"].concat(o);console.info.apply(this,i)},this.error=function(n){for(var e=(new Date).toLocaleTimeString(),t=arguments.length,o=new Array(t>1?t-1:0),r=1;r<t;r++)o[r-1]=arguments[r];var i=["%c [PCM:".concat(e,":").concat(n,"]"),"color:red"].concat(o);console.error.apply(this,i)}},r=function(){var n=getCurrentPages();return n[n.length-1]},i=function(){var n;return console.log("接口环境ENV",null==t||null===(n=t.config)||void 0===n?void 0:n.env),t.config.env};var a=function(n,t,r){n?e.openLink({url:n,success:t,fail:r}):o.error("url required!")},c=function(){var n=!0;try{n=!!mmp}catch(e){n=!1}return n};module.exports={getEnv:i,toast:function(n){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:2e3;e.showToast({title:n,icon:"none",duration:t})},showLoading:function(n){var t=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];e.showLoading({title:n||"加载中...",mask:t})},hideLoading:function(){e.hideLoading()},getCurrentPage:r,getCurrentParams:function(){return r().options},navigateTo:function(n){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},r="",a=e.getAccountInfoSync(),c=a.miniProgram.envVersion;for(var u in t)r+="&".concat(u,"=").concat(t[u]);var l=i();o.info("环境：",l,c),["test","dev"].includes(l)&&"develop"!==c&&o.info("命中影子项目");var s="/acquire/caster/".concat(n,"/index?").concat(r?r.substring(1):"");o.info("页面跳转地址：",s),e.navigateTo({url:s})},debounce:function(n){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:500,t=null;return function(){t&&clearTimeout(t),t=setTimeout((function(){console.log("执行回调函数"),n(),clearTimeout(t)}),e)}},setWatcher:function(e){var t=e.data,o=e.watch;Object.keys(o).forEach((function(r){for(var i=t,a=r.split("."),c=0;c<a.length-1;c++){if(null==i)return;i=i[a[c]]}if(null!=i){var u=a[a.length-1],l=o[r].handler||o[r],s=o[r].deep,f=o[r].immediate;f&&l.call(e,i[u],i[u]),function e(t,o,r,i,a,c){var u=t[o];null!=u&&"object"===n(u)&&i&&Object.keys(u).forEach((function(n){e(u,n,r,i,a,c)})),Object.defineProperty(t,o,{configurable:!0,enumerable:!0,set:function(n){r.call(c,n,u),u=n,i&&e(t,o,r,i,a,c)},get:function(){return u}})}(i,u,l,s,f,e)}}))},log:o,checkNetworkEnv:function(){return new Promise((function(n){e.request({url:"https://portal-portm.sankuai.com/weapp/debug/auth",omit:!0,success:function(e){200!==e.statusCode||!0!==e.data.auth?n(!1):n(!0)},fail:function(){n(!1)}})}))},openMtPage:a,openPage:function(n,t,o){c()?a(n,t,o):e.navigateTo({url:n,success:t,fail:o})},isMMP:c};
},{isPage:false,isComponent:false,currentFile:'acquire/caster/js-util/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("acquire/config/enum.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={UserActionEnum:{ENTER_PAGE:1,CANCEL_PAY:2},CatPointEnum:{PAYMENT_PV:"PAYMENT_PV",START_PAY:"START_PAY",PREORDER_FAILED:"PREORDER_FAILED",WXPAY_FAILED:"WXPAY_FAILED"},PerformanceIndexEnum:{APP_LAUNCH:20,FIRST_RENDER:2,APP_RELAUNCH:3,ALL_LAUNCH:4},SystemCheckBidEnum:{APP_LAUNCH:"b_offline_payment_e5h2c46c_sc"}};
},{isPage:false,isComponent:false,currentFile:'acquire/config/enum.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("acquire/config/host.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={SERVER_HOST:"https://sdptcashier-pay.meituan.com"};
},{isPage:false,isComponent:false,currentFile:'acquire/config/host.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("acquire/util/common.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var n=require("../../npm/@mtfe/mt-weapp-api/dist/index.js"),o=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("acquire",{privacyMode:!1});var e=new function(){this.info=function(n){for(var o=(new Date).toLocaleTimeString(),e=arguments.length,t=new Array(e>1?e-1:0),i=1;i<e;i++)t[i-1]=arguments[i];var r=["%c [PCM:".concat(o,":").concat(n,"]"),"color:green"].concat(t);console.info.apply(this,r)},this.error=function(n){for(var o=(new Date).toLocaleTimeString(),e=arguments.length,t=new Array(e>1?e-1:0),i=1;i<e;i++)t[i-1]=arguments[i];var r=["%c [PCM:".concat(o,":").concat(n,"]"),"color:red"].concat(t);console.error.apply(this,r)}},t=function(){var n=getCurrentPages();return n[n.length-1]};module.exports={getApiEnv:function(){return e.info("接口环境ENV",null===n.config||void 0===n.config?void 0:n.config.env),(null===n.config||void 0===n.config?void 0:n.config.env)||"production"},toast:function(n){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:2e3;o.showToast({title:n,icon:"none",duration:e})},showLoading:function(n){var e=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];o.showLoading({title:n||"加载中...",mask:e})},hideLoading:function(){o.hideLoading()},getCurrentPage:t,getCurrentParams:function(){return t().options},LOG:e,objectToQuery:function(n){return Object.keys(n).map((function(o){return o+"="+encodeURIComponent(void 0===n[o]?"":n[o])})).join("&")}};
},{isPage:false,isComponent:false,currentFile:'acquire/util/common.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("acquire/util/lx.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../@babel/runtime/helpers/objectSpread2"),a=require("../../@babel/runtime/helpers/classCallCheck"),i=require("../../@babel/runtime/helpers/createClass"),r=e(require("../../npm/@analytics/wechat-sdk/lib/index.js")),o=require("./common").LOG,n=new(function(){function e(){a(this,e),this.category="offline_payment"}return i(e,[{key:"pv",value:function(e){var a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},i={custom:t({},a)};o.info("LX页面PV",e,i),r.default.pageView(e,i,{category:"offline_payment"})}},{key:"pd",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},a={custom:t({},e)};o.info("LX页面PD",a),r.default.pageDisappear(a,{category:this.category})}},{key:"mc",value:function(e){var a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},i=t({},a);o.info("LX模块mc",e,i),r.default.moduleClick(e,i,{category:this.category})}},{key:"mv",value:function(e){var a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},i=t({},a);o.info("LX模块mv",e,i),r.default.moduleView(e,i,{category:this.category})}},{key:"sc",value:function(e){var a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},i=t({},a);o.info("LX模块SC",e,i,this.category),r.default.systemCheck(e,i,{category:this.category})}}]),e}());module.exports=n;
},{isPage:false,isComponent:false,currentFile:'acquire/util/lx.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("acquire/util/monitor.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,r=require("../../@babel/runtime/helpers/objectSpread2"),o=require("../../@babel/runtime/helpers/classCallCheck"),t=require("../../@babel/runtime/helpers/createClass"),i=require("../../npm/@dp/owl-wxapp/es6/index.js"),n=require("./common"),l=n.getApiEnv,a=n.LOG,u=new(function(){function n(){o(this,n),i.owl&&(this.isDev="production"!==l(),this.init())}return t(n,[{key:"init",value:function(){var r={project:"com.sankuai.acquiringx.miniapp.payment",devMode:this.isDev,page:{sample:1},resource:{sample:1,errSample:1,delay:0},autoCatch:{pv:!1,console:!0}};e||(e=new i.owl.OWL(r))}},{key:"reportError",value:function(o){var t,i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},l=arguments.length>3&&void 0!==arguments[3]?arguments[3]:{};null===(t=e)||void 0===t||t.error.pushError({content:JSON.stringify(n),category:o,sec_category:i,level:"error",resourceUrl:l.url||"",tags:r({},l)},!0)}},{key:"reportAjaxError",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};this.reportError("ajaxError",e,r,o)}},{key:"reportJsError",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};this.reportError("jsError",e,r,o)}},{key:"reportCustomError",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};this.reportError("customError",e,r,o)}},{key:"reportMetric",value:function(r,o,t){var i;null===(i=e)||void 0===i||i.setMetric(r,o||0,t)}},{key:"reportApi",value:function(){var r,o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};null===(r=e)||void 0===r||r.resource.addApi({name:o.name,networkCode:o.networkCode,statusCode:o.statusCode,responseTime:o.responseTime})}},{key:"perfPoint",value:function(r,o){var t;a.info("Perf report",r,o),null===(t=e)||void 0===t||t.pageSpeed.addPoint({position:r,duration:o})}},{key:"report",value:function(){var r;null===(r=e)||void 0===r||r.report()}}]),n}());module.exports=u;
},{isPage:false,isComponent:false,currentFile:'acquire/util/monitor.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("acquire/util/request.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../@babel/runtime/helpers/Arrayincludes");var e=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("acquire",{privacyMode:!1}),t=require("./common").LOG,r=require("./monitor");function o(e){return"[object Error]"===Object.prototype.toString.call(e)}var n=function(n){var a=Date.now(),u=n.url,i=n.data,d=n.method;return t.info("发起请求:".concat(u),i),e.request({url:u,data:i,method:d.toLocaleUpperCase()}).then((function(e){var t,o=Date.now()-a;return a=null,r.reportApi({name:u,networkCode:(null==e?void 0:e.statusCode)||-1,statusCode:parseInt((null==e||null===(t=e.data)||void 0===t?void 0:t.retCode)||-1),responseTime:o}),function(e){var t;return"10000"===(null==e||null===(t=e.data)||void 0===t?void 0:t.retCode)?null==e?void 0:e.data:Promise.reject(e)}(e)})).catch((function(e){var t,n,d,l,s=Date.now()-a;return a&&r.reportApi({name:u,networkCode:(null===(t=res)||void 0===t?void 0:t.statusCode)||-1,statusCode:parseInt((null===(n=res)||void 0===n||null===(d=n.data)||void 0===d?void 0:d.retCode)||-1),responseTime:s}),r.reportAjaxError(o(e)&&null!==(l=e.message)&&void 0!==l&&l.includes("timeout")?"接口超时":"接口异常",o(e)?e.stack:"",{req:i,url:u,response:e}),function(e){return Promise.reject((null==e?void 0:e.data)||e)}(e)}))};module.exports={get:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return n({url:e,data:t,method:"get"})},post:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return n({url:e,data:t,method:"post"})}};
},{isPage:false,isComponent:false,currentFile:'acquire/util/request.js'});$gwx84_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx84_XC_0 || [];
function gz$gwx84_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx84_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx84_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx84_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'content'])
Z([[2,'==='],[[7],[3,'collectType']],[1,1]])
Z([[2,'==='],[[7],[3,'collectType']],[1,3]])
Z(z[1])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx84_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx84_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx84_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx84_XC_0=true;
var x=['./acquire/caster/com-collect-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx84_XC_0_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,1,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,2,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(oB,fE)
if(_oz(z,3,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oB,cF)
if(_oz(z,4,e,s,gg)){cF.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx84_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx84_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['acquire/caster/com-collect-modal/index.wxml'] = [$gwx84_XC_0, './acquire/caster/com-collect-modal/index.wxml'];else __wxAppCode__['acquire/caster/com-collect-modal/index.wxml'] = $gwx84_XC_0( './acquire/caster/com-collect-modal/index.wxml' );
	;__wxRoute = "acquire/caster/com-collect-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="acquire/caster/com-collect-modal/index.js";define("acquire/caster/com-collect-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{collectType:Number},data:{},methods:{callback:function(){this.hideCollectModal(),this.triggerEvent("callback")},hideCollectModal:function(){this.triggerEvent("hideCollectModal")}}});
},{isPage:false,isComponent:true,currentFile:'acquire/caster/com-collect-modal/index.js'});require("acquire/caster/com-collect-modal/index.js");$gwx84_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx84_XC_1 || [];
function gz$gwx84_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx84_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx84_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx84_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,''])
Z(z[0])
Z([3,'group-icon'])
Z([3,'false'])
Z([3,'aspectFill'])
Z([3,'http://p0.meituan.net/scarlett/b6fde332757484b3ad29dfaef367a77349413.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx84_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx84_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx84_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx84_XC_1=true;
var x=['./acquire/caster/com-comment-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx84_XC_1_1()
var oH=_mz(z,'image',['binderror',0,'bindload',1,'class',1,'lazyLoad',2,'mode',3,'src',4],[],e,s,gg)
_(r,oH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx84_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx84_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['acquire/caster/com-comment-modal/index.wxml'] = [$gwx84_XC_1, './acquire/caster/com-comment-modal/index.wxml'];else __wxAppCode__['acquire/caster/com-comment-modal/index.wxml'] = $gwx84_XC_1( './acquire/caster/com-comment-modal/index.wxml' );
	;__wxRoute = "acquire/caster/com-comment-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="acquire/caster/com-comment-modal/index.js";define("acquire/caster/com-comment-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({methods:{hideCommentModal:function(){this.triggerEvent("hideCommentModal")}}});
},{isPage:false,isComponent:true,currentFile:'acquire/caster/com-comment-modal/index.js'});require("acquire/caster/com-comment-modal/index.js");$gwx84_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx84_XC_2 || [];
function gz$gwx84_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx84_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx84_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx84_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx84_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx84_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx84_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx84_XC_2=true;
var x=['./acquire/caster/com-coupon-empty/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx84_XC_2_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx84_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx84_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['acquire/caster/com-coupon-empty/index.wxml'] = [$gwx84_XC_2, './acquire/caster/com-coupon-empty/index.wxml'];else __wxAppCode__['acquire/caster/com-coupon-empty/index.wxml'] = $gwx84_XC_2( './acquire/caster/com-coupon-empty/index.wxml' );
	;__wxRoute = "acquire/caster/com-coupon-empty/index";__wxRouteBegin = true;__wxAppCurrentFile__="acquire/caster/com-coupon-empty/index.js";define("acquire/caster/com-coupon-empty/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({});
},{isPage:false,isComponent:true,currentFile:'acquire/caster/com-coupon-empty/index.js'});require("acquire/caster/com-coupon-empty/index.js");$gwx84_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx84_XC_3 || [];
function gz$gwx84_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx84_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx84_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx84_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'ctr-modal '],[[2,'?:'],[[7],[3,'showCoupon']],[[2,'+'],[1,'ctr-modal-'],[[7],[3,'couponNum']]],[1,'']]])
Z([[2,'==='],[[7],[3,'popUpType']],[1,1]])
Z([3,'ctr-avatar'])
Z([[7],[3,'wmFansGroupIconUrl']])
Z([[7],[3,'showCoupon']])
Z([[2,'+'],[1,'coupon-box-'],[[7],[3,'couponNum']]])
Z([3,'true'])
Z(z[6])
Z([[2,'==='],[[7],[3,'couponNum']],[1,6]])
Z([3,'false'])
Z(z[8])
})(__WXML_GLOBAL__.ops_cached.$gwx84_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx84_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx84_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx84_XC_3=true;
var x=['./acquire/caster/com-ctr-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx84_XC_3_1()
var lK=_n('view')
_rz(z,lK,'class',0,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,1,e,s,gg)){aL.wxVkey=1
var eN=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(aL,eN)
}
var tM=_v()
_(lK,tM)
if(_oz(z,4,e,s,gg)){tM.wxVkey=1
var bO=_mz(z,'scroll-view',['class',5,'enableFlex',1,'enhanced',2,'scrollY',3,'showScrollbar',4],[],e,s,gg)
var oP=_v()
_(bO,oP)
if(_oz(z,10,e,s,gg)){oP.wxVkey=1
}
oP.wxXCkey=1
_(tM,bO)
}
else{tM.wxVkey=2
}
aL.wxXCkey=1
aL.wxXCkey=3
tM.wxXCkey=1
tM.wxXCkey=3
_(r,lK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx84_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx84_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['acquire/caster/com-ctr-modal/index.wxml'] = [$gwx84_XC_3, './acquire/caster/com-ctr-modal/index.wxml'];else __wxAppCode__['acquire/caster/com-ctr-modal/index.wxml'] = $gwx84_XC_3( './acquire/caster/com-ctr-modal/index.wxml' );
	;__wxRoute = "acquire/caster/com-ctr-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="acquire/caster/com-ctr-modal/index.js";define("acquire/caster/com-ctr-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("acquire",{privacyMode:!1});Component({properties:{payResult:Object,CTRModalBtnText:String},data:{isShow:!1,title:"",subtitle:"",bottomTip:"",couponList:[],couponNum:0,popUpType:0,showCoupon:!1,wmFansGroupIconUrl:""},attached:function(){var t,i,a,e,s,o,n,p,l;this.setData({couponList:null===(t=this.properties.payResult)||void 0===t||null===(i=t.rightsData)||void 0===i?void 0:i.couponDataList}),this.setData({couponNum:(null===(a=this.properties.payResult)||void 0===a||null===(e=a.rightsData)||void 0===e||null===(s=e.couponDataList)||void 0===s?void 0:s.length)||0}),this.setData({popUpType:null===(o=this.properties.payResult)||void 0===o||null===(n=o.popUpData)||void 0===n?void 0:n.popUpType}),this.setData({wmFansGroupIconUrl:(null===(p=this.properties.payResult)||void 0===p||null===(l=p.wmFansGroupData)||void 0===l?void 0:l.wmFansGroupIconUrl)||"https://p0.meituan.net/scarlett/36634863db747c3e91567e8247f4953426987.png"}),this.setData({showCoupon:[1,2,5,6].includes(this.data.popUpType)}),this.setTips(),this.showAnimation()},methods:{setTips:function(){var t,i,a=this.data.couponNum<3?"美团":"".concat((null===(t=this.payResult)||void 0===t||null===(i=t.rightsData)||void 0===i?void 0:i.couponAmountSum)||"66","元");switch(this.data.popUpType){case 1:this.setData({title:"老板邀你进群领".concat(a,"好券"),subtitle:"每日最高可得66元",bottomTip:"福利粉丝群可在【美团-信息-商家群】查看\n优惠券在【美团-我的-红包卡券】查看"});break;case 2:this.setData({title:"收藏本店 老板送你".concat(a,"好券"),subtitle:"每日最高可得66元",bottomTip:"收藏结果可在【美团-我的-收藏】查看\n优惠券在【美团-我的-红包卡券】查看"});break;case 3:this.setData({title:"你对本店服务满意吗",subtitle:"写下评价有机会得最高66元好券",bottomTip:""});break;case 5:case 6:this.setData({title:"感谢消费 老板送你".concat(a,"好券"),subtitle:"每日最高可得66元",bottomTip:"优惠券在【美团-我的-红包卡券】查看"});break;case 7:this.setData({title:"感谢消费 老板邀您进群领福利",subtitle:"还有机会得最高66元好券",bottomTip:"福利粉丝群可在【美团-信息一商家群】查看"});break;case 8:this.setData({title:"老板邀你收藏本店不错过福利",subtitle:"还有机会得最高66元好券",bottomTip:"收藏结果可在【美团-我的-收藏】查看"});break;case 9:this.setData({title:"感谢消费 老板邀你进店逛逛",subtitle:"了解上新/领取优惠/查看评价",bottomTip:""});break;case 10:this.setData({title:"老板邀你收藏本店不错过福利",subtitle:"",bottomTip:"将同步收藏至你手机号关联的大众点评账号"})}},clickClose:function(){this.triggerEvent("hide")},callback:function(){this.triggerEvent("callback")},showAnimation:function(){var i=t.createAnimation({duration:400,timingFunction:"ease-out"});this.animation=i,i.scale(.7).opacity(0).step(),this.setData({animationData:i.export(),isShow:!0}),setTimeout(function(){i.scale(1).opacity(1).step(),this.setData({animationData:i})}.bind(this),400)}}});
},{isPage:false,isComponent:true,currentFile:'acquire/caster/com-ctr-modal/index.js'});require("acquire/caster/com-ctr-modal/index.js");$gwx84_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx84_XC_4 || [];
function gz$gwx84_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx84_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx84_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx84_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx84_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx84_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx84_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx84_XC_4=true;
var x=['./acquire/caster/com-env-change/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx84_XC_4_1()
var oR=_v()
_(r,oR)
if(_oz(z,0,e,s,gg)){oR.wxVkey=1
}
oR.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx84_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx84_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['acquire/caster/com-env-change/index.wxml'] = [$gwx84_XC_4, './acquire/caster/com-env-change/index.wxml'];else __wxAppCode__['acquire/caster/com-env-change/index.wxml'] = $gwx84_XC_4( './acquire/caster/com-env-change/index.wxml' );
	;__wxRoute = "acquire/caster/com-env-change/index";__wxRouteBegin = true;__wxAppCurrentFile__="acquire/caster/com-env-change/index.js";define("acquire/caster/com-env-change/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("acquire",{privacyMode:!1}),n=require("../../../dynamic/config").default.injections.apiSDK,i=require("../js-util/index");Component({properties:{},data:{currentEnv:n.config.env,show:!1},attached:function(){var n=this;i.isMMP()&&i.checkNetworkEnv().then((function(i){console.log("==========当前是否为内网环境",i),i&&e.getNetworkType({success:function(e){["Test","Stage"].includes(null==e?void 0:e.networkEnv)&&n.setData({show:!0})}})}))},methods:{openDebug:function(){e.navigateTo({url:"/dynamic-page/index?scene=index:debug-panel:"})}}});
},{isPage:false,isComponent:true,currentFile:'acquire/caster/com-env-change/index.js'});require("acquire/caster/com-env-change/index.js");$gwx84_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx84_XC_5 || [];
function gz$gwx84_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx84_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx84_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx84_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,''])
Z(z[0])
Z([3,'group-icon'])
Z([3,'false'])
Z([3,'aspectFill'])
Z([[7],[3,'groupIcon']])
})(__WXML_GLOBAL__.ops_cached.$gwx84_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx84_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx84_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx84_XC_5=true;
var x=['./acquire/caster/com-fans-toast/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx84_XC_5_1()
var cT=_mz(z,'image',['binderror',0,'bindload',1,'class',1,'lazyLoad',2,'mode',3,'src',4],[],e,s,gg)
_(r,cT)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx84_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx84_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['acquire/caster/com-fans-toast/index.wxml'] = [$gwx84_XC_5, './acquire/caster/com-fans-toast/index.wxml'];else __wxAppCode__['acquire/caster/com-fans-toast/index.wxml'] = $gwx84_XC_5( './acquire/caster/com-fans-toast/index.wxml' );
	;__wxRoute = "acquire/caster/com-fans-toast/index";__wxRouteBegin = true;__wxAppCurrentFile__="acquire/caster/com-fans-toast/index.js";define("acquire/caster/com-fans-toast/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{groupIcon:{type:String,value:""},groupName:{type:String,value:""},nowTime:{type:String,value:""}},data:{},methods:{hideModal:function(){this.triggerEvent("hideModal")}}});
},{isPage:false,isComponent:true,currentFile:'acquire/caster/com-fans-toast/index.js'});require("acquire/caster/com-fans-toast/index.js");$gwx84_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx84_XC_6 || [];
function gz$gwx84_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx84_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx84_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx84_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,''])
Z(z[0])
Z([3,'group-icon'])
Z([3,'false'])
Z([3,'aspectFill'])
Z([[7],[3,'groupIcon']])
})(__WXML_GLOBAL__.ops_cached.$gwx84_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx84_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx84_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx84_XC_6=true;
var x=['./acquire/caster/com-group-explain-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx84_XC_6_1()
var oV=_mz(z,'image',['binderror',0,'bindload',1,'class',1,'lazyLoad',2,'mode',3,'src',4],[],e,s,gg)
_(r,oV)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx84_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx84_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['acquire/caster/com-group-explain-modal/index.wxml'] = [$gwx84_XC_6, './acquire/caster/com-group-explain-modal/index.wxml'];else __wxAppCode__['acquire/caster/com-group-explain-modal/index.wxml'] = $gwx84_XC_6( './acquire/caster/com-group-explain-modal/index.wxml' );
	;__wxRoute = "acquire/caster/com-group-explain-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="acquire/caster/com-group-explain-modal/index.js";define("acquire/caster/com-group-explain-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{groupIcon:{type:String,value:""},groupName:{type:String,value:""},nowTime:{type:String,value:""}},data:{},methods:{hideFansToast:function(){this.triggerEvent("hideModal")}}});
},{isPage:false,isComponent:true,currentFile:'acquire/caster/com-group-explain-modal/index.js'});require("acquire/caster/com-group-explain-modal/index.js");$gwx84_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx84_XC_7 || [];
function gz$gwx84_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx84_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx84_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx84_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'clickFansGroupModule'])
Z([3,'group-wrap'])
Z([3,'group-icon'])
Z([3,'false'])
Z([3,'aspectFill'])
Z([[7],[3,'groupIcon']])
})(__WXML_GLOBAL__.ops_cached.$gwx84_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx84_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx84_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx84_XC_7=true;
var x=['./acquire/caster/com-group-module/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx84_XC_7_1()
var oX=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var lY=_mz(z,'image',['class',2,'lazyLoad',1,'mode',2,'src',3],[],e,s,gg)
_(oX,lY)
_(r,oX)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx84_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx84_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['acquire/caster/com-group-module/index.wxml'] = [$gwx84_XC_7, './acquire/caster/com-group-module/index.wxml'];else __wxAppCode__['acquire/caster/com-group-module/index.wxml'] = $gwx84_XC_7( './acquire/caster/com-group-module/index.wxml' );
	;__wxRoute = "acquire/caster/com-group-module/index";__wxRouteBegin = true;__wxAppCurrentFile__="acquire/caster/com-group-module/index.js";define("acquire/caster/com-group-module/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{groupIcon:{type:String,value:""},groupName:{type:String,value:""}},methods:{clickFansGroupModule:function(){this.triggerEvent("callback")}}});
},{isPage:false,isComponent:true,currentFile:'acquire/caster/com-group-module/index.js'});require("acquire/caster/com-group-module/index.js");$gwx84_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx84_XC_8 || [];
function gz$gwx84_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx84_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx84_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx84_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx84_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx84_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx84_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx84_XC_8=true;
var x=['./acquire/caster/com-guide-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx84_XC_8_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx84_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx84_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['acquire/caster/com-guide-modal/index.wxml'] = [$gwx84_XC_8, './acquire/caster/com-guide-modal/index.wxml'];else __wxAppCode__['acquire/caster/com-guide-modal/index.wxml'] = $gwx84_XC_8( './acquire/caster/com-guide-modal/index.wxml' );
	;__wxRoute = "acquire/caster/com-guide-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="acquire/caster/com-guide-modal/index.js";define("acquire/caster/com-guide-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{showGuideModal:Boolean},methods:{callback:function(){this.triggerEvent("callback")},hideModal:function(){this.triggerEvent("hideModal")}}});
},{isPage:false,isComponent:true,currentFile:'acquire/caster/com-guide-modal/index.js'});require("acquire/caster/com-guide-modal/index.js");$gwx84_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx84_XC_9 || [];
function gz$gwx84_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx84_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx84_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx84_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx84_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx84_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx84_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx84_XC_9=true;
var x=['./acquire/caster/com-login-guide/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx84_XC_9_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx84_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx84_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['acquire/caster/com-login-guide/index.wxml'] = [$gwx84_XC_9, './acquire/caster/com-login-guide/index.wxml'];else __wxAppCode__['acquire/caster/com-login-guide/index.wxml'] = $gwx84_XC_9( './acquire/caster/com-login-guide/index.wxml' );
	;__wxRoute = "acquire/caster/com-login-guide/index";__wxRouteBegin = true;__wxAppCurrentFile__="acquire/caster/com-login-guide/index.js";define("acquire/caster/com-login-guide/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("acquire",{privacyMode:!1});Component({properties:{type:String},data:{},attached:function(){this.showAnimation()},methods:{close:function(){this.triggerEvent("close")},login:function(){this.triggerEvent("login")},showAnimation:function(){var i=t.createAnimation({duration:400,timingFunction:"ease-out"});this.animation=i,i.scale(.7).opacity(0).step(),this.setData({animationData:i.export(),isShow:!0}),setTimeout(function(){i.scale(1).opacity(1).step(),this.setData({animationData:i})}.bind(this),400)}}});
},{isPage:false,isComponent:true,currentFile:'acquire/caster/com-login-guide/index.js'});require("acquire/caster/com-login-guide/index.js");$gwx84_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx84_XC_10 || [];
function gz$gwx84_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx84_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx84_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx84_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'preventTouchMove'])
Z([3,'ctr-overlay'])
Z([a,[3,'ctr-modal '],[[2,'+'],[1,'ctr-modal-'],[[7],[3,'couponNum']]]])
Z([3,'ctr-avatar'])
Z([3,'false'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'payResult']],[3,'mchImg']])
Z([[2,'+'],[1,'coupon-box-'],[[7],[3,'couponNum']]])
Z([3,'true'])
Z(z[8])
})(__WXML_GLOBAL__.ops_cached.$gwx84_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx84_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx84_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx84_XC_10=true;
var x=['./acquire/caster/com-marketing-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx84_XC_10_1()
var b3=_mz(z,'view',['catchtouchmove',0,'class',1],[],e,s,gg)
var o4=_n('view')
_rz(z,o4,'class',2,e,s,gg)
var x5=_mz(z,'image',['class',3,'lazyLoad',1,'mode',2,'src',3],[],e,s,gg)
_(o4,x5)
var o6=_mz(z,'scroll-view',['class',7,'enableFlex',1,'scrollY',2],[],e,s,gg)
_(o4,o6)
_(b3,o4)
_(r,b3)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx84_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx84_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['acquire/caster/com-marketing-modal/index.wxml'] = [$gwx84_XC_10, './acquire/caster/com-marketing-modal/index.wxml'];else __wxAppCode__['acquire/caster/com-marketing-modal/index.wxml'] = $gwx84_XC_10( './acquire/caster/com-marketing-modal/index.wxml' );
	;__wxRoute = "acquire/caster/com-marketing-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="acquire/caster/com-marketing-modal/index.js";define("acquire/caster/com-marketing-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../js-lx-config/index").pageMarketingCode,a=require("../js-lx/index").LX,i=require("../js-util/index").log;Component({properties:{payResult:Object},data:{payResult:{},title:"",bottomTip:"",couponList:[],couponNum:0,popUpType:0},attached:function(){var t,a,i,o,e,n;this.setData({payResult:this.properties.payResult||{}}),this.setData({couponList:null===(t=this.data.payResult)||void 0===t||null===(a=t.rightsData)||void 0===a?void 0:a.couponDataVoList}),this.setData({couponNum:null===(i=this.data.payResult)||void 0===i||null===(o=i.rightsData)||void 0===o||null===(e=o.couponDataVoList)||void 0===e?void 0:e.length}),this.setData({popUpType:null===(n=this.data.payResult)||void 0===n?void 0:n.popUpType}),this.setTips(),this.reportMV()},methods:{callback:function(){this.triggerEvent("callback")},hideModal:function(){this.triggerEvent("hideModal")},setTips:function(){var t,a,i="老板送你".concat(null===(t=this.data.payResult)||void 0===t||null===(a=t.rightsData)||void 0===a?void 0:a.couponAmountSum,"元美团好券"),o="",e="";switch(this.data.popUpType){case 10:o="收藏本店并领券",e="优惠券可至【美团-我的-红包卡券】查看并使用\n收藏信息可至【美团-我的-收藏】查看";break;case 20:o="领取优惠并进店逛逛",e="优惠券可至【美团-我的-红包卡券】查看并使用";break;case 21:o="领取优惠",e="优惠券可至【美团-我的-红包卡券】查看并使用";break;case 60:o="开心收下",e="优惠券可至【美团-我的-红包卡券】查看并使用"}this.setData({title:i,btnText:o,bottomTip:e})},reportMV:function(){var o=this.properties.payResult||{},e=null==o?void 0:o.merchantNo,n=this.data.btnText,s=this.getRightsDataPlayId(o);i.info("上报MV-弹框券信息",e,s,n),a.mv(t.couponModal.MV,{button_name:n,play_id:s,merchant_id:e})},getRightsDataPlayId:function(t){var a,i;return(null==t||null===(a=t.rightsData)||void 0===a||null===(i=a.couponDataVoList)||void 0===i?void 0:i.map((function(t){var a=t.playId,i=t.typeName,o=t.amountOrDiscount;return"".concat(a,"_").concat(i,"_").concat(o)})))||[]}}});
},{isPage:false,isComponent:true,currentFile:'acquire/caster/com-marketing-modal/index.js'});require("acquire/caster/com-marketing-modal/index.js");$gwx84_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx84_XC_11 || [];
function gz$gwx84_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx84_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx84_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx84_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'merchantList']])
Z(z[0])
Z([3,'callback'])
Z([3,'merchant-item-wrap'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([3,'pic'])
Z([[6],[[7],[3,'item']],[3,'mchImg']])
Z([3,'content'])
Z([[6],[[7],[3,'item']],[3,'avgPrice']])
Z([[6],[[7],[3,'item']],[3,'discount']])
Z([3,'ticker-icon'])
Z([3,'https://p0.meituan.net/wxapp/ad1a632b68939f39b00243c57e471db2248.png'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'mchCouponList']],[[6],[[6],[[7],[3,'item']],[3,'mchCouponList']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx84_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx84_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx84_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx84_XC_11=true;
var x=['./acquire/caster/com-merchant-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx84_XC_11_1()
var c8=_v()
_(r,c8)
var h9=function(cAB,o0,oBB,gg){
var aDB=_mz(z,'view',['bindtap',4,'class',1,'data-index',2,'data-item',3],[],cAB,o0,gg)
var tEB=_mz(z,'image',['class',8,'src',1],[],cAB,o0,gg)
_(aDB,tEB)
var eFB=_n('view')
_rz(z,eFB,'class',10,cAB,o0,gg)
var bGB=_v()
_(eFB,bGB)
if(_oz(z,11,cAB,o0,gg)){bGB.wxVkey=1
}
var oHB=_v()
_(eFB,oHB)
if(_oz(z,12,cAB,o0,gg)){oHB.wxVkey=1
var oJB=_mz(z,'image',['class',13,'src',1],[],cAB,o0,gg)
_(oHB,oJB)
}
var xIB=_v()
_(eFB,xIB)
if(_oz(z,15,cAB,o0,gg)){xIB.wxVkey=1
}
bGB.wxXCkey=1
oHB.wxXCkey=1
oHB.wxXCkey=3
xIB.wxXCkey=1
_(aDB,eFB)
_(oBB,aDB)
return oBB
}
c8.wxXCkey=4
_2z(z,2,h9,e,s,gg,c8,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx84_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx84_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['acquire/caster/com-merchant-list/index.wxml'] = [$gwx84_XC_11, './acquire/caster/com-merchant-list/index.wxml'];else __wxAppCode__['acquire/caster/com-merchant-list/index.wxml'] = $gwx84_XC_11( './acquire/caster/com-merchant-list/index.wxml' );
	;__wxRoute = "acquire/caster/com-merchant-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="acquire/caster/com-merchant-list/index.js";define("acquire/caster/com-merchant-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../js-lx-config/index").pageNearRecommend,r=require("../js-lx/index").LX,t=require("../js-mv-observer/index");Component({properties:{merchantList:{type:Array,value:[]},mtPoiId:{type:Number,value:null},from:{type:Number,value:null},merchantNo:{type:Number,value:null},payOrderId:{type:String,value:""},refreshPageCount:{type:Number,value:0}},observers:{refreshPageCount:function(e){e>1&&this.initMVObserver()}},ready:function(){console.log("[dev] 触发附近优惠列表组件的ready"),this.initMVObserver()},methods:{callback:function(e){var r=e.currentTarget.dataset.item;this.triggerEvent("callback",r)},initMVObserver:function(){var i=this;setTimeout((function(){i.data.MVObserverStore=new t({context:i,name:"ComMerchantList"}),i.data.MVObserverStore.register({selector:".merchant-item-wrap",thresholds:[.7],callback:function(t){var a=t.dataset,n=(null==a?void 0:a.item)||{},o=n.index,s=n.mtPoiId,c=i.properties;console.log("[dev] 上报MV 附近优惠列表,顺序".concat(o)),r.mv(e.merchantList.MV,{associated_poi_id:c.mtPoiId,from:c.from,index:o,merchant_id:c.merchantNo,poi_id:s,trade_no:c.payOrderId})}})}),1e3)}}});
},{isPage:false,isComponent:true,currentFile:'acquire/caster/com-merchant-list/index.js'});require("acquire/caster/com-merchant-list/index.js");$gwx84_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx84_XC_12 || [];
function gz$gwx84_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx84_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx84_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx84_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'error-icon'])
Z([3,'false'])
Z([3,'aspectFill'])
Z([3,'http://p0.meituan.net/scarlett/74ed28d79a6536e6548276697bcefee744060.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx84_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx84_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx84_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx84_XC_12=true;
var x=['./acquire/caster/com-network-error/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx84_XC_12_1()
var cLB=_mz(z,'image',['class',0,'lazyLoad',1,'mode',1,'src',2],[],e,s,gg)
_(r,cLB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx84_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx84_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['acquire/caster/com-network-error/index.wxml'] = [$gwx84_XC_12, './acquire/caster/com-network-error/index.wxml'];else __wxAppCode__['acquire/caster/com-network-error/index.wxml'] = $gwx84_XC_12( './acquire/caster/com-network-error/index.wxml' );
	;__wxRoute = "acquire/caster/com-network-error/index";__wxRouteBegin = true;__wxAppCurrentFile__="acquire/caster/com-network-error/index.js";define("acquire/caster/com-network-error/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../js-util/index").log;Component({properties:{title:{type:String,value:"系统异常"},tip:{type:String,value:"网络较差, 刷新试试"}},methods:{callback:function(){e.info("点击刷新页面"),this.triggerEvent("refresh")}}});
},{isPage:false,isComponent:true,currentFile:'acquire/caster/com-network-error/index.js'});require("acquire/caster/com-network-error/index.js");$gwx84_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx84_XC_13 || [];
function gz$gwx84_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx84_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx84_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx84_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx84_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx84_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx84_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx84_XC_13=true;
var x=['./acquire/caster/com-ticket-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx84_XC_13_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx84_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx84_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['acquire/caster/com-ticket-modal/index.wxml'] = [$gwx84_XC_13, './acquire/caster/com-ticket-modal/index.wxml'];else __wxAppCode__['acquire/caster/com-ticket-modal/index.wxml'] = $gwx84_XC_13( './acquire/caster/com-ticket-modal/index.wxml' );
	;__wxRoute = "acquire/caster/com-ticket-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="acquire/caster/com-ticket-modal/index.js";define("acquire/caster/com-ticket-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{ticketList:{type:Array,value:[]}},methods:{callback:function(){this.triggerEvent("callback")},hideModal:function(){this.triggerEvent("hideModal")}}});
},{isPage:false,isComponent:true,currentFile:'acquire/caster/com-ticket-modal/index.js'});require("acquire/caster/com-ticket-modal/index.js");$gwx84_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx84_XC_14 || [];
function gz$gwx84_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx84_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx84_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx84_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'scroll-view-wrap'])
Z([3,'true'])
Z([3,'width: 100%'])
})(__WXML_GLOBAL__.ops_cached.$gwx84_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx84_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx84_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx84_XC_14=true;
var x=['./acquire/caster/com-ticket-module/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx84_XC_14_1()
var cOB=_mz(z,'scroll-view',['class',0,'scrollX',1,'style',1],[],e,s,gg)
_(r,cOB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx84_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx84_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['acquire/caster/com-ticket-module/index.wxml'] = [$gwx84_XC_14, './acquire/caster/com-ticket-module/index.wxml'];else __wxAppCode__['acquire/caster/com-ticket-module/index.wxml'] = $gwx84_XC_14( './acquire/caster/com-ticket-module/index.wxml' );
	;__wxRoute = "acquire/caster/com-ticket-module/index";__wxRouteBegin = true;__wxAppCurrentFile__="acquire/caster/com-ticket-module/index.js";define("acquire/caster/com-ticket-module/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../js-lx-config/index").pageNearRecommend,r=require("../js-lx/index").LX,t=require("../js-mv-observer/index");Component({properties:{ticketList:{type:Array,value:[]},mtPoiId:{type:Number,value:null},from:{type:Number,value:null},merchantNo:{type:Number,value:null},payOrderId:{type:String,value:""},refreshPageCount:{type:Number,value:0}},observers:{refreshPageCount:function(e){e>1&&this.initMVObserver()}},ready:function(){console.log("触发优惠券模块组件的ready"),this.initMVObserver()},methods:{callback:function(e){var r=e.currentTarget.dataset.item;this.triggerEvent("callback",r)},initMVObserver:function(){var e=this;setTimeout((function(){e.data.MVObserverStore=new t({context:e,name:"ComTicketModule"}),e.observerExposeItem()}),1e3)},observerExposeItem:function(){var t=this;this.data.MVObserverStore.register({selector:".ticket-item-wrap",thresholds:[0],callback:function(o){var i=o.dataset,n=((null==i?void 0:i.item)||{}).index,a=t.properties;console.log("[dev] 上报MV 优惠券模块列表，顺序".concat(n)),r.mv(e.couponModule.MV,{associated_poi_id:a.mtPoiId,from:a.from,index:n,merchant_id:a.merchantNo,trade_no:a.payOrderId})}})}}});
},{isPage:false,isComponent:true,currentFile:'acquire/caster/com-ticket-module/index.js'});require("acquire/caster/com-ticket-module/index.js");$gwx84_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx84_XC_15 || [];
function gz$gwx84_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx84_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx84_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx84_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'authComplete']]])
Z([[7],[3,'showTip']])
})(__WXML_GLOBAL__.ops_cached.$gwx84_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx84_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx84_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx84_XC_15=true;
var x=['./acquire/caster/page-evaluate-auth/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx84_XC_15_1()
var lQB=_v()
_(r,lQB)
if(_oz(z,0,e,s,gg)){lQB.wxVkey=1
var aRB=_v()
_(lQB,aRB)
if(_oz(z,1,e,s,gg)){aRB.wxVkey=1
}
aRB.wxXCkey=1
}
else{lQB.wxVkey=2
}
lQB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx84_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx84_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['acquire/caster/page-evaluate-auth/index.wxml'] = [$gwx84_XC_15, './acquire/caster/page-evaluate-auth/index.wxml'];else __wxAppCode__['acquire/caster/page-evaluate-auth/index.wxml'] = $gwx84_XC_15( './acquire/caster/page-evaluate-auth/index.wxml' );
	;__wxRoute = "acquire/caster/page-evaluate-auth/index";__wxRouteBegin = true;__wxAppCurrentFile__="acquire/caster/page-evaluate-auth/index.js";define("acquire/caster/page-evaluate-auth/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("acquire",{privacyMode:!1}),r=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,a=require("../js-util/index"),o=a.navigateTo,u=a.openMtPage,s=a.log,c=a.isMMP,h=require("../js-api-pay-result/index"),d=h.authCallback,p=h.queryAuth,g=getApp(),l=require("../js-monitor/index");r({data:{query:{},isAgree:!1,showTip:!1,authComplete:!1},onLoad:function(e){this.setData({query:e}),s.info("query",e)},onShow:function(){c()&&this.authCheck()},jumpToAgreement:function(e){var t=(null==e?void 0:e.target.dataset).type;o("page-webview-h5",{weburl:encodeURIComponent("service"===t?"https://rules-center.meituan.com/m/detail/guize/4?activeRule=1":"https://rules-center.meituan.com/m/detail/2")})},cancelAuth:function(){"H5"!==this.data.query.entry?n.showToast({title:"首次评价需先授权",duration:1e3,icon:"none",complete:function(){setTimeout((function(){n.navigateBack()}),1e3)}}):n.exitMiniProgram()},confirmAuth:(e=i(t().mark((function e(){var i,r,a,o,h,p,l,m,f=this;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(this.data.isAgree){e.next=3;break}return this.data.showTip||this.setData({showTip:!0}),e.abrupt("return");case 3:if(i=this.data.query,r=i.payOrderId,a=i.mtUserId,o=i.unionId,h=i.targetType,p=i.origin,l=i.poiId,m=i.businessOrderId,a&&o){e.next=7;break}return e.next=7,new Promise((function(e,t){try{getApp().login().then((function(){s.info("getLoginInfo",g.globalData),a=g.globalData.userId||"",o=g.globalData.unionId||"",e()}))}catch(e){t()}}));case 7:d({src:c()?2:1,payOrderId:r,mtUserId:Number(a),unionId:o,targetType:h,code:"200",origin:Number(p),poiId:Number(l),businessOrderId:m}).then((function(e){n.setStorageSync("evaluating-".concat(r),1),c()?(f.setData({authComplete:!0}),u(e.path)):n.redirectTo({url:e.path})})).catch((function(){n.showToast({title:"授权失败",duration:1e3,icon:"none",complete:function(){setTimeout((function(){n.navigateBack()}),1e3)}})}));case 8:case"end":return e.stop()}}),e,this)}))),function(){return e.apply(this,arguments)}),authCheck:function(){var e=this.data.query,t=e.mtUserId,i=e.unionId,r=e.origin;p({mtUserId:t,unionId:i,origin:r,targetType:"MT",channel:"MT"}).then((function(e){null!=e&&e.isUserAuth&&n.navigateBack()})).catch((function(e){l.reportCustomError("查询授权异常",e),s.error("查询授权异常",e)}))},toggleRadio:function(){this.setData({isAgree:!this.data.isAgree}),this.data.isAgree&&this.setData({showTip:!1})}});
},{isPage:true,isComponent:true,currentFile:'acquire/caster/page-evaluate-auth/index.js'});require("acquire/caster/page-evaluate-auth/index.js");$gwx84_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx84_XC_16 || [];
function gz$gwx84_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx84_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx84_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx84_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pay-result-page'])
Z([3,'main-wrap'])
Z([a,[3,'main-card '],[[2,'?:'],[[7],[3,'loginGuidePage']],[1,'login-guide-box'],[1,'']]])
Z([3,'goShopPage'])
Z([3,'merchant-pic'])
Z([3,'false'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'payResult']],[3,'mchImg']])
Z([[7],[3,'loginGuidePage']])
Z([[2,'>'],[[6],[[6],[[6],[[7],[3,'payResult']],[3,'rightsData']],[3,'couponDataVoList']],[3,'length']],[1,0]])
Z([[2,'&&'],[[2,'>'],[[6],[[6],[[6],[[7],[3,'payResult']],[3,'rightsData']],[3,'couponDataVoList']],[3,'length']],[1,0]],[[2,'<='],[[6],[[6],[[6],[[7],[3,'payResult']],[3,'rightsData']],[3,'couponDataVoList']],[3,'length']],[1,3]]])
Z([3,'_index'])
Z([3,'couponItem'])
Z([[6],[[6],[[7],[3,'payResult']],[3,'rightsData']],[3,'couponDataVoList']])
Z(z[11])
Z([[2,'<'],[[7],[3,'_index']],[1,3]])
Z([3,'couponClick'])
Z([a,[3,'coupon-item '],[[2,'+'],[1,'coupon-item'],[[7],[3,'_index']]]])
Z([[7],[3,'couponItem']])
Z([[2,'==='],[[6],[[7],[3,'couponItem']],[3,'couponSendStatus']],[1,1]])
Z([[2,'>='],[[6],[[6],[[6],[[7],[3,'payResult']],[3,'rightsData']],[3,'couponDataVoList']],[3,'length']],[1,3]])
Z([[2,'&&'],[[2,'>'],[[6],[[6],[[6],[[7],[3,'payResult']],[3,'rightsData']],[3,'couponDataVoList']],[3,'length']],[1,3]],[[2,'<='],[[6],[[6],[[6],[[7],[3,'payResult']],[3,'rightsData']],[3,'couponDataVoList']],[3,'length']],[1,6]]])
Z(z[11])
Z(z[12])
Z([[6],[[6],[[7],[3,'payResult']],[3,'rightsData']],[3,'topCouponList']])
Z(z[11])
Z(z[15])
Z(z[16])
Z([a,z[17][1],z[17][2]])
Z(z[18])
Z(z[19])
Z([[2,'>='],[[6],[[6],[[6],[[7],[3,'payResult']],[3,'rightsData']],[3,'topCouponList']],[3,'length']],[1,3]])
Z(z[21])
Z(z[11])
Z(z[12])
Z([[6],[[6],[[7],[3,'payResult']],[3,'rightsData']],[3,'bottomCouponList']])
Z(z[11])
Z(z[15])
Z(z[16])
Z([a,z[17][1],z[17][2]])
Z(z[18])
Z(z[19])
Z([[2,'>='],[[6],[[6],[[6],[[7],[3,'payResult']],[3,'rightsData']],[3,'bottomCouponList']],[3,'length']],[1,3]])
Z([[7],[3,'showCouponEmpty']])
Z([[2,'&&'],[[2,'!=='],[[6],[[6],[[7],[3,'payResult']],[3,'rightsData']],[3,'actionType']],[1,0]],[[7],[3,'pageBtnText']]])
Z([[6],[[7],[3,'payResult']],[3,'showShopFavorite']])
Z([[6],[[7],[3,'payResult']],[3,'showComment']])
Z([[2,'!'],[[7],[3,'loginGuidePage']]])
Z([[7],[3,'showCodeError']])
Z([[7],[3,'showCommentSuccessModal']])
Z([3,'hideCommentModal'])
Z([[7],[3,'showTicketModal']])
Z([3,'clickModalRightsBtn'])
Z([3,'hideTicketModal'])
Z([[7],[3,'payResult']])
Z([[7],[3,'showCollectModal']])
Z([3,'collectDianPing'])
Z([3,'hideCollectModal'])
Z([[7],[3,'collectType']])
Z([[7],[3,'showNetworkError']])
Z([3,'retryNetwork'])
Z([3,'com-network-error'])
Z([[7],[3,'showLoginGuide']])
Z([3,'hideLoginGuide'])
Z([3,'guideLogin'])
Z([3,'marketing'])
})(__WXML_GLOBAL__.ops_cached.$gwx84_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx84_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx84_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx84_XC_16=true;
var x=['./acquire/caster/page-marketing-code/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx84_XC_16_1()
var eTB=_n('view')
_rz(z,eTB,'class',0,e,s,gg)
var h1B=_n('view')
_rz(z,h1B,'class',1,e,s,gg)
var l5B=_n('view')
_rz(z,l5B,'class',2,e,s,gg)
var fCC=_mz(z,'image',['bindtap',3,'class',1,'lazyLoad',2,'mode',3,'src',4],[],e,s,gg)
_(l5B,fCC)
var a6B=_v()
_(l5B,a6B)
if(_oz(z,8,e,s,gg)){a6B.wxVkey=1
}
var t7B=_v()
_(l5B,t7B)
if(_oz(z,9,e,s,gg)){t7B.wxVkey=1
}
var e8B=_v()
_(l5B,e8B)
if(_oz(z,10,e,s,gg)){e8B.wxVkey=1
var cDC=_v()
_(e8B,cDC)
var hEC=function(cGC,oFC,oHC,gg){
var aJC=_v()
_(oHC,aJC)
if(_oz(z,15,cGC,oFC,gg)){aJC.wxVkey=1
var tKC=_mz(z,'view',['bindtap',16,'class',1,'data-coupon-item',2],[],cGC,oFC,gg)
var eLC=_v()
_(tKC,eLC)
if(_oz(z,19,cGC,oFC,gg)){eLC.wxVkey=1
}
var bMC=_v()
_(tKC,bMC)
if(_oz(z,20,cGC,oFC,gg)){bMC.wxVkey=1
}
eLC.wxXCkey=1
bMC.wxXCkey=1
_(aJC,tKC)
}
aJC.wxXCkey=1
return oHC
}
cDC.wxXCkey=2
_2z(z,13,hEC,e,s,gg,cDC,'couponItem','_index','_index')
}
var b9B=_v()
_(l5B,b9B)
if(_oz(z,21,e,s,gg)){b9B.wxVkey=1
var oNC=_v()
_(b9B,oNC)
var xOC=function(fQC,oPC,cRC,gg){
var oTC=_v()
_(cRC,oTC)
if(_oz(z,26,fQC,oPC,gg)){oTC.wxVkey=1
var cUC=_mz(z,'view',['bindtap',27,'class',1,'data-coupon-item',2],[],fQC,oPC,gg)
var oVC=_v()
_(cUC,oVC)
if(_oz(z,30,fQC,oPC,gg)){oVC.wxVkey=1
}
var lWC=_v()
_(cUC,lWC)
if(_oz(z,31,fQC,oPC,gg)){lWC.wxVkey=1
}
oVC.wxXCkey=1
lWC.wxXCkey=1
_(oTC,cUC)
}
oTC.wxXCkey=1
return cRC
}
oNC.wxXCkey=2
_2z(z,24,xOC,e,s,gg,oNC,'couponItem','_index','_index')
}
var o0B=_v()
_(l5B,o0B)
if(_oz(z,32,e,s,gg)){o0B.wxVkey=1
var aXC=_v()
_(o0B,aXC)
var tYC=function(b1C,eZC,o2C,gg){
var o4C=_v()
_(o2C,o4C)
if(_oz(z,37,b1C,eZC,gg)){o4C.wxVkey=1
var f5C=_mz(z,'view',['bindtap',38,'class',1,'data-coupon-item',2],[],b1C,eZC,gg)
var c6C=_v()
_(f5C,c6C)
if(_oz(z,41,b1C,eZC,gg)){c6C.wxVkey=1
}
var h7C=_v()
_(f5C,h7C)
if(_oz(z,42,b1C,eZC,gg)){h7C.wxVkey=1
}
c6C.wxXCkey=1
h7C.wxXCkey=1
_(o4C,f5C)
}
o4C.wxXCkey=1
return o2C
}
aXC.wxXCkey=2
_2z(z,35,tYC,e,s,gg,aXC,'couponItem','_index','_index')
}
var xAC=_v()
_(l5B,xAC)
if(_oz(z,43,e,s,gg)){xAC.wxVkey=1
}
var oBC=_v()
_(l5B,oBC)
if(_oz(z,44,e,s,gg)){oBC.wxVkey=1
}
a6B.wxXCkey=1
t7B.wxXCkey=1
e8B.wxXCkey=1
b9B.wxXCkey=1
o0B.wxXCkey=1
xAC.wxXCkey=1
oBC.wxXCkey=1
_(h1B,l5B)
var o2B=_v()
_(h1B,o2B)
if(_oz(z,45,e,s,gg)){o2B.wxVkey=1
}
var c3B=_v()
_(h1B,c3B)
if(_oz(z,46,e,s,gg)){c3B.wxVkey=1
}
var o4B=_v()
_(h1B,o4B)
if(_oz(z,47,e,s,gg)){o4B.wxVkey=1
}
o2B.wxXCkey=1
c3B.wxXCkey=1
o4B.wxXCkey=1
_(eTB,h1B)
var bUB=_v()
_(eTB,bUB)
if(_oz(z,48,e,s,gg)){bUB.wxVkey=1
}
var oVB=_v()
_(eTB,oVB)
if(_oz(z,49,e,s,gg)){oVB.wxVkey=1
var o8C=_n('com-comment-modal')
_rz(z,o8C,'bindhideCommentModal',50,e,s,gg)
_(oVB,o8C)
}
var xWB=_v()
_(eTB,xWB)
if(_oz(z,51,e,s,gg)){xWB.wxVkey=1
var c9C=_mz(z,'com-marketing-modal',['bindcallback',52,'bindhideModal',1,'payResult',2],[],e,s,gg)
_(xWB,c9C)
}
var oXB=_v()
_(eTB,oXB)
if(_oz(z,55,e,s,gg)){oXB.wxVkey=1
var o0C=_mz(z,'com-collect-modal',['bindcallback',56,'bindhideCollectModal',1,'collectType',2],[],e,s,gg)
_(oXB,o0C)
}
var fYB=_v()
_(eTB,fYB)
if(_oz(z,59,e,s,gg)){fYB.wxVkey=1
var lAD=_mz(z,'com-network-error',['bindrefresh',60,'case',1],[],e,s,gg)
_(fYB,lAD)
}
var cZB=_v()
_(eTB,cZB)
if(_oz(z,62,e,s,gg)){cZB.wxVkey=1
var aBD=_mz(z,'com-login-guide',['bindclose',63,'bindlogin',1,'type',2],[],e,s,gg)
_(cZB,aBD)
}
bUB.wxXCkey=1
oVB.wxXCkey=1
oVB.wxXCkey=3
xWB.wxXCkey=1
xWB.wxXCkey=3
oXB.wxXCkey=1
oXB.wxXCkey=3
fYB.wxXCkey=1
fYB.wxXCkey=3
cZB.wxXCkey=1
cZB.wxXCkey=3
_(r,eTB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx84_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx84_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['acquire/caster/page-marketing-code/index.wxml'] = [$gwx84_XC_16, './acquire/caster/page-marketing-code/index.wxml'];else __wxAppCode__['acquire/caster/page-marketing-code/index.wxml'] = $gwx84_XC_16( './acquire/caster/page-marketing-code/index.wxml' );
	;__wxRoute = "acquire/caster/page-marketing-code/index";__wxRouteBegin = true;__wxAppCurrentFile__="acquire/caster/page-marketing-code/index.js";define("acquire/caster/page-marketing-code/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../@babel/runtime/helpers/defineProperty"),e=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("acquire",{privacyMode:!1}),i=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,r=require("../js-api-marketing-code/index"),s=require("../js-util/index"),c=s.showLoading,d=s.log,u=s.toast,l=(s.setWatcher,s.navigateTo),h=s.openPage,g=s.isMMP,p=require("../js-lx-config/index").pageMarketingCode,f=require("../js-lx/index").LX,m=require("../js-config-pagePath/index"),v=getApp(),M=require("../js-monitor/index");i({data:{mtUserId:"",unionId:"",subOpenId:"",mktQrCode:"",payResult:{},actualLongitude:"",actualLatitude:"",isFirstLoad:!0,cityId:"",params:{},showCommentSuccessModal:!1,from:3,showCollectModal:!1,showCouponEmpty:!1,showTicketModal:!1,showCodeError:!1,codeErrorText:"",pageBtnText:"",pageTipText:"",showNetworkError:!1,collectType:3,showLoginGuide:!1,loginGuidePage:!1},onLoad:function(t){var e;if(d.info("onLoad",t),this.data.params=t,this.data.from=+t.from||3,this.initPageStyle(),!t.q)return o.setNavigationBarTitle({title:"扫码结果"}),void this.setData({showCodeError:!0,codeErrorText:"无法识别该二维码"});this.setData({mktQrCode:(null===(e=decodeURIComponent(t.q))||void 0===e?void 0:e.split("/qrcode/")[1])||""}),d.info("qrCodeAddress",this.data.mktQrCode),this.judgeLogin()},onShow:function(){var t=this;this.data.isFirstLoad&&this.judgeLogin();try{var e,a=null===(e=this.data.payResult)||void 0===e?void 0:e.commentData,n=a.targetType,i=a.payOrderId;if(1!==o.getStorageSync("evaluating-".concat(i)))return;var s=this.data.payResult,c=s.mtPoiId,d=s.merchantNo,l=this.data,h=l.mtUserId,p=l.unionId,f=l.from;l.mktQrCode;r.resultCallback({src:g()?2:1,payOrderId:i,mtUserId:h,unionId:p,targetType:n,poiId:c,merchantNo:d,from:f}).then((function(e){o.removeStorageSync("evaluating-".concat(i)),0!==e.commentStatus&&1===e.commentStatus&&t.setData({"payResult.commentData.status":1,"payResult.commentData.star":e.commentStar})})).catch((function(){u("未获取到评价结果，请重新评价"),o.removeStorageSync("evaluating-".concat(i))}))}catch(t){}},onHide:function(){f.pd()},onUnload:function(){f.pd(),f.clearTag(this)},initPageStyle:function(){d.info("initPageStyle"),o.setBackgroundTextStyle({textStyle:"dark"}),o.setNavigationBarColor({frontColor:"#000000",backgroundColor:"#FFE314"}),o.setBackgroundColor({backgroundColor:"#FFFFFF",backgroundColorTop:"#FFE314",backgroundColorBottom:"#FFFFFF"})},judgeLogin:function(){var t=this;d.info("judgeLogin"),this.setData({isFirstLoad:!1}),v.getAuthInfo().then(function(){var e=n(a().mark((function e(n){var o,i;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return d.info("getAuthInfo success",n),e.next=3,t.getCityInfo();case 3:return e.next=5,t.getLocationInfo();case 5:if(o=n.token,i=n.userId,o&&i){e.next=10;break}return e.next=9,t.getMerchantInfo();case 9:return e.abrupt("return");case 10:t.setData({isFirstLoad:!0}),t.refreshPage(!0,!0,!0);case 12:case"end":return e.stop()}}),e)})));return function(t){return e.apply(this,arguments)}}()).catch((function(e){M.reportCustomError("getAuthInfo fail",e),d.error("getAuthInfo fail",e),t.setData({isFirstLoad:!0}),t.refreshPage(!0,!0,!0)}))},getCityInfo:function(){var t=this;return v.getCityInfo().then((function(e){d.info("getCityInfo",e),t.setData({cityId:e.id})}))},getLocationInfo:function(){var t=this;return v.getLocation().then((function(e){d.info("getLocationInfo",e);var a=e.longitude,n=e.latitude;t.setData({actualLongitude:a,actualLatitude:n})}))},getMerchantInfo:function(){var t=this;c();var e={mktQrCode:this.data.mktQrCode};d.info("getMerchantInfo",e),r.getMerchantInfo(e).then((function(e){d.info("getMerchantInfo success",e),o.hideLoading();var a=e.merchantName,n=e.mchImg,i=e.merchantNo;if(f.pv(p.PV,{merchant_id:i||"",page_status:"正常"}),!a||!n)return t.setData({isFirstLoad:!0}),void t.refreshPage(!1,!1,!0);t.setData({showLoginGuide:!0,loginGuidePage:!0,"payResult.mchImg":n,"payResult.merchantName":a,"payResult.merchantNo":i}),f.mv(p.loginGuideModal.MV,{from:t.data.from,merchant_id:i})})).catch((function(e){d.info("getMerchantInfo fail",e),o.hideLoading(),t.setData({isFirstLoad:!0}),t.refreshPage(!0,!0,!0)}))},hideTicketModal:function(){d.info("隐藏优惠券弹框"),this.setData({showTicketModal:!1})},getLoginInfo:function(){var t=this;return v.login().then((function(){d.info("获取登录信息",v.globalData);var e=v.globalData,a=e.openId,n=e.userId,o=e.unionId;t.setData({mtUserId:n,subOpenId:a,unionId:o})}))},getMarketingInfo:function(t){var e=this;t&&c();var a=this.data,n={mktQrCode:a.mktQrCode,src:1,mtUserId:a.mtUserId,unionId:a.unionId,subOpenId:a.subOpenId,actualLongitude:a.actualLongitude,actualLatitude:a.actualLatitude,cityId:a.cityId,from:a.from};d.info("getMarketingInfo",n),r.getMarketingInfo(n).then((function(t){var a,n,i,r;d.info("getMarketingInfo success",t),o.hideLoading();var s=!1;null!=t&&null!==(a=t.rightsData)&&void 0!==a&&null!==(n=a.couponDataVoList)&&void 0!==n&&n.length?(t.rightsData.couponDataVoList=e.filterCouponData(t),e.formatCouponData(t)):s=!0;var c=e.data.isFirstLoad&&(null==t||null===(i=t.rightsData)||void 0===i||null===(r=i.couponDataVoList)||void 0===r?void 0:r.length)>0&&0!==(null==t?void 0:t.popUpType);e.setData({payResult:t,showCouponEmpty:s,showTicketModal:c}),e.initPageText(),f.pv(p.PV,{merchant_id:(null==t?void 0:t.merchantNo)||"",page_status:"正常"}),e.reportMV(t),e.setData({isFirstLoad:!1}),o.setNavigationBarTitle({title:"本店消费天天领券"})})).catch((function(t){d.info("getMarketingInfo fail",t),o.hideLoading(),o.setNavigationBarTitle({title:"扫码结果"}),e.setData({isFirstLoad:!1});var a="";switch(null==t?void 0:t.retCode){case"20050":a="无法识别该二维码";break;case"20051":a="扫码失败";break;default:a="网络异常，请重试"}e.setData({showCodeError:!0,codeErrorText:a}),f.pv(p.PV,{merchant_id:"",page_status:a})}))},filterCouponData:function(t){var e,a,n,o=null==t||null===(e=t.rightsData)||void 0===e||null===(a=e.couponDataVoList)||void 0===a?void 0:a.filter((function(t){return 1===t.couponSendStatus}));return null!=o&&o.length?o:null==t||null===(n=t.rightsData)||void 0===n?void 0:n.couponDataVoList},formatCouponData:function(t){var e=t.rightsData.couponDataVoList,a=e.length;a>=6?(t.rightsData.topCouponList=e.slice(0,3),t.rightsData.bottomCouponList=e.slice(3,6)):a>=5?(t.rightsData.topCouponList=e.slice(0,3),t.rightsData.bottomCouponList=e.slice(3,5)):a>=4?(t.rightsData.topCouponList=e.slice(0,2),t.rightsData.bottomCouponList=e.slice(2,4)):t.rightsData.topCouponList=e},initPageText:function(){var t,e;d.info("initPageText");var a=null===(t=this.data)||void 0===t||null===(e=t.payResult)||void 0===e?void 0:e.rightsData,n=a.actionType,o=a.couponDataVoList,i=void 0===o?[]:o,r="",s="";switch(n){case 10:r="收藏店铺 不错过优惠",s=null!=i&&i.length?"优惠券可至【美团-我的-红包卡券】查看并使用\n收藏信息可至【美团-我的-收藏】查看":"收藏信息可至【美团-我的-收藏】查看";break;case 11:r="收藏本店并领券",s=null!=i&&i.length?"优惠券可至【美团-我的-红包卡券】查看并使用\n收藏信息可至【美团-我的-收藏】查看":"";break;case 20:r="领取优惠并进店逛逛",s=null!=i&&i.length?"优惠券可至【美团-我的-红包卡券】查看并使用":"";break;case 30:r="更多福利 进店逛逛",s=null!=i&&i.length?"优惠券可至【美团-我的-红包卡券】查看并使用":""}this.setData({pageBtnText:r,pageTipText:s})},reportMV:function(t){var a,n,o,i,r,s=this,c=null==t?void 0:t.merchantNo,u=(null==t||null===(a=t.commentData)||void 0===a?void 0:a.payOrderId)||"",l=this.data,h=l.pageBtnText,g=l.commentData;null!=t&&null!==(n=t.rightsData)&&void 0!==n&&null!==(o=n.couponDataVoList)&&void 0!==o&&o.length&&(null==t||null===(r=t.rightsData)||void 0===r||r.couponDataVoList.forEach((function(t){var a=t.playId,n=t.typeName,o=t.amountOrDiscount,i=t.adxTrackingDataVo,r=s.getJwReportData(i);f.mv(p.couponModule.MV,e({play_id:"".concat(a,"_").concat(n,"_").concat(o),merchant_id:c},r))})),d.info("上报MV-页面券信息",c,play_id));if(null!=t&&null!==(i=t.rightsData)&&void 0!==i&&i.actionType&&(d.info("上报MV-权限主按钮",c,h),f.mv(p.pageRightsMainBtn.MV,{button_name:h,merchant_id:c})),null!=t&&t.showShopFavorite){var m=(null==t?void 0:t.shopFavoriteDataList[0].status)||0;d.info("上报MV-收藏",c,m),f.mv(p.collectModule.MV,{merchant_id:c,status:m})}if(null!=t&&t.showComment){var v=(null==g?void 0:g.status)||0;d.info("上报MV-评价",c,v,u),f.mv(p.commentModule.MV,{merchant_id:c,status:v,trade_no:u})}},clickPageRightsBtn:function(){var t=this;return n(a().mark((function e(){var n;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:n=t.data.payResult.rightsData.actionType,t.reportPageRightsMainBtnMC(n),e.t0=n,e.next=10===e.t0?5:11===e.t0?19:20===e.t0?48:30===e.t0?63:65;break;case 5:return e.prev=5,c(),e.next=9,t.addFavorite();case 9:o.hideLoading(),u("收藏成功"),e.next=17;break;case 13:e.prev=13,e.t1=e.catch(5),o.hideLoading(),u("收藏失败");case 17:return t.getMarketingInfo(),e.abrupt("break",65);case 19:return e.prev=19,c(),e.next=23,t.addFavorite();case 23:return e.next=25,t.receiveMchCoupon();case 25:o.hideLoading(),u("收藏成功 领券成功"),e.next=46;break;case 29:if(e.prev=29,e.t2=e.catch(19),"addFail"!==e.t2){e.next=45;break}return e.prev=32,e.next=35,t.receiveMchCoupon();case 35:o.hideLoading(),u("收藏失败 领券成功"),e.next=43;break;case 39:e.prev=39,e.t3=e.catch(32),o.hideLoading(),u("收藏失败 领券失败");case 43:e.next=46;break;case 45:"receiveFail"===e.t2?(o.hideLoading(),u("收藏成功 领券失败")):o.hideLoading();case 46:return t.getMarketingInfo(),e.abrupt("break",65);case 48:return e.prev=48,c(),e.next=52,t.receiveMchCoupon();case 52:o.hideLoading(),u("领券成功 即将进店逛逛"),e.next=60;break;case 56:e.prev=56,e.t4=e.catch(48),o.hideLoading(),u("领券失败 即将进店逛逛");case 60:return setTimeout((function(){t.goShopPage("rightBtn")}),3e3),t.getMarketingInfo(),e.abrupt("break",65);case 63:t.goShopPage("rightBtn"),d.info("更多福利 进店逛逛");case 65:case"end":return e.stop()}}),e,null,[[5,13],[19,29],[32,39],[48,56]])})))()},setTagModalRightsBtn:function(){var t=this.data.payResult||{},e=null==t?void 0:t.merchantNo,a=this.initModalBtnText(t),n=this.getRightsDataPlayId(t);d.info("设置Tag-弹框权益区主按钮",e,n,a),this.setReportTag(Object.assign({button_name:a,play_id:n,merchant_id:e},{bid:p.couponModal.MC}))},initModalBtnText:function(t){var e=t.popUpType;return e?{10:"收藏本店并领券",20:"领取优惠并进店逛逛",21:"领取优惠",60:"开心收下"}[e]:""},clickModalRightsBtn:function(){var t=this;return n(a().mark((function e(){var n;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:t.hideTicketModal(),20===(n=t.data.payResult.popUpType)&&t.setTagModalRightsBtn(),t.reportModalRightsBtnMC(),e.t0=n,e.next=10===e.t0?7:20===e.t0?36:60===e.t0?51:54;break;case 7:return e.prev=7,c(),e.next=11,t.addFavorite();case 11:return e.next=13,t.receiveMchCoupon();case 13:o.hideLoading(),u("收藏成功 领券成功"),e.next=34;break;case 17:if(e.prev=17,e.t1=e.catch(7),"addFail"!==e.t1){e.next=33;break}return e.prev=20,e.next=23,t.receiveMchCoupon();case 23:o.hideLoading(),u("收藏失败 领券成功"),e.next=31;break;case 27:e.prev=27,e.t2=e.catch(20),o.hideLoading(),u("收藏失败 领券失败");case 31:e.next=34;break;case 33:"receiveFail"===e.t1?(o.hideLoading(),u("收藏成功 领券失败")):o.hideLoading();case 34:return t.getMarketingInfo(),e.abrupt("break",54);case 36:return e.prev=36,c(),e.next=40,t.receiveMchCoupon();case 40:o.hideLoading(),u("领券成功 即将进店逛逛"),e.next=48;break;case 44:e.prev=44,e.t3=e.catch(36),o.hideLoading(),u("领券失败 即将进店逛逛");case 48:return setTimeout((function(){t.goShopPage("rightBtn")}),3e3),t.getMarketingInfo(),e.abrupt("break",54);case 51:return d.info("开心收下"),u("领券成功"),e.abrupt("break",54);case 54:case"end":return e.stop()}}),e,null,[[7,17],[20,27],[36,44]])})))()},getJwReportData:function(t){return{ad_id:(null==t?void 0:t.trackingId)||-999,biz_id:(null==t?void 0:t.bizId)||-999,campaign_id:(null==t?void 0:t.campaignId)||-999,campaign_platform:(null==t?void 0:t.campaignPlatform)||-999,fin_biz:"pay",pos_id:(null==t?void 0:t.posId)||-999,utm_source:(null==t?void 0:t.utmSource)||-999}},reportModalRightsBtnMC:function(){var t=this.properties.payResult||{},e=null==t?void 0:t.merchantNo,a=this.initModalBtnText(t),n=this.getRightsDataPlayId(t);d.info("上报MC-弹框券信息",e,n,a),f.mc(p.couponModal.MC,{button_name:a,play_id:n,merchant_id:e})},setReportTag:function(e){f.setTagWithCtx(this,"offline_payment",t({},p.PV,e))},reportPageCouponMC:function(t){var a,n=t.playId,o=t.typeName,i=t.amountOrDiscount,r=t.adxTrackingDataVo,s=(null===(a=this.data)||void 0===a?void 0:a.payResult)||{},c=null==s?void 0:s.merchantNo,u="".concat(n,"_").concat(o,"_").concat(i),l=this.getJwReportData(r);this.setReportTag(Object.assign(e({merchant_id:c,play_id:u},l),{bid:p.couponModule.MC})),d.info("上报MC-页面优惠券",c,u),f.mc(p.couponModule.MC,e({merchant_id:c,play_id:u},l))},reportPageRightsMainBtnMC:function(t){var e,a,n=null===(e=this.data)||void 0===e||null===(a=e.payResult)||void 0===a?void 0:a.merchantNo,o=this.data.pageBtnText;[20,30].includes(t)&&(d.info("设置Tag-页面权益按钮"),this.setReportTag(Object.assign({merchant_id:n,button_name:o},{bid:p.pageRightsMainBtn.MC}))),d.info("上报MC-页面权益按钮",n,o),f.mc(p.pageRightsMainBtn.MC,{merchant_id:n,button_name:o})},reportCollectDianPingMC:function(){var t,e,a=null===(t=this.data)||void 0===t||null===(e=t.payResult)||void 0===e?void 0:e.merchantNo;d.info("上报MC-收藏模块"),f.mc(p.collectModule.MC,{merchant_id:a})},reportCommentMC:function(){var t,e,a,n,o,i,r,s,c=null===(t=this.data)||void 0===t||null===(e=t.payResult)||void 0===e?void 0:e.merchantNo,u=(null===(a=this.data)||void 0===a||null===(n=a.payResult)||void 0===n||null===(o=n.commentData)||void 0===o?void 0:o.status)||0,l=(null===(i=this.data)||void 0===i||null===(r=i.payResult)||void 0===r||null===(s=r.commentData)||void 0===s?void 0:s.payOrderId)||"";0===u&&(d.info("设置Tag-点评",c,u,l),this.setReportTag(Object.assign({merchant_id:c,status:u,trade_no:l},{bid:p.commentModule.MC}))),d.info("上报MC-点评",c,u,l),f.mc(p.commentModule.MC,{merchant_id:c,status:u,trade_no:l})},receiveMchCoupon:function(){var t=this.data,e=t.mtUserId,a=t.from,n=t.mktQrCode,o=this.data.payResult,i={mtUserId:e,merchantNo:o.merchantNo,from:a,mktQrCode:n,token:o.couponToken};return new Promise((function(t,e){r.receiveMchCoupon(i).then((function(){t("receiveSuccess")})).catch((function(t){d.info("领取优惠券失败",t),e("receiveFail")}))}))},couponClick:function(t){d.info("点击优惠券",t.currentTarget.dataset);var e=t.currentTarget.dataset.couponItem;this.reportPageCouponMC(e),1===e.couponSendStatus&&h(m.couponPage())},getCurrentCollectType:function(){1!==this.data.payResult.shopFavoriteDataList[0].status&&this.setData({showCollectModal:!0,collectType:3})},addFavorite:function(t){var a=this,n=this.data,i=n.mtUserId,s=n.from,l=n.mktQrCode,h=this.data.payResult,g=h.merchantNo,p=h.shopFavoriteDataList,f={mktQrCode:l,mtUserId:i,merchantNo:g,from:s};return f.favoriteShopList=(null==p?void 0:p.length)&&p.map((function(t){return{originPoiId:t.originPoiId,originPoiType:t.originPoiType,userId:t.userId}}))||[],t&&c(),new Promise((function(n,i){r.addFavorites(e({},f)).then((function(e){t&&o.hideLoading(),d.info("收藏成功",e),3===t?(u("收藏成功 可到大众点评查看"),a.reportCollectDianPingMC(),a.getMarketingInfo()):n("addSuccess")})).catch((function(e){t&&o.hideLoading(),d.info("收藏失败",e),3===t?(u("收藏失败"),a.reportCollectDianPingMC()):i("addFail")}))}))},hideCollectModal:function(){this.setData({showCollectModal:!1})},collectDianPing:function(){var t=this;return n(a().mark((function e(){return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.addFavorite(3);case 2:case"end":return e.stop()}}),e)})))()},goShopPage:function(t){var e,a,n,o,i;null!==(e=this.data.payResult)&&void 0!==e&&e.mchUrl&&(h(this.data.payResult.mchUrl),d.info("设置Tag-跳转店铺"),"rightBtn"!==t&&(this.setReportTag(Object.assign({merchant_id:(null===(a=this.data)||void 0===a||null===(n=a.payResult)||void 0===n?void 0:n.merchantNo)||""},{bid:p.merchantInfo.MC})),d.info("上报MC-跳转店铺"),f.mc(p.merchantInfo.MC,{merchant_id:(null===(o=this.data)||void 0===o||null===(i=o.payResult)||void 0===i?void 0:i.merchantNo)||""})))},toComment:function(){var t;this.reportCommentMC();var e=null===(t=this.data.payResult)||void 0===t?void 0:t.commentData,a=e.status,n=e.star,i=e.link,s=e.path,c=e.targetType,d=e.isUserAuth,u=e.payOrderId;if(1!==a)if("DP"!==c)if("MT"!==c)l("page-webview-h5",{weburl:encodeURIComponent(i)});else{var p=this.data.payResult,f=p.mtPoiId,m=p.origin,v=this.data,M=v.mtUserId,C=v.unionId;if(1===d){r.updateMTEvaluate({src:g()?2:1,payOrderId:u,mtPoiId:f,mtUserId:M,unionId:C,origin:m});try{o.setStorageSync("evaluating-".concat(u),1)}catch(t){}return void h(s)}l(s,{payOrderId:u,mtUserId:M,unionId:C,targetType:c,code:"200",origin:m,poiId:f})}else l("page-webview-h5",{weburl:encodeURIComponent(i)});else n&&this.setData({showCommentSuccessModal:!0})},hideCommentModal:function(){this.setData({showCommentSuccessModal:!1})},goActivityExplainPage:function(){o.navigateTo({url:"/lancer/index?scene=cube169381"}),d.info("上报MC-跳转活动说明页"),f.mc(p.activityEntry.MC)},getRightsDataPlayId:function(t){var e,a;return(null==t||null===(e=t.rightsData)||void 0===e||null===(a=e.couponDataVoList)||void 0===a?void 0:a.map((function(t){var e=t.playId,a=t.typeName,n=t.amountOrDiscount;return"".concat(e,"_").concat(a,"_").concat(n)})))||[]},refreshPage:function(){var t=arguments,e=this;return n(a().mark((function n(){var o,i,r;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(o=t.length>0&&void 0!==t[0]&&t[0],i=t.length>1&&void 0!==t[1]&&t[1],r=t.length>2&&void 0!==t[2]&&t[2],d.info("refreshPage",o,i,r),e.setData({showNetworkError:!1}),a.prev=5,!i){a.next=11;break}return a.next=9,e.getCityInfo();case 9:return a.next=11,e.getLocationInfo();case 11:if(!r){a.next=14;break}return a.next=14,e.getLoginInfo();case 14:a.next=20;break;case 16:a.prev=16,a.t0=a.catch(5),M.reportCustomError("refreshPage fail",a.t0),d.error("refreshPage fail",a.t0);case 20:e.getMarketingInfo(o);case 21:case"end":return a.stop()}}),n,null,[[5,16]])})))()},retryNetwork:function(){d.info("retryNetwork"),this.setData({showNetworkError:!1}),this.refreshPage(!0,!0,!0)},hideLoginGuide:function(){var t;d.info("hideLoginGuide"),this.setData({showLoginGuide:!1}),f.mv(p.loginGuideBtn.MV,{from:this.data.from,merchant_id:null===(t=this.data.payResult)||void 0===t?void 0:t.merchantNo})},guideLogin:function(){var t,e;(d.info("guideLogin"),this.data.showLoginGuide)?f.mc(p.loginGuideModal.MC,{from:this.data.from,merchant_id:null===(t=this.data.payResult)||void 0===t?void 0:t.merchantNo}):f.mc(p.loginGuideBtn.MC,{from:this.data.from,merchant_id:null===(e=this.data.payResult)||void 0===e?void 0:e.merchantNo});this.setData({showLoginGuide:!1,loginGuidePage:!1,isFirstLoad:!0}),this.refreshPage(!0,!0,!0)},onPullDownRefresh:function(){d.info("onPullDownRefresh"),o.stopPullDownRefresh();var t=this.data,e=t.showCollectModal,a=t.showTicketModal,n=t.showCommentSuccessModal,i=t.showLoginGuide;e||a||n||i||this.judgeLogin()}});
},{isPage:true,isComponent:true,currentFile:'acquire/caster/page-marketing-code/index.js'});require("acquire/caster/page-marketing-code/index.js");$gwx84_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx84_XC_17 || [];
function gz$gwx84_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx84_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx84_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx84_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'ios-iphoneX near-recommend-page'])
Z([[7],[3,'showTicketModal']])
Z([3,'getTicket'])
Z([3,'hideTicketModal'])
Z([[7],[3,'ticketList']])
Z([[2,'>'],[[6],[[7],[3,'ticketList']],[3,'length']],[1,0]])
Z([3,'clickPageCoupon'])
Z([[7],[3,'from']])
Z([[7],[3,'merchantNo']])
Z([[7],[3,'mtPoiId']])
Z([[7],[3,'payOrderId']])
Z([[7],[3,'refreshPageCount']])
Z(z[4])
Z(z[5])
Z([[2,'>'],[[6],[[7],[3,'merchantList']],[3,'length']],[1,0]])
Z(z[14])
Z([3,'jumpWmPoi'])
Z(z[7])
Z([[7],[3,'merchantList']])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z([[2,'>'],[[7],[3,'showMerchantEmptyType']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx84_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx84_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx84_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx84_XC_17=true;
var x=['./acquire/caster/page-near-recommend/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx84_XC_17_1()
var eDD=_n('view')
_rz(z,eDD,'class',0,e,s,gg)
var bED=_v()
_(eDD,bED)
if(_oz(z,1,e,s,gg)){bED.wxVkey=1
var cJD=_mz(z,'com-ticket-modal',['bindcallback',2,'bindhideModal',1,'ticketList',2],[],e,s,gg)
_(bED,cJD)
}
var oFD=_v()
_(eDD,oFD)
if(_oz(z,5,e,s,gg)){oFD.wxVkey=1
var hKD=_mz(z,'com-ticket-module',['bindcallback',6,'from',1,'merchantNo',2,'mtPoiId',3,'payOrderId',4,'refreshPageCount',5,'ticketList',6],[],e,s,gg)
_(oFD,hKD)
}
var xGD=_v()
_(eDD,xGD)
if(_oz(z,13,e,s,gg)){xGD.wxVkey=1
var oLD=_v()
_(xGD,oLD)
if(_oz(z,14,e,s,gg)){oLD.wxVkey=1
}
oLD.wxXCkey=1
}
var oHD=_v()
_(eDD,oHD)
if(_oz(z,15,e,s,gg)){oHD.wxVkey=1
var cMD=_mz(z,'com-merchant-list',['bindcallback',16,'from',1,'merchantList',2,'merchantNo',3,'mtPoiId',4,'payOrderId',5,'refreshPageCount',6],[],e,s,gg)
_(oHD,cMD)
}
var fID=_v()
_(eDD,fID)
if(_oz(z,23,e,s,gg)){fID.wxVkey=1
}
bED.wxXCkey=1
bED.wxXCkey=3
oFD.wxXCkey=1
oFD.wxXCkey=3
xGD.wxXCkey=1
oHD.wxXCkey=1
oHD.wxXCkey=3
fID.wxXCkey=1
_(r,eDD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx84_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx84_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['acquire/caster/page-near-recommend/index.wxml'] = [$gwx84_XC_17, './acquire/caster/page-near-recommend/index.wxml'];else __wxAppCode__['acquire/caster/page-near-recommend/index.wxml'] = $gwx84_XC_17( './acquire/caster/page-near-recommend/index.wxml' );
	;__wxRoute = "acquire/caster/page-near-recommend/index";__wxRouteBegin = true;__wxAppCurrentFile__="acquire/caster/page-near-recommend/index.js";define("acquire/caster/page-near-recommend/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/defineProperty"),e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("acquire",{privacyMode:!1}),i=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,n=require("../js-api-near-recommend/index"),r=require("../js-util/index"),d=r.showLoading,c=r.openPage,s=r.log,u=r.isMMP,m=require("../js-lx-config/index").pageNearRecommend,l=require("../js-lx/index").LX,h=require("../js-config-pagePath/index"),p=getApp();i({data:{ticketList:[],merchantList:[],showTicketModal:!1,showMerchantEmptyType:0,mtUserId:"",mtPoiId:"",payOrderId:"",merchantNo:"",cityId:"",longitude:"",latitude:"",actualLongitude:"",actualLatitude:"",unionId:"",from:0,refreshPageCount:0,osType:0},onLoad:function(t){var i=this;return a(e().mark((function a(){var n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s.info("页面参数",t),i.data.params=t,i.data.from=+t.from||0,n=o.getSystemInfoSync(),i.data.osType="IOS"===n.platform.toUpperCase()?1:0,i.initPageStyle(),i.initPageParams(t),e.next=9,i.getLoginInfo();case 9:return e.next=11,i.getCityInfo();case 11:return e.next=13,i.getLocationInfo();case 13:return d(),e.next=16,i.getNearRecommend();case 16:case"end":return e.stop()}}),a)})))()},onShow:function(){s.info("onShow");var t=this.data.params;l.pv(m.PV,{associated_poi_id:t.mtPoiId,from:this.data.from,merchant_id:t.merchantNo,trade_no:t.payOrderId})},initPageStyle:function(){o.setNavigationBarTitle({title:"附近优惠推荐"}),o.setBackgroundTextStyle({textStyle:"dark"})},initPageParams:function(t){var e=t.mtPoiId,a=t.payOrderId,o=t.merchantNo;this.data.mtPoiId=e,this.data.payOrderId=a,this.data.merchantNo=o},hideTicketModal:function(t){if(this.setData({showTicketModal:!1}),1!==t){var e=this.data.params;l.mc(m.couponModal.closeBtn.MC,{associated_poi_id:e.mtPoiId,from:this.data.from,merchant_id:e.merchantNo,trade_no:e.payOrderId})}},getTicket:function(){this.hideTicketModal(1);var t=this.data.params;l.mc(m.couponModal.getCouponBtn.MC,{associated_poi_id:t.mtPoiId,from:this.data.from,merchant_id:t.merchantNo,trade_no:t.payOrderId})},clickPageCoupon:function(t){var e=t.detail,a=this.data.params;c(h.couponPage()),l.mc(m.couponModule.MC,{associated_poi_id:a.mtPoiId,from:this.data.from,index:e.index,merchant_id:a.merchantNo,trade_no:a.payOrderId})},getLoginInfo:function(){var t=this;return p.login().then((function(){s.info("获取登录信息",p.globalData);var e=p.globalData,a=e.openId,o=e.userId,i=e.unionId;t.data.mtUserId=o,t.data.subOpenId=a,t.data.unionId=i}))},getCityInfo:function(){var t=this;return p.getCityInfo().then((function(e){s.info("首页经纬度信息",e),t.data.cityId=e.id,t.data.longitude=e.lng,t.data.latitude=e.lat}))},getLocationInfo:function(){var t=this;return p.getLocation().then((function(e){s.info("实际经纬度信息：",e),t.data.actualLongitude=e.longitude,t.data.actualLatitude=e.latitude}))},getNearRecommend:function(){var t=this;d();var e=this.data,a=e.mtUserId,i=e.mtPoiId,r=e.payOrderId,c=e.merchantNo,m=e.cityId,l=e.longitude,h=e.latitude,p=e.actualLongitude,f=e.actualLatitude,g=e.unionId,I=e.from;n.getNearRecommendInfoApi({osType:this.data.osType,src:u()?2:1,mtUserId:a,mtPoiId:i,payOrderId:r,merchantNo:c,cityId:m,longitude:l,latitude:h,actualLongitude:p,actualLatitude:f,unionId:g,from:I}).then((function(e){var a,i,n,r,d,c,u;o.hideLoading(),s.info("获取附件优惠推荐信息",e),t.reportMV(e);var m=e.discountPeak,l=0;null==e||null===(a=e.wmCouponList)||void 0===a||a.forEach((function(t,e){t.index=e,t.amountOrDiscount.toString().length>2&&(t.showSmallFont=!0)})),null===(i=e.recMchList)||void 0===i||i.forEach((function(t,e){t.discount=m,t.index=e})),null===(n=e.wmCouponList)||void 0===n||!n.length||0!==(null===(r=e.recMchList)||void 0===r?void 0:r.length)&&e.recMchList||(l=1),0!==(null===(d=e.wmCouponList)||void 0===d?void 0:d.length)&&e.wmCouponList||0!==(null===(c=e.recMchList)||void 0===c?void 0:c.length)&&e.recMchList||(l=2,s.info("没有优惠券&&附近推荐商家"));var h=t.data.refreshPageCount+1;t.setData({ticketList:(null==e?void 0:e.wmCouponList)||[],merchantList:(null==e?void 0:e.recMchList)||[],showTicketModal:(null==e||null===(u=e.wmCouponList)||void 0===u?void 0:u.length)>0,refreshPageCount:h,showMerchantEmptyType:l}),o.stopPullDownRefresh()})).catch((function(e){s.info("获取附近优惠推荐信息fail",e),o.hideLoading(),o.stopPullDownRefresh(),t.setData({showMerchantEmptyType:2})}))},reportMV:function(t){var e,a=this,o=this.data.params;(null==t||null===(e=t.wmCouponList)||void 0===e?void 0:e.length)>0&&(l.mv(m.couponModal.MV,{associated_poi_id:null==o?void 0:o.mtPoiId,from:this.data.from,merchant_id:null==o?void 0:o.merchantNo,trade_no:null==o?void 0:o.payOrderId}),t.wmCouponList.forEach((function(t){l.mv(m.couponModal.coupon.MV,{associated_poi_id:null==o?void 0:o.mtPoiId,coupon_id:t.couponId,from:a.data.from,merchant_id:null==o?void 0:o.merchantNo,trade_no:null==o?void 0:o.payOrderId})})))},setReportTag:function(e){l.setTagWithCtx(this,"offline_payment",t({},m.PV,e))},jumpWmPoi:function(t){var e=t.detail,a=this.data.params,o={associated_poi_id:a.mtPoiId,from:this.data.from,index:e.index,merchant_id:a.merchantNo,poi_id:e.mtPoiId,trade_no:a.payOrderId};this.setReportTag(Object.assign({bid:m.merchantList.MC},o)),l.mc(m.merchantList.MC,o),c(h.wmPoiPage(e.wmPoiId))},onPullDownRefresh:function(){this.getNearRecommend()},onHide:function(){l.pd()},onUnload:function(){l.pd(),l.clearTag(this)}});
},{isPage:true,isComponent:true,currentFile:'acquire/caster/page-near-recommend/index.js'});require("acquire/caster/page-near-recommend/index.js");$gwx84_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx84_XC_18 || [];
function gz$gwx84_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx84_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx84_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx84_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pay-result-page'])
Z([[7],[3,'loginGuidePage']])
Z([a,[3,'main-wrap '],[[2,'?:'],[[2,'||'],[[2,'||'],[[6],[[7],[3,'payResult']],[3,'showRights']],[[2,'&&'],[[6],[[7],[3,'payResult']],[3,'showAd']],[[2,'==='],[[6],[[6],[[7],[3,'payResult']],[3,'adData']],[3,'adType']],[1,1]]]],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'payResult']],[3,'showRights']]],[[2,'!'],[[6],[[7],[3,'payResult']],[3,'showComment']]]],[[2,'!'],[[6],[[7],[3,'payResult']],[3,'showShopFavorite']]]],[[2,'!'],[[7],[3,'showAd']]]],[[2,'==='],[[6],[[7],[3,'payResult']],[3,'showNearRec']],[1,1]]]],[1,'has-card'],[1,'']]])
Z([[6],[[7],[3,'payResult']],[3,'showRights']])
Z([3,'main-card'])
Z([[2,'==='],[[7],[3,'showGroupType']],[1,1]])
Z([3,'showGroupExplainModal'])
Z([3,'group-wrap'])
Z([3,'group-icon'])
Z([3,'false'])
Z([3,'aspectFill'])
Z([[6],[[6],[[7],[3,'payResult']],[3,'wmFansGroupData']],[3,'wmFansGroupIconUrl']])
Z([3,'tip-icon'])
Z(z[9])
Z(z[10])
Z([3,'https://p0.meituan.net/wxapp/5022b627decc459d9d0fadb15bb3f421365.png'])
Z([[2,'==='],[[7],[3,'showGroupType']],[1,2]])
Z(z[6])
Z(z[11])
Z([[6],[[6],[[7],[3,'payResult']],[3,'wmFansGroupData']],[3,'wmFansGroupName']])
Z([[6],[[6],[[7],[3,'payResult']],[3,'rightsData']],[3,'topCouponList']])
Z([3,'_index'])
Z([3,'couponItem'])
Z(z[20])
Z(z[21])
Z([3,'couponClick'])
Z([3,'coupon-item'])
Z([[7],[3,'couponItem']])
Z([[6],[[7],[3,'couponItem']],[3,'couponId']])
Z([[2,'==='],[[6],[[7],[3,'couponItem']],[3,'couponSendStatus']],[1,1]])
Z([[2,'>='],[[6],[[6],[[6],[[7],[3,'payResult']],[3,'rightsData']],[3,'topCouponList']],[3,'length']],[1,3]])
Z([[6],[[6],[[7],[3,'payResult']],[3,'rightsData']],[3,'bottomCouponList']])
Z(z[21])
Z(z[22])
Z(z[31])
Z(z[21])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[28])
Z(z[29])
Z([[2,'>='],[[6],[[6],[[6],[[7],[3,'payResult']],[3,'rightsData']],[3,'bottomCouponList']],[3,'length']],[1,3]])
Z([[7],[3,'showCouponEmpty']])
Z([[7],[3,'isShowRightButton']])
Z([[2,'||'],[[2,'||'],[[7],[3,'showRightsBottomCouponTip']],[[7],[3,'showRightsBottomGroupTip']]],[[7],[3,'showRightsBottomCollectTip']]])
Z([3,'rights-tip-wrap'])
Z([[7],[3,'showRightsBottomCouponTip']])
Z([[7],[3,'showRightsBottomGroupTip']])
Z([[7],[3,'showRightsBottomCollectTip']])
Z([[6],[[7],[3,'payResult']],[3,'showComment']])
Z([[6],[[7],[3,'payResult']],[3,'showShopFavorite']])
Z([[2,'==='],[[6],[[7],[3,'payResult']],[3,'showNearRec']],[1,1]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'payResult']],[3,'showRights']]],[[2,'!'],[[6],[[7],[3,'payResult']],[3,'showComment']]]],[[2,'!'],[[6],[[7],[3,'payResult']],[3,'showShopFavorite']]]],[[2,'!'],[[7],[3,'showAd']]]])
Z([[6],[[7],[3,'payResult']],[3,'showAd']])
Z([a,[3,'ad-wrap '],[[2,'+'],[1,'ad-'],[[6],[[6],[[7],[3,'payResult']],[3,'adData']],[3,'adType']]]])
Z([3,'lx-mv-page-pay-result-ads'])
Z([[2,'==='],[[6],[[6],[[7],[3,'payResult']],[3,'adData']],[3,'adType']],[1,3]])
Z([[2,'>'],[[6],[[6],[[6],[[7],[3,'payResult']],[3,'adData']],[3,'adDetailList']],[3,'length']],[1,0]])
Z([3,'ad-swiper'])
Z([1,true])
Z([3,'adSwiperChange'])
Z(z[59])
Z([1,false])
Z([1,2000])
Z(z[21])
Z([3,'adItem'])
Z([[6],[[6],[[7],[3,'payResult']],[3,'adData']],[3,'adDetailList']])
Z(z[21])
Z([3,'adClick'])
Z([3,'ad-item'])
Z([[7],[3,'adItem']])
Z([3,'ad-img'])
Z(z[10])
Z([[6],[[7],[3,'adItem']],[3,'adPicUrl']])
Z([[2,'&&'],[[6],[[6],[[6],[[7],[3,'payResult']],[3,'adData']],[3,'adDetailList']],[3,'length']],[[2,'>'],[[6],[[6],[[6],[[7],[3,'payResult']],[3,'adData']],[3,'adDetailList']],[3,'length']],[1,1]]])
Z([[7],[3,'showCTRModal']])
Z([[7],[3,'CTRModalBtnText']])
Z([3,'clickModalRightsBtn'])
Z([3,'hideCTRModal'])
Z([[7],[3,'payResult']])
Z([[7],[3,'showJoinGroupSuccessModal']])
Z([3,'hideGroupSuccess'])
Z(z[11])
Z(z[19])
Z([[7],[3,'joinGroupTime']])
Z([[7],[3,'showGroupExplainModal']])
Z([3,'hideGroupExplainModal'])
Z(z[11])
Z(z[19])
Z(z[84])
Z([[7],[3,'commentSuccessModal']])
Z([3,'hideCommentModal'])
Z([[7],[3,'netWorkError']])
Z([3,'retryNetwork'])
Z([[7],[3,'showGuideModal']])
Z([3,'goNearRecommendPage'])
Z([3,'hideGuideModal'])
Z([[7],[3,'showLoginGuide']])
Z([3,'hideLoginGuide'])
Z([3,'guideLogin'])
Z([3,'result'])
})(__WXML_GLOBAL__.ops_cached.$gwx84_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx84_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx84_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx84_XC_18=true;
var x=['./acquire/caster/page-pay-result/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx84_XC_18_1()
var lOD=_n('view')
_rz(z,lOD,'class',0,e,s,gg)
var aPD=_v()
_(lOD,aPD)
if(_oz(z,1,e,s,gg)){aPD.wxVkey=1
}
var hYD=_n('view')
_rz(z,hYD,'class',2,e,s,gg)
var oZD=_v()
_(hYD,oZD)
if(_oz(z,3,e,s,gg)){oZD.wxVkey=1
var a4D=_n('view')
_rz(z,a4D,'class',4,e,s,gg)
var t5D=_v()
_(a4D,t5D)
if(_oz(z,5,e,s,gg)){t5D.wxVkey=1
var cBE=_mz(z,'view',['bindtap',6,'class',1],[],e,s,gg)
var hCE=_mz(z,'image',['class',8,'lazyLoad',1,'mode',2,'src',3],[],e,s,gg)
_(cBE,hCE)
var oDE=_mz(z,'image',['class',12,'lazyLoad',1,'mode',2,'src',3],[],e,s,gg)
_(cBE,oDE)
_(t5D,cBE)
}
var e6D=_v()
_(a4D,e6D)
if(_oz(z,16,e,s,gg)){e6D.wxVkey=1
var cEE=_mz(z,'com-group-module',['bindcallback',17,'groupIcon',1,'groupName',2],[],e,s,gg)
_(e6D,cEE)
}
var b7D=_v()
_(a4D,b7D)
if(_oz(z,20,e,s,gg)){b7D.wxVkey=1
var oFE=_v()
_(b7D,oFE)
var lGE=function(tIE,aHE,eJE,gg){
var oLE=_mz(z,'view',['bindtap',25,'class',1,'data-coupon-item',2,'data-rights-id',3],[],tIE,aHE,gg)
var xME=_v()
_(oLE,xME)
if(_oz(z,29,tIE,aHE,gg)){xME.wxVkey=1
}
var oNE=_v()
_(oLE,oNE)
if(_oz(z,30,tIE,aHE,gg)){oNE.wxVkey=1
}
xME.wxXCkey=1
oNE.wxXCkey=1
_(eJE,oLE)
return eJE
}
oFE.wxXCkey=2
_2z(z,23,lGE,e,s,gg,oFE,'couponItem','_index','_index')
}
var o8D=_v()
_(a4D,o8D)
if(_oz(z,31,e,s,gg)){o8D.wxVkey=1
var fOE=_v()
_(o8D,fOE)
var cPE=function(oRE,hQE,cSE,gg){
var lUE=_mz(z,'view',['bindtap',36,'class',1,'data-coupon-item',2,'data-rights-id',3],[],oRE,hQE,gg)
var aVE=_v()
_(lUE,aVE)
if(_oz(z,40,oRE,hQE,gg)){aVE.wxVkey=1
}
var tWE=_v()
_(lUE,tWE)
if(_oz(z,41,oRE,hQE,gg)){tWE.wxVkey=1
}
aVE.wxXCkey=1
tWE.wxXCkey=1
_(cSE,lUE)
return cSE
}
fOE.wxXCkey=2
_2z(z,34,cPE,e,s,gg,fOE,'couponItem','_index','_index')
}
var x9D=_v()
_(a4D,x9D)
if(_oz(z,42,e,s,gg)){x9D.wxVkey=1
var eXE=_n('com-coupon-empty')
_(x9D,eXE)
}
var o0D=_v()
_(a4D,o0D)
if(_oz(z,43,e,s,gg)){o0D.wxVkey=1
}
var fAE=_v()
_(a4D,fAE)
if(_oz(z,44,e,s,gg)){fAE.wxVkey=1
var bYE=_n('view')
_rz(z,bYE,'class',45,e,s,gg)
var oZE=_v()
_(bYE,oZE)
if(_oz(z,46,e,s,gg)){oZE.wxVkey=1
}
var x1E=_v()
_(bYE,x1E)
if(_oz(z,47,e,s,gg)){x1E.wxVkey=1
}
var o2E=_v()
_(bYE,o2E)
if(_oz(z,48,e,s,gg)){o2E.wxVkey=1
}
oZE.wxXCkey=1
x1E.wxXCkey=1
o2E.wxXCkey=1
_(fAE,bYE)
}
t5D.wxXCkey=1
t5D.wxXCkey=3
e6D.wxXCkey=1
e6D.wxXCkey=3
b7D.wxXCkey=1
o8D.wxXCkey=1
x9D.wxXCkey=1
x9D.wxXCkey=3
o0D.wxXCkey=1
fAE.wxXCkey=1
_(oZD,a4D)
}
var c1D=_v()
_(hYD,c1D)
if(_oz(z,49,e,s,gg)){c1D.wxVkey=1
}
var o2D=_v()
_(hYD,o2D)
if(_oz(z,50,e,s,gg)){o2D.wxVkey=1
}
var l3D=_v()
_(hYD,l3D)
if(_oz(z,51,e,s,gg)){l3D.wxVkey=1
var f3E=_v()
_(l3D,f3E)
if(_oz(z,52,e,s,gg)){f3E.wxVkey=1
}
f3E.wxXCkey=1
}
oZD.wxXCkey=1
oZD.wxXCkey=3
c1D.wxXCkey=1
o2D.wxXCkey=1
l3D.wxXCkey=1
_(lOD,hYD)
var tQD=_v()
_(lOD,tQD)
if(_oz(z,53,e,s,gg)){tQD.wxVkey=1
var c4E=_mz(z,'view',['class',54,'id',1],[],e,s,gg)
var h5E=_v()
_(c4E,h5E)
if(_oz(z,56,e,s,gg)){h5E.wxVkey=1
}
var o6E=_v()
_(c4E,o6E)
if(_oz(z,57,e,s,gg)){o6E.wxVkey=1
var c7E=_n('view')
_rz(z,c7E,'class',58,e,s,gg)
var l9E=_mz(z,'swiper',['autoplay',59,'bindchange',1,'circular',2,'indicatorDots',3,'interval',4],[],e,s,gg)
var a0E=_v()
_(l9E,a0E)
var tAF=function(bCF,eBF,oDF,gg){
var oFF=_mz(z,'swiper-item',['bindtap',68,'class',1,'data-ad-data',2],[],bCF,eBF,gg)
var fGF=_mz(z,'image',['class',71,'mode',1,'src',2],[],bCF,eBF,gg)
_(oFF,fGF)
_(oDF,oFF)
return oDF
}
a0E.wxXCkey=4
_2z(z,66,tAF,e,s,gg,a0E,'adItem','_index','_index')
_(c7E,l9E)
var o8E=_v()
_(c7E,o8E)
if(_oz(z,74,e,s,gg)){o8E.wxVkey=1
}
o8E.wxXCkey=1
_(o6E,c7E)
}
h5E.wxXCkey=1
o6E.wxXCkey=1
o6E.wxXCkey=3
_(tQD,c4E)
}
var eRD=_v()
_(lOD,eRD)
if(_oz(z,75,e,s,gg)){eRD.wxVkey=1
var cHF=_mz(z,'com-ctr-modal',['CTRModalBtnText',76,'bindcallback',1,'bindhide',2,'payResult',3],[],e,s,gg)
_(eRD,cHF)
}
var bSD=_v()
_(lOD,bSD)
if(_oz(z,80,e,s,gg)){bSD.wxVkey=1
var hIF=_mz(z,'com-fans-toast',['bindhideModal',81,'groupIcon',1,'groupName',2,'nowTime',3],[],e,s,gg)
_(bSD,hIF)
}
var oTD=_v()
_(lOD,oTD)
if(_oz(z,85,e,s,gg)){oTD.wxVkey=1
var oJF=_mz(z,'com-group-explain-modal',['bindhideModal',86,'groupIcon',1,'groupName',2,'nowTime',3],[],e,s,gg)
_(oTD,oJF)
}
var xUD=_v()
_(lOD,xUD)
if(_oz(z,90,e,s,gg)){xUD.wxVkey=1
var cKF=_n('com-comment-modal')
_rz(z,cKF,'bindhideCommentModal',91,e,s,gg)
_(xUD,cKF)
}
var oVD=_v()
_(lOD,oVD)
if(_oz(z,92,e,s,gg)){oVD.wxVkey=1
var oLF=_n('com-network-error')
_rz(z,oLF,'bindrefresh',93,e,s,gg)
_(oVD,oLF)
}
var fWD=_v()
_(lOD,fWD)
if(_oz(z,94,e,s,gg)){fWD.wxVkey=1
var lMF=_mz(z,'com-guide-modal',['bindcallback',95,'bindhideModal',1],[],e,s,gg)
_(fWD,lMF)
}
var cXD=_v()
_(lOD,cXD)
if(_oz(z,97,e,s,gg)){cXD.wxVkey=1
var aNF=_mz(z,'com-login-guide',['bindclose',98,'bindlogin',1,'type',2],[],e,s,gg)
_(cXD,aNF)
}
var tOF=_n('com-env-change')
_(lOD,tOF)
aPD.wxXCkey=1
tQD.wxXCkey=1
tQD.wxXCkey=3
eRD.wxXCkey=1
eRD.wxXCkey=3
bSD.wxXCkey=1
bSD.wxXCkey=3
oTD.wxXCkey=1
oTD.wxXCkey=3
xUD.wxXCkey=1
xUD.wxXCkey=3
oVD.wxXCkey=1
oVD.wxXCkey=3
fWD.wxXCkey=1
fWD.wxXCkey=3
cXD.wxXCkey=1
cXD.wxXCkey=3
_(r,lOD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx84_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx84_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['acquire/caster/page-pay-result/index.wxml'] = [$gwx84_XC_18, './acquire/caster/page-pay-result/index.wxml'];else __wxAppCode__['acquire/caster/page-pay-result/index.wxml'] = $gwx84_XC_18( './acquire/caster/page-pay-result/index.wxml' );
	;__wxRoute = "acquire/caster/page-pay-result/index";__wxRouteBegin = true;__wxAppCurrentFile__="acquire/caster/page-pay-result/index.js";define("acquire/caster/page-pay-result/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../@babel/runtime/helpers/defineProperty"),a=require("../../../@babel/runtime/helpers/objectSpread2"),o=require("../../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("acquire",{privacyMode:!1}),i=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,r=require("../js-api-pay-result/index"),s=(require("../js-config-appid/index"),require("../js-util/index")),u=s.showLoading,c=s.log,p=s.toast,d=s.navigateTo,l=s.openPage,h=s.isMMP,g=require("../js-lx-config/index").pagePayResult,m=require("../js-lx/index").LX,f=require("../js-monitor/index"),v=require("../js-config-monitor/index"),y=require("../js-config-pagePath/index"),C=getApp();i({data:{isShowRightButton:!1,showJoinGroupSuccessModal:!1,showGroupExplainModal:!1,poiId:"",payOrderId:"",mtUserId:"",unionId:"",subOpenId:"",payResult:{},joinGroupTime:"",longitude:"",latitude:"",actualLongitude:"",actualLatitude:"",cityId:"",osType:0,_params:{},currentAd:0,commentSuccessModal:!1,netWorkError:!1,_from:0,collectType:0,rightsMainButtonText:"",showGuideModal:!1,showCTRModal:!1,rightsTitle:"",showRightsBottomGroupTip:!1,showRightsBottomCouponTip:!1,showRightsBottomCollectTip:!1,showCouponEmpty:!1,showGroupType:0,CTRModalBtnText:"",showLoginGuide:!1,loginGuidePage:!1,_lxCommonArgs:{},_commentCbAddBatch:!1,_DPCommentCb:!1,_firstLoad:!0},onLoad:function(t){c.info("onLoad",t),this.data._params=t,this.data._from=+t.from||0,this.initPageStyle(),this.initPageParams(),this.judgeLogin()},judgeLogin:function(){var t=this;return e(o().mark((function a(){var e,i,r,s;return o().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return c.info("judgeLogin"),a.prev=1,a.next=4,C.getAuthInfo();case 4:return e=a.sent,c.info("getAuthInfo success",e),a.next=8,t.getCityInfo();case 8:return a.next=10,t.getLocationInfo();case 10:if(i=n.getSystemInfoSync(),t.data.osType="IOS"===i.platform.toUpperCase()?1:0,r=e.token,s=e.userId,r&&s){a.next=17;break}return a.next=16,t.getPaymentResult(!0,!0);case 16:return a.abrupt("return");case 17:t.refreshPage(!0,!1,!0,!0),a.next=24;break;case 20:a.prev=20,a.t0=a.catch(1),f.reportCustomError("judgeLogin fail",a.t0),c.error("judgeLogin fail",a.t0);case 24:case"end":return a.stop()}}),a,null,[[1,20]])})))()},onShow:function(){var t=this;return e(o().mark((function a(){return o().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:c.info("onShow",t.data._firstLoad),t.data._firstLoad||(t.judgeLogin(),m.pv(g.PV,{merchant_id:t.data.payResult.merchantNo,from:t.data._from,trade_no:t.data._params.payOrderId})),f.reportMetric(v.paymentResultPV);case 3:case"end":return a.stop()}}),a)})))()},onHide:function(){m.pd(this.data._lxCommonArgs)},onUnload:function(){m.pd(this.data._lxCommonArgs),m.clearTag(this)},initPageParams:function(){var t;c.info("initPageParams");var a=null===(t=this.data)||void 0===t?void 0:t._params,o=a.poiId,e=a.payOrderId;this.data.poiId=o||"",this.data.payOrderId=e||""},initPageStyle:function(){c.info("initPageStyle"),n.setBackgroundTextStyle({textStyle:"dark"}),n.setNavigationBarColor({frontColor:"#000000",backgroundColor:"#FFE314"}),n.setBackgroundColor({backgroundColor:"#FFFFFF",backgroundColorTop:"#FFE314",backgroundColorBottom:"#FFFFFF"})},initRightsStatus:function(){c.info("initRightsStatus");var t=this.initPageInfo(),a=t.rightsTitle,o=t.showGroupType,e=t.rightsMainButtonText,n=t.showRightsBottomGroupTip,i=t.showRightsBottomCouponTip,r=t.showRightsBottomCollectTip,s=t.isShowRightButton;this.setData({isShowRightButton:s,rightsTitle:a,showGroupType:o,rightsMainButtonText:e,showRightsBottomGroupTip:n,showRightsBottomCouponTip:i,showRightsBottomCollectTip:r})},initCouponData:function(){var t;c.info("initCouponData");var a=(null===(t=this.data.payResult)||void 0===t?void 0:t.rightsData).couponDataList,o=this.data.payResult.wmFansGroupData;if(null!=a&&a.length){var e=this.filterCouponData(a);this.formatCouponData(e),this.setData({showCouponEmpty:!1})}else this.setData({"payResult.rightsData.couponDataList":null,"payResult.rightsData.topCouponList":null,"payResult.rightsData.bottomCouponList":null,showCouponEmpty:!o})},filterCouponData:function(t){var a=null==t?void 0:t.filter((function(t){return 1===t.couponSendStatus}));return null!=a&&a.length?a:t},formatCouponData:function(t){c.info("formatCouponData");var a=t.length;4!==a&&5!==a||t.forEach((function(t){t.showSmallFont=t.amountOrDiscount.length>2})),a>=6?this.setData({"payResult.rightsData.couponDataList":t,"payResult.rightsData.topCouponList":t.slice(0,3),"payResult.rightsData.bottomCouponList":t.slice(3,6)}):a>=5?this.setData({"payResult.rightsData.couponDataList":t,"payResult.rightsData.topCouponList":t.slice(0,3),"payResult.rightsData.bottomCouponList":t.slice(3,5)}):a>=4?this.setData({"payResult.rightsData.couponDataList":t,"payResult.rightsData.topCouponList":t.slice(0,2),"payResult.rightsData.bottomCouponList":t.slice(2,4)}):this.setData({"payResult.rightsData.couponDataList":t,"payResult.rightsData.topCouponList":t,"payResult.rightsData.bottomCouponList":null})},initPageInfo:function(){var t;c.info("initPageInfo");var a=this.data.payResult,o=a.rightsData,e=(a.wmFansGroupData,(null==o||null===(t=o.couponDataList)||void 0===t?void 0:t.length)||0),n=o.couponAmountSum,i=o.rightsActionType,r="感谢消费",s="我知道了",u=0,p=!1,d=!1,l=!1,h=e<3?"美团":"".concat(n||"66","元");switch(this.data.isShowRightButton=[1,2,3,4,5,6,7,8].some((function(t){return t===i})),i){case 1:r="老板邀你进群领美团好券",s="立即进群",u=2,d=!0;break;case 2:r="老板邀你进群领".concat(h,"好券"),s="进群并领券",u=1,d=!0,p=!0;break;case 3:r="收藏本店 老板送你美团好券",s="收藏本店 不错过优惠",l=!0;break;case 4:r="收藏本店 老板送你".concat(h,"好券"),s="收藏本店并领券",p=!0,l=!0;break;case 5:r="进店逛逛 老板送你".concat(h,"好券"),s="领券并进店逛逛",p=!0;break;case 6:r="进店逛逛 老板送你".concat(h,"好券"),s="更多福利 进店逛逛";break;case 7:r="感谢消费 老板送你".concat(h,"好券"),s="开心收下",p=!0;break;case 8:r="感谢消费 老板送你".concat(h,"好券"),s="查看优惠券",p=!0}return{rightsTitle:r,rightsMainButtonText:s,showGroupType:u,showRightsBottomCouponTip:p,showRightsBottomGroupTip:d,showRightsBottomCollectTip:l,isShowRightButton:this.data.isShowRightButton}},showPopUpModal:function(){var t,a,o,e,n;c.info("showPopUpModal");var i=null===(t=this.data.payResult)||void 0===t||null===(a=t.popUpData)||void 0===a?void 0:a.popUpType;if(i&&0!==i&&(![1,2].includes(i)||null!==(o=this.data.payResult)&&void 0!==o&&null!==(e=o.rightsData)&&void 0!==e&&null!==(n=e.couponDataList)&&void 0!==n&&n.length))if(4!==i){var r=this.getModalBtnText();this.setData({showCTRModal:!0,CTRModalBtnText:r}),this.reportCTRModalButtonMV()}else this.setData({showGuideModal:!0})},getLoginInfo:function(){var t=this;return C.login().then((function(){c.info("getLoginInfo",C.globalData);var a=C.globalData,o=a.openId,e=a.userId,n=a.unionId;t.data.subOpenId=o||"",t.data.mtUserId=e||"",t.data.unionId=n||""}))},getCityInfo:function(){var t=this;return C.getCityInfo().then((function(a){c.info("getCityInfo success",a);var o=a.id,e=a.lng,n=a.lat;t.data.cityId=o||"",t.data.longitude=e||"",t.data.latitude=n||""}))},getLocationInfo:function(){var t=this;return C.getLocation().then((function(a){c.info("getLocationInfo success",a);var o=a.longitude,e=a.latitude;t.data.actualLongitude=o||"",t.data.actualLatitude=e||""}))},getPaymentResult:function(){var t=this,a=!(arguments.length>0&&void 0!==arguments[0])||arguments[0],o=arguments.length>1&&void 0!==arguments[1]&&arguments[1];return a&&u(),new Promise((function(e,i){var s=t.data,u=s.poiId,p=s.payOrderId,d=s.mtUserId,l=s.unionId,v=s.subOpenId,y=s.longitude,C=s.latitude,D=s.actualLongitude,M=s.actualLatitude,R=s.cityId,b=s.osType,T=s._from,_={src:h()?2:1,poiId:u,payOrderId:p,mtUserId:d,unionId:l,subOpenId:v,longitude:y,latitude:C,actualLongitude:D,actualLatitude:M,cityId:R,osType:b,from:T,v:"v2"};c.info("getPaymentResult",a,o,_),r.getPaymentResult(_).then((function(a){var i,r;c.info("getPaymentResult success",a),n.hideLoading(),t.setData({netWorkError:!1}),t.data._lxCommonArgs={merchant_id:a.merchantNo,from:t.data._from,trade_no:null===(i=t.data._params)||void 0===i?void 0:i.payOrderId},t.data._firstLoad&&(m.pv(g.PV,t.data._lxCommonArgs),t.data._firstLoad=!1),o?t.initLoginGuideInfo(a):(a.showAd&&null!==(r=a.adData)&&void 0!==r&&r.adDetailList?t.setData({"payResult.adData.adDetailList":[]},(function(){t.setData({payResult:a},(function(){e(a)}))})):t.setData({payResult:a},(function(){e(a)})),t.reportMV(),t.commentCb())})).catch((function(a){var e,r,s;(f.reportCustomError("getPaymentResult fail",a),c.error("getPaymentResult fail",a),n.hideLoading(),t.data._firstLoad)&&(m.pv(g.PV,{merchant_id:(null===(e=t.data)||void 0===e||null===(r=e.payResult)||void 0===r?void 0:r.merchantNo)||-999,from:t.data._from,trade_no:null===(s=t.data._params)||void 0===s?void 0:s.payOrderId}),t.data._firstLoad=!1);o?t.refreshPage(!0,!0,!0,!0):(t.setData({netWorkError:!0}),i(a))}))}))},commentCb:function(){var t,a,o,e=this;if(this.data._DPCommentCb)return this.data._DPCommentCb=!1,void(1===(null===(t=this.data.payResult)||void 0===t?void 0:t.showShopFavorite)&&(null===(a=this.data.payResult)||void 0===a||null===(o=a.commentData)||void 0===o?void 0:o.star)>=30&&(this.data._commentCbAddBatch=!0,this.setData({"payResult.popUpData.popUpType":10}),this.showPopUpModal()));try{var i,s=null===(i=this.data.payResult)||void 0===i?void 0:i.commentData,u=s.targetType,c=s.payOrderId;if(1!==n.getStorageSync("evaluating-".concat(c)))return;var d=this.data.payResult.merchantNo,l=this.data,g=l.mtUserId,m=l.unionId,f=l._from,v=l.poiId;r.resultCallback({src:h()?2:1,payOrderId:c,mtUserId:g,unionId:m,targetType:u,poiId:v,merchantNo:d,from:f}).then((function(t){n.removeStorageSync("evaluating-".concat(c));var a,o=t.commentStatus,i=t.commentStar;0!==o&&(1===o&&(e.setData({"payResult.showComment":!0,"payResult.commentData.status":1,"payResult.commentData.star":i}),i>=30&&1===(null===(a=e.data.payResult)||void 0===a?void 0:a.showShopFavorite)&&(e.data._commentCbAddBatch=!0,e.setData({"payResult.popUpData.popUpType":10}),e.showPopUpModal())))})).catch((function(){p("未获取到评价结果，请重新评价"),n.removeStorageSync("evaluating-".concat(c))}))}catch(t){}},reportMV:function(){var t,o,e,n,i,r=this,s=this.data.payResult;c.info("reportMV",s),null!=s&&s.showRights&&null!=s&&null!==(t=s.rightsData)&&void 0!==t&&null!==(o=t.couponDataList)&&void 0!==o&&o.length&&this.reportCouponMV(),null!=s&&s.showRights&&null!=s&&s.wmFansGroupData&&this.reportGroupMV(),null!=s&&s.showRights&&[1,2,3,4,5,6].includes(null==s||null===(e=s.rightsData)||void 0===e?void 0:e.rightsActionType)&&this.reportMainButtonMV(),null!=s&&s.showComment&&(m.mv(g.commentModule.MV,this.data._lxCommonArgs),c.info("上报MV 评价模块曝光",this.data._lxCommonArgs)),null!=s&&s.showShopFavorite&&(m.mv(g.collectModule.MV,this.data._lxCommonArgs),c.info("上报MV 收藏模块曝光",this.data._lxCommonArgs)),null!=s&&s.showAd&&null!=s&&null!==(n=s.adData)&&void 0!==n&&n.adDetailList&&s.adData.adDetailList.forEach((function(t){var o=t.adxTrackingDataVo,e=r.getJwReportData(o),n=Object.assign({},r.data._lxCommonArgs,a({},e));c.info("上报MV 广告模块曝光",n),m.mv(g.adModule.MV,n)})),4===(null==s||null===(i=s.popUpData)||void 0===i?void 0:i.popUpType)&&(m.mv(g.couponEntranceModal.MV,this.data._lxCommonArgs),c.info("上报MV 附件优惠推荐弹框入口曝光",this.data._lxCommonArgs)),1===(null==s?void 0:s.showNearRec)&&(m.mv(g.couponEntrancePage.MV,this.data._lxCommonArgs),c.info("上报MV 页面附件优惠推荐入口曝光",this.data._lxCommonArgs))},reportGroupMV:function(){m.mv(g.fansGroupModule.MV,this.data._lxCommonArgs),c.info("上报MV 粉丝群模块曝光",this.data._lxCommonArgs)},getJwReportData:function(t){return{ad_id:(null==t?void 0:t.trackingId)||-999,biz_id:(null==t?void 0:t.bizId)||-999,campaign_id:(null==t?void 0:t.campaignId)||-999,campaign_platform:(null==t?void 0:t.campaignPlatform)||-999,fin_biz:"pay",pos_id:(null==t?void 0:t.posId)||-999,utm_source:(null==t?void 0:t.utmSource)||-999}},reportCouponMV:function(){var t=this;this.data.payResult.rightsData.couponDataList.forEach((function(o){var e=o.couponId,n=o.couponType,i=o.playId,r=o.amountOrDiscount,s=o.adxTrackingDataVo,u=t.getJwReportData(s),p=Object.assign({},t.data._lxCommonArgs,a({coupon_id:e||"",coupon_type:n,play_id:i?"".concat(i,"_").concat(n,"_").concat(r):""},u));c.info("上报MV 券模块曝光",p),m.mv(g.couponModule.MV,p)}))},reportMainButtonMV:function(){var t=this.getReportMainButtonInfo();m.mv(g.rightsMainBtnModule.MV,t),c.info("上报MV 权益模块主按钮曝光",t)},setReportTag:function(a){m.setTagWithCtx(this,"offline_payment",t({},g.PV,a))},reportMainButtonMC:function(){var t=this.getReportMainButtonInfo();m.mc(g.rightsMainBtnModule.MC,t),c.info("上报MC 权益模块主按钮点击",t)},reportCTRModalButtonMV:function(){var t=this.getReportCTRModalInfo();m.mv(g.CTRModal.MV,t),c.info("上报MV CTR弹框按钮曝光",t)},reportCTRModalButtonMC:function(){var t=this.getReportCTRModalInfo();m.mc(g.CTRModal.MC,t),c.info("上报MC 点击弹框权益区主按钮",t)},clickRightsMainButton:function(){var t=this;return e(o().mark((function a(){var e,i,r,s,d;return o().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:i=null===(e=t.data.payResult)||void 0===e?void 0:e.rightsData,r=i.rightsActionType,c.info("clickRightsMainButton",r),[5,6].includes(r)&&(s=t.getReportMainButtonInfo(),t.setReportTag(Object.assign({},s,{bid:g.rightsMainBtnModule.MC})),c.info("上报MC-设置tag 权益模块主按钮点击",s)),t.reportMainButtonMC(),d=!1,a.t0=r,a.next=1===a.t0?8:2===a.t0?12:3===a.t0?47:4===a.t0?51:5===a.t0?85:6===a.t0?89:7===a.t0?91:8===a.t0?95:97;break;case 8:return u(),a.next=11,t.joinGroup().then((function(){n.hideLoading(),p("你已成功进群"),t.setData({"payResult.rightsData.rightsActionType":6})})).catch((function(){n.hideLoading(),p("进群失败，请稍后再试"),d=!0}));case 11:return a.abrupt("break",97);case 12:return a.prev=12,u(),a.next=16,t.joinGroup();case 16:return a.next=18,t.receiveMchCoupon();case 18:n.hideLoading(),c.info("成功进群并获得优惠券"),p("成功进群并获得优惠券"),t.showGroupSuccess(),t.setData({"payResult.rightsData.rightsActionType":6}),a.next=46;break;case 25:if(a.prev=25,a.t1=a.catch(12),"joinGroupFail"!==a.t1){a.next=45;break}return a.prev=28,a.next=31,t.receiveMchCoupon();case 31:n.hideLoading(),c.info("领券成功 进群失败"),p("领券成功 进群失败"),t.hideGroupModule(),t.setData({"payResult.rightsData.rightsActionType":8}),a.next=43;break;case 38:a.prev=38,a.t2=a.catch(28),n.hideLoading(),p("系统异常，请稍后再试"),t.refreshPage();case 43:a.next=46;break;case 45:"receiveCouponFail"===a.t1&&(n.hideLoading(),c.info("进群成功 领券失败"),p("进群成功 领券失败"),t.hideCouponModule(),t.setData({showGroupType:2}),t.setData({"payResult.rightsData.rightsActionType":6}));case 46:return a.abrupt("break",97);case 47:return u(),a.next=50,t.addFavorite().then((function(){n.hideLoading(),p("收藏成功"),t.setData({"payResult.shopFavoriteDataList[0].status":1}),t.setData({"payResult.rightsData.rightsActionType":6})})).catch((function(){n.hideLoading(),p("收藏失败，请稍后再试"),d=!0}));case 50:return a.abrupt("break",97);case 51:return a.prev=51,u(),a.next=55,t.addFavorite();case 55:return a.next=57,t.receiveMchCoupon();case 57:t.setData({"payResult.shopFavoriteDataList[0].status":1}),n.hideLoading(),c.info("成功收藏并获得优惠券"),p("成功收藏并获得优惠券"),t.setData({"payResult.rightsData.rightsActionType":6}),a.next=84;break;case 64:if(a.prev=64,a.t3=a.catch(51),"collectFail"!==a.t3){a.next=83;break}return a.prev=67,a.next=70,t.receiveMchCoupon();case 70:n.hideLoading(),c.info("领券成功 收藏失败"),p("领券成功 收藏失败"),t.setData({"payResult.rightsData.rightsActionType":8}),a.next=81;break;case 76:a.prev=76,a.t4=a.catch(67),n.hideLoading(),p("系统异常，请稍后再试"),t.refreshPage();case 81:a.next=84;break;case 83:"receiveCouponFail"===a.t3&&(n.hideLoading(),c.info("收藏成功 领券失败"),p("收藏成功 领券失败"),t.hideCouponModule(),t.setData({showCouponEmpty:!0}),t.setData({"payResult.shopFavoriteDataList[0].status":1}),t.setData({"payResult.rightsData.rightsActionType":6}));case 84:return a.abrupt("break",97);case 85:return u(),a.next=88,t.receiveMchCoupon().then((function(){n.hideLoading(),p("领券成功 即将进店逛逛"),setTimeout((function(){t.jumpToPOI()}),3e3),t.setData({"payResult.rightsData.rightsActionType":6})})).catch((function(){n.hideLoading(),p("领券失败 即将进店逛逛"),t.hideCouponModule(),t.setData({showCouponEmpty:!0}),setTimeout((function(){t.jumpToPOI()}),3e3),t.setData({"payResult.rightsData.rightsActionType":6})}));case 88:return a.abrupt("break",97);case 89:return t.jumpToPOI(),a.abrupt("break",97);case 91:return u(),a.next=94,t.receiveMchCoupon().then((function(){n.hideLoading(),p("成功领取优惠券"),t.setData({"payResult.rightsData.rightsActionType":8})})).catch((function(){n.hideLoading(),p("领券失败 请稍后再试"),d=!0}));case 94:return a.abrupt("break",97);case 95:return t.jumpCouponPage(),a.abrupt("break",97);case 97:t.changeRightsStatus("page",d);case 98:case"end":return a.stop()}}),a,null,[[12,25],[28,38],[51,64],[67,76]])})))()},clickModalRightsBtn:function(){var t=this;return e(o().mark((function a(){var e,i,r,s,d,l,h;return o().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:t.hideCTRModal(!1),d=null===(e=t.data.payResult)||void 0===e||null===(i=e.popUpData)||void 0===i?void 0:i.popUpType,c.info("clickModalRightsBtn",d),3===d&&(l=t.getReportCTRModalInfo(),t.setReportTag(Object.assign({},l,{bid:g.CTRModal.MC})),c.info("上报MC-设置tag 权益模块主按钮点击",l)),t.reportCTRModalButtonMC(),h=!1,a.t0=d,a.next=1===a.t0?9:2===a.t0?44:3===a.t0?79:5===a.t0?82:6===a.t0?86:7===a.t0?90:8===a.t0?94:9===a.t0?98:10===a.t0?100:99===a.t0?104:107;break;case 9:return a.prev=9,u(),a.next=13,t.joinGroup();case 13:return a.next=15,t.receiveMchCoupon();case 15:n.hideLoading(),c.info("成功进群并获得优惠券"),p("成功进群并获得优惠券"),t.setData({"payResult.rightsData.rightsActionType":6}),a.next=43;break;case 21:if(a.prev=21,a.t1=a.catch(9),"joinGroupFail"!==a.t1){a.next=42;break}return a.prev=24,a.next=27,t.receiveMchCoupon();case 27:n.hideLoading(),c.info("领券成功 进群失败"),p("领券成功 进群失败"),t.hideGroupModule(),t.setData({"payResult.popUpData.popUpType":6}),t.setData({"payResult.rightsData.rightsActionType":8}),a.next=40;break;case 35:a.prev=35,a.t2=a.catch(24),n.hideLoading(),p("系统异常，请稍后再试"),t.refreshPage();case 40:a.next=43;break;case 42:"receiveCouponFail"===a.t1&&(n.hideLoading(),c.info("进群成功 领券失败"),p("进群成功 领券失败"),t.hideCouponModule(),t.setData({"payResult.popUpData.popUpType":7}),t.setData({showGroupType:2}),t.setData({"payResult.rightsData.rightsActionType":6}));case 43:return a.abrupt("break",107);case 44:return a.prev=44,u(),a.next=48,t.addFavorite();case 48:return a.next=50,t.receiveMchCoupon();case 50:t.setData({"payResult.shopFavoriteDataList[0].status":1}),n.hideLoading(),c.info("成功收藏并获得优惠券"),p("成功收藏并获得优惠券"),t.setData({"payResult.rightsData.rightsActionType":6}),a.next=78;break;case 57:if(a.prev=57,a.t3=a.catch(44),"collectFail"!==a.t3){a.next=77;break}return a.prev=60,a.next=63,t.receiveMchCoupon();case 63:n.hideLoading(),c.info("领券成功 收藏失败"),p("领券成功 收藏失败"),t.setData({"payResult.popUpData.popUpType":6}),t.setData({"payResult.rightsData.rightsActionType":8}),a.next=75;break;case 70:a.prev=70,a.t4=a.catch(60),n.hideLoading(),p("系统异常，请稍后再试"),t.refreshPage();case 75:a.next=78;break;case 77:"receiveCouponFail"===a.t3&&(n.hideLoading(),c.info("收藏成功 领券失败"),p("收藏成功 领券失败"),t.hideCouponModule(),t.setData({showCouponEmpty:!0}),t.setData({"payResult.shopFavoriteDataList[0].status":1}),t.setData({"payResult.popUpData.popUpType":8}),t.setData({"payResult.rightsData.rightsActionType":6}));case 78:return a.abrupt("break",107);case 79:return"DP"===(null===(r=t.data.payResult)||void 0===r||null===(s=r.commentData)||void 0===s?void 0:s.targetType)&&(t.data._DPCommentCb=!0),t.toComment(),a.abrupt("break",107);case 82:return u(),a.next=85,t.receiveMchCoupon().then((function(){n.hideLoading(),p("领券成功 即将进店逛逛"),t.setData({"payResult.rightsData.rightsActionType":6}),setTimeout((function(){t.jumpToPOI()}),3e3)})).catch((function(){n.hideLoading(),p("领券失败 即将进店逛逛"),t.setData({"payResult.rightsData.rightsActionType":6}),t.hideCouponModule(),t.setData({showCouponEmpty:!0}),setTimeout((function(){t.jumpToPOI()}),3e3)}));case 85:return a.abrupt("break",107);case 86:return u(),a.next=89,t.receiveMchCoupon().then((function(){n.hideLoading(),p("成功领取优惠券"),t.setData({"payResult.rightsData.rightsActionType":8})})).catch((function(){p("领券失败 请稍后再试"),n.hideLoading(),h=!0}));case 89:return a.abrupt("break",107);case 90:return u(),a.next=93,t.joinGroup().then((function(){n.hideLoading(),p("进群成功"),t.setData({showGroupType:2}),t.setData({"payResult.rightsData.rightsActionType":6})})).catch((function(){n.hideLoading(),p("系统异常，请稍后再试"),h=!0}));case 93:return a.abrupt("break",107);case 94:return u(),a.next=97,t.addFavorite().then((function(){n.hideLoading(),p("收藏成功"),t.setData({"payResult.shopFavoriteDataList[0].status":1})})).catch((function(){n.hideLoading(),p("系统异常，请稍后再试"),h=!0}));case 97:return a.abrupt("break",107);case 98:return t.jumpToPOI(),a.abrupt("break",107);case 100:return u(),a.next=103,t.addFavorite().then((function(){n.hideLoading(),p("收藏成功"),t.setData({"payResult.shopFavoriteDataList[0].status":1})})).catch((function(){n.hideLoading(),p("系统异常，请稍后再试"),h=!0}));case 103:return a.abrupt("break",107);case 104:return a.next=106,t.addFavorite(3);case 106:return a.abrupt("break",107);case 107:t.changeRightsStatus("modal",h);case 108:case"end":return a.stop()}}),a,null,[[9,21],[24,35],[44,57],[60,70]])})))()},hideGroupModule:function(){this.setData({"payResult.wmFansGroupData":null,showGroupType:0,showRightsBottomGroupTip:!1})},hideCouponModule:function(){this.setData({"payResult.rightsData.couponDataList":null,"payResult.rightsData.topCouponList":null,"payResult.rightsData.bottomCouponList":null,showRightsBottomCouponTip:!1})},showSingleGroupModule:function(){c.info("展示单独粉丝群的群模块"),this.setData({showGroupType:2})},changeRightsStatus:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"modal",a=arguments.length>1&&void 0!==arguments[1]&&arguments[1];if(!a){var o="",e="";if("modal"===t){var n,i,r=null===(n=this.data.payResult)||void 0===n||null===(i=n.popUpData)||void 0===i?void 0:i.popUpType;switch(c.info("changeRightsStatus",t,a,r),r){case 1:o="成功进群并获得优惠券",e="更多福利 进店逛逛";break;case 2:o="成功收藏并获得优惠券",e="更多福利 进店逛逛";break;case 5:o="进店逛逛 老板送你美团好券",e="更多福利 进店逛逛";break;case 6:o="我的优惠券",e="查看优惠券";break;case 7:o="你已成功进群",e="更多福利 进店逛逛";break;case 8:case 9:o="消费有礼 老板送你美团好券",e="更多福利 进店逛逛"}}else{var s,u=null===(s=this.data.payResult)||void 0===s?void 0:s.rightsData,p=u.rightsActionType;switch(c.info("changeRightsStatus",t,a,p),p){case 1:o="你已成功进群",e="更多福利 进店逛逛";break;case 2:o="成功进群并获得优惠券",e="更多福利 进店逛逛";break;case 3:o="消费有礼 老板送你美团好券",e="更多福利 进店逛逛";break;case 4:o="成功收藏并获得优惠券",e="更多福利 进店逛逛";break;case 5:o="进店逛逛 老板送你美团好券",e="更多福利 进店逛逛";break;case 6:o="消费有礼 老板送你美团好券",e="更多福利 进店逛逛";break;case 7:case 8:o="我的优惠券",e="查看优惠券";break;default:return}}o&&e&&this.setData({rightsTitle:o,rightsMainButtonText:e}),this.reportMainButtonMV()}},changeWmCouponStatus:function(t){c.info("changeWmCouponStatus",t),null!=t&&t.length?this.formatCouponData(t):this.setData({"payResult.rightsData.couponDataList":null,"payResult.rightsData.topCouponList":null,"payResult.rightsData.bottomCouponList":null,showCouponEmpty:!0})},getReportMainButtonInfo:function(){var t,a,o,e=[],n=[],i=[];return null===(t=this.data.payResult)||void 0===t||null===(a=t.rightsData)||void 0===a||null===(o=a.couponDataList)||void 0===o||o.forEach((function(t){var a=t.couponId,o=t.couponType,r=t.playId,s=t.amountOrDiscount;e.push(a||-999),n.push(o||-999),i.push(r?"".concat(r,"_").concat(o,"_").concat(s):-999)})),Object.assign({},this.data._lxCommonArgs,{button_name:this.data.rightsMainButtonText,coupon_id:e,coupon_type:n,play_id:i})},getReportCTRModalInfo:function(){var t,a,o,e,n,i,r=[],s=[],u=[];null===(t=this.data.payResult)||void 0===t||null===(a=t.rightsData)||void 0===a||null===(o=a.couponDataList)||void 0===o||o.forEach((function(t){var a=t.couponId,o=t.couponType,e=t.playId,n=t.amountOrDiscount;r.push(a||-999),s.push(o||-999),u.push(e?"".concat(e,"_").concat(o,"_").concat(n):-999)}));var c=null===(e=this.data.payResult)||void 0===e||null===(n=e.popUpData)||void 0===n?void 0:n.popUpType,p=this.getModalBtnText();return Object.assign({},this.data._lxCommonArgs,{button_name:p,coupon_id:r,coupon_type:s,play_id:u,type:null!==(i=this.data)&&void 0!==i&&i._commentCbAddBatch?31:c})},getModalBtnText:function(){var t,a;return{1:"进群并领券",2:"收藏本店并领券",3:"立即评价",5:"领券并进店逛逛",6:"开心收下",7:"立即进群",8:"立即收藏",9:"进店逛逛",10:"立即收藏",99:"立即收藏"}[null===(t=this.data.payResult)||void 0===t||null===(a=t.popUpData)||void 0===a?void 0:a.popUpType]||""},hideCTRModal:function(){var t=!(arguments.length>0&&void 0!==arguments[0])||arguments[0];if(t){var a=this.getReportCTRModalInfo();m.mc(g.CTRModalCloseBtn.MC,a),c.info("上报MC 点击CTR弹框关闭按钮",a)}this.setData({showCTRModal:!1})},receiveMchCoupon:function(){var t,o,e=this,n=null===(t=this.data.payResult)||void 0===t||null===(o=t.rightsData)||void 0===o?void 0:o.couponToken,i=this.data,s=i.osType,u=i.mtUserId,p=i._from,d=i.payOrderId,l=i.poiId,v=this.data.payResult.merchantNo,y={src:h()?2:1,mtUserId:u,token:n,mtPoiId:l,tradeOrderId:d,osType:s,merchantNo:v,from:p};return c.info("receiveMchCoupon",y),new Promise((function(t,o){r.receiveMchCoupon(y).then((function(n){var i;c.info("receiveMchCoupon success",n),null!=n&&null!==(i=n.couponDataList)&&void 0!==i&&i.length?(n.couponDataList.forEach((function(t){var o=t.couponId,n=t.couponType,i=t.playId,r=t.amountOrDiscount,s=t.adxTrackingDataVo,u=e.getJwReportData(s),c=Object.assign({},e.data._lxCommonArgs,a({coupon_id:o||"",coupon_type:n,play_id:i?"".concat(i,"_").concat(n,"_").concat(r):""},u));e.setReportTag(Object.assign({},e.data._lxCommonArgs,a({bid:g.couponModule.MC,coupon_id:o||"",coupon_type:n,play_id:i?"".concat(i,"_").concat(n,"_").concat(r):""},u))),m.mc(g.couponModule.MC,c)})),e.changeWmCouponStatus(null==n?void 0:n.couponDataList),t("receiveCouponSuccess")):o("receiveCouponFail")})).catch((function(t){f.reportCustomError("receiveMchCoupon fail",t),c.error("receiveMchCoupon fail",t),o("receiveCouponFail")}))}))},joinGroup:function(){var t,a,o=this,e=null===(t=this.data.payResult)||void 0===t||null===(a=t.wmFansGroupData)||void 0===a?void 0:a.wmPoiId,n=this.data,i={wmPoiId:e,mtUserId:n.mtUserId,from:n._from,payOrderId:n.payOrderId,merchantNo:this.data.payResult.merchantNo};return c.info("joinGroup",i),new Promise((function(t,a){r.addFansGroup(i).then((function(a){c.info("joinGroup success"),o.setData({"payResult.wmFansGroupData.jointStatus":a.joinStatus}),t("joinGroupSuccess")})).catch((function(t){f.reportCustomError("joinGroup fail",t),c.error("joinGroup fail",t),a("joinGroupFail")}))}))},couponClick:function(t){console.log(t);var o=t.currentTarget.dataset.couponItem,e=o.couponId,n=o.couponType,i=o.playId,r=o.amountOrDiscount,s=o.couponSendStatus,u=o.adxTrackingDataVo,p=this.getJwReportData(u),d=Object.assign({},this.data._lxCommonArgs,a({coupon_id:e||"",coupon_type:n,play_id:i?"".concat(i,"_").concat(n,"_").concat(r):""},p));this.setReportTag(Object.assign({},this.data._lxCommonArgs,a({bid:g.couponModule.MC,coupon_id:e||"",coupon_type:n,play_id:i?"".concat(i,"_").concat(n,"_").concat(r):""},p))),m.mc(g.couponModule.MC,d),c.info("上报MC 点击券",d),s&&this.jumpCouponPage()},addFavorite:function(t){var o=this,e=this.data,i=e.mtUserId,s=e.payOrderId,d=e._from,l=e.poiId,h=this.data.payResult,g=h.merchantNo,m=h.shopFavoriteDataList,v={mtUserId:i,merchantNo:g,payOrderId:s,from:d,mtPoiId:l};return v.favoriteShopList=(null==m?void 0:m.length)&&m.map((function(t){return{originPoiId:t.originPoiId,originPoiType:t.originPoiType,userId:t.userId}}))||[],t&&u(),c.info("addFavorite",t,v),new Promise((function(e,i){r.addFavorites(a({},v)).then((function(a){t&&n.hideLoading(),c.info("addFavorite success",a),3===t?(p("收藏成功 可到大众点评查看"),o.setData({"payResult.shopFavoriteDataList[0].status":1})):2===t?(p("收藏成功"),o.setData({"payResult.shopFavoriteDataList[0].status":1})):e("collectSuccess")})).catch((function(a){t&&n.hideLoading(),f.reportCustomError("addFavorite fail",a),c.error("addFavorite fail",a),t?(p("系统异常，请稍后再试"),o.refreshPage()):i("collectFail")}))}))},collectDianPing:function(){if(c.info("collectDianPing"),1!==this.data.payResult.shopFavoriteDataList[0].status){var t=this.data.payResult.shopFavoriteDataList.some((function(t){return 2===t.originPoiType}))?3:2;this.addFavorite(t),m.mc(g.collectModule.MC,this.data._lxCommonArgs),c.info("上报MC 点击收藏点评",this.data._lxCommonArgs)}},jumpCouponPage:function(){var t=y.couponPage();c.info("跳转券包页面",t),l(t)},jumpToPOI:function(){var t=this.data.payResult.mchLink;c.info("跳转店铺页：",t),l(t)},showGroupSuccess:function(){var t=new Date,a=t.getHours().toString()[1]?t.getHours().toString():"0"+t.getHours().toString(),o=t.getMinutes().toString()[1]?t.getMinutes().toString():"0"+t.getMinutes().toString();this.setData({joinGroupTime:"".concat(a,":").concat(o),showJoinGroupSuccessModal:!0})},hideGroupSuccess:function(){this.setData({showJoinGroupSuccessModal:!1})},showGroupExplainModal:function(){this.reportFansGroupMC(),this.setData({showGroupExplainModal:!0})},reportFansGroupMC:function(){m.mv(g.fansGroupModule.MC,this.data._lxCommonArgs),c.info("上报MC 粉丝群模块MC",this.data._lxCommonArgs)},hideGroupExplainModal:function(){this.setData({showGroupExplainModal:!1})},toComment:function(){var t=this;return e(o().mark((function a(){var e,i,s,u,v,y,C,D,M,R,b,T,_,x,I,L;return o().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(c.info("toComment",t.data._DPCommentCb),t.data._DPCommentCb||(c.info("上报MC-设置tag 点击评价",t.data._lxCommonArgs),t.setReportTag(Object.assign({},t.data._lxCommonArgs,{bid:g.commentModule.MC})),c.info("上报MC 点击评价",t.data._lxCommonArgs),m.mc(g.commentModule.MC,t.data._lxCommonArgs)),i=null===(e=t.data.payResult)||void 0===e?void 0:e.commentData,s=i.status,u=i.star,v=i.link,y=i.path,C=i.targetType,D=i.isUserAuth,M=i.payOrderId,1!==s){a.next=6;break}return u&&t.setData({commentSuccessModal:!0}),a.abrupt("return");case 6:if(t.data._firstLoad=!1,"DP"!==C){a.next=10;break}return d("page-webview-h5",{weburl:encodeURIComponent(v)}),a.abrupt("return");case 10:if("MT"!==C){a.next=30;break}if(R=t.data.payResult,b=R.origin,T=R.businessOrderId,c.info("businessOrderId",b,T),_=t.data,x=_.mtUserId,I=_.unionId,L=_.poiId,1!==D){a.next=28;break}return a.prev=15,a.next=18,r.updateMTEvaluate({src:h()?2:1,payOrderId:M,mtPoiId:L,mtUserId:x,unionId:I,origin:b});case 18:n.setStorageSync("evaluating-".concat(M),1),l(y),a.next=27;break;case 22:a.prev=22,a.t0=a.catch(15),f.reportCustomError("跳转评价失败！",a.t0),c.error("跳转评价失败！",a.t0),p((null===a.t0||void 0===a.t0?void 0:a.t0.msg)||"跳转评价失败！");case 27:return a.abrupt("return");case 28:return d(y,{payOrderId:M,mtUserId:x,unionId:I,targetType:C,code:"200",origin:b,poiId:L,businessOrderId:t.data.payResult.businessOrderId}),a.abrupt("return");case 30:d("page-webview-h5",{weburl:encodeURIComponent(v)});case 31:case"end":return a.stop()}}),a,null,[[15,22]])})))()},hideCommentModal:function(){c.info("hideCommentModal"),this.setData({commentSuccessModal:!1})},goNearRecommendPage:function(t){var a=t.currentTarget.dataset.channel;c.info("goNearRecommendPage",a);var o=this.data,e=o.poiId,n=o.payOrderId,i=o._from,r=this.data.payResult.merchantNo;this.hideGuideModal(1),"1"===a?(this.setReportTag(Object.assign({},this.data._lxCommonArgs,{bid:g.couponEntrancePage.MC})),c.info("上报MC-设置tag 附近优惠页面入口",this.data._lxCommonArgs),m.mc(g.couponEntrancePage.MC,this.data._lxCommonArgs),c.info("上报MC 附近优惠页面入口",this.data._lxCommonArgs)):(this.setReportTag(Object.assign({},this.data._lxCommonArgs,{bid:g.couponEntranceModal.MC})),c.info("上报MC-设置tag 附近优惠弹框入口",this.data._lxCommonArgs),m.mc(g.couponEntranceModal.MC,this.data._lxCommonArgs),c.info("上报MC 附近优惠弹框入口",this.data._lxCommonArgs)),d("page-near-recommend",{mtPoiId:e,payOrderId:n,merchantNo:r,from:i})},hideGuideModal:function(t){c.info("hideGuideModal",t),1!==t&&(m.mc(g.couponEntranceModal.closeBtn.MC,this.data._lxCommonArgs),c.info("上报MC 优惠券弹框关闭按钮",this.data._lxCommonArgs)),this.setData({showGuideModal:!1})},adClick:function(t){var o=t.currentTarget.dataset.adData;c.info("adClick",o),0===o.pageType?d("page-webview-h5",{weburl:encodeURIComponent(o.adLink)}):n.navigateToMiniProgram({appId:o.appId,path:o.adLink,envVersion:"trial"});var e=this.getJwReportData((null==o?void 0:o.adxTrackingDataVo)||{}),i=Object.assign({},this.data._lxCommonArgs,a({},e));this.setReportTag(Object.assign({},this.data._lxCommonArgs,a({bid:g.adModule.MC},e))),m.mc(g.adModule.MC,i),c.info("上报MC 点击广告",i)},adSwiperChange:function(t){c.info("adSwiperChange",t);var a=t.detail.current;this.setData({currentAd:a})},refreshPage:function(){var t=arguments,a=this;return e(o().mark((function e(){var n,i,r,s;return o().wrap((function(o){for(;;)switch(o.prev=o.next){case 0:if(n=t.length>0&&void 0!==t[0]&&t[0],i=t.length>1&&void 0!==t[1]&&t[1],r=t.length>2&&void 0!==t[2]&&t[2],s=t.length>3&&void 0!==t[3]&&t[3],c.info("refreshPage",n,i,r,s),o.prev=5,!i){o.next=11;break}return o.next=9,a.getCityInfo();case 9:return o.next=11,a.getLocationInfo();case 11:if(!r){o.next=14;break}return o.next=14,a.getLoginInfo();case 14:o.next=18;break;case 16:o.prev=16,o.t0=o.catch(5);case 18:return o.next=20,a.getPaymentResult(n);case 20:a.initRightsStatus(),a.initCouponData(),s&&a.showPopUpModal();case 23:case"end":return o.stop()}}),e,null,[[5,16]])})))()},retryNetwork:function(){c.info("retryNetwork"),this.data._firstLoad=!1,this.refreshPage(!0,!0,!0,!0)},hideLoginGuide:function(){c.info("hideLoginGuide"),this.setData({showLoginGuide:!1}),m.mc(g.CTRModalCloseBtn.MC,{from:this.data._from,button_name:"登录并领取",coupon_id:"",coupon_type:"",merchant_id:this.data.payResult.merchantNo,play_id:"",type:3}),m.mv(g.loginGuideBtn.MV,{from:this.data._from,merchant_id:this.data.payResult.merchantNo})},guideLogin:function(){var t=this;return e(o().mark((function a(){var e;return o().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return c.info("guideLogin"),t.data.showLoginGuide?(e={from:t.data._from,button_name:"登录并领取",coupon_id:"",coupon_type:"",merchant_id:t.data.payResult.merchantNo,play_id:"",type:3},t.setReportTag(Object.assign({},e,{bid:g.CTRModal.MC})),m.mc(g.CTRModal.MC,e)):m.mc(g.loginGuideBtn.MC,{from:t.data._from,merchant_id:t.data.payResult.merchantNo}),t.setData({showLoginGuide:!1,loginGuidePage:!1}),t.data._firstLoad=!1,a.next=6,t.getLoginInfo();case 6:case"end":return a.stop()}}),a)})))()},initLoginGuideInfo:function(t){var a=this;return e(o().mark((function e(){var n,i,r,s;return o().wrap((function(o){for(;;)switch(o.prev=o.next){case 0:if(c.info("initLoginGuideInfo",t),n=t.merchantName,i=t.paytime,r=t.payAmount,s=t.merchantNo,n&&i&&r){o.next=7;break}return a.data._firstLoad=!1,o.next=6,a.getLoginInfo();case 6:return o.abrupt("return");case 7:a.setData({"payResult.merchantName":n,"payResult.paytime":i,"payResult.payAmount":r,"payResult.merchantNo":s,loginGuidePage:!0,showLoginGuide:!0}),m.mv(g.CTRModal.MV,{from:a.data._from,button_name:"登录并领取",coupon_id:"",coupon_type:"",merchant_id:s,play_id:"",type:3});case 9:case"end":return o.stop()}}),e)})))()},onPullDownRefresh:function(){c.info("onPullDownRefresh"),n.stopPullDownRefresh();var t=this.data,a=t.showCTRModal,o=t.showJoinGroupSuccessModal,e=t.showGroupExplainModal,i=t.commentSuccessModal,r=t.showGuideModal,s=t.showLoginGuide;a||o||e||i||r||s||this.judgeLogin()}});
},{isPage:true,isComponent:true,currentFile:'acquire/caster/page-pay-result/index.js'});require("acquire/caster/page-pay-result/index.js");$gwx84_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx84_XC_19 || [];
function gz$gwx84_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx84_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx84_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx84_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx84_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx84_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx84_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx84_XC_19=true;
var x=['./acquire/caster/page-webview-h5/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx84_XC_19_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx84_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx84_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['acquire/caster/page-webview-h5/index.wxml'] = [$gwx84_XC_19, './acquire/caster/page-webview-h5/index.wxml'];else __wxAppCode__['acquire/caster/page-webview-h5/index.wxml'] = $gwx84_XC_19( './acquire/caster/page-webview-h5/index.wxml' );
	;__wxRoute = "acquire/caster/page-webview-h5/index";__wxRouteBegin = true;__wxAppCurrentFile__="acquire/caster/page-webview-h5/index.js";define("acquire/caster/page-webview-h5/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(0,require("../../../npm/@mtfe/archer/dist/es6/index.js").page)({data:{url:""},onLoad:function(e){console.log("page-webview-h5页面参数",e),e.weburl&&this.setData({url:decodeURIComponent(e.weburl)})},onShow:function(){},onHide:function(){}});
},{isPage:true,isComponent:true,currentFile:'acquire/caster/page-webview-h5/index.js'});require("acquire/caster/page-webview-h5/index.js");$gwx84_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx84_XC_20 || [];
function gz$gwx84_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx84_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx84_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx84_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx84_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx84_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx84_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx84_XC_20=true;
var x=['./acquire/components/keyboard/keyboard.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx84_XC_20_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx84_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx84_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['acquire/components/keyboard/keyboard.wxml'] = [$gwx84_XC_20, './acquire/components/keyboard/keyboard.wxml'];else __wxAppCode__['acquire/components/keyboard/keyboard.wxml'] = $gwx84_XC_20( './acquire/components/keyboard/keyboard.wxml' );
	;__wxRoute = "acquire/components/keyboard/keyboard";__wxRouteBegin = true;__wxAppCurrentFile__="acquire/components/keyboard/keyboard.js";define("acquire/components/keyboard/keyboard.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({data:{inputVal:"",canSubmit:!1},observers:{inputVal:function(t){this.setData({canSubmit:!!(1*t)})}},methods:{numberClick:function(t){var a=t.currentTarget.dataset.val,i="".concat(this.data.inputVal).concat(a);/^(\.|0)/gi.test(i)&&1===i.length&&(i="0."),2===i.length&&"0"===i[0]&&"."!==i[1]||(i.length>8&&(i=i.substr(0,8)),/^\d+(\.\d{0,2})?$/.test(i)&&(this.data.inputVal=i,this._updateView(),this.triggerEvent("inputChange",this.data.inputVal)))},delClick:function(){var t=this.data.inputVal;this.data.inputVal=t.substr(0,t.length-1),this._updateView(),this.triggerEvent("inputChange",this.data.inputVal)},submitClick:function(){this.data.canSubmit&&this.triggerEvent("submit")},_updateView:function(){this.setData({inputVal:this.data.inputVal})}}});
},{isPage:false,isComponent:true,currentFile:'acquire/components/keyboard/keyboard.js'});require("acquire/components/keyboard/keyboard.js");$gwx84_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx84_XC_21 || [];
function gz$gwx84_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx84_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx84_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx84_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'icon'])
Z([3,'http://p0.meituan.net/scarlett/8b500d65b1ae2adeaaea529dc6d237003689.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx84_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx84_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx84_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx84_XC_21=true;
var x=['./acquire/components/payErrorModal/payErrorModal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx84_XC_21_1()
var xSF=_v()
_(r,xSF)
if(_oz(z,0,e,s,gg)){xSF.wxVkey=1
var oTF=_mz(z,'image',['class',1,'src',1],[],e,s,gg)
_(xSF,oTF)
}
xSF.wxXCkey=1
xSF.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx84_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx84_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['acquire/components/payErrorModal/payErrorModal.wxml'] = [$gwx84_XC_21, './acquire/components/payErrorModal/payErrorModal.wxml'];else __wxAppCode__['acquire/components/payErrorModal/payErrorModal.wxml'] = $gwx84_XC_21( './acquire/components/payErrorModal/payErrorModal.wxml' );
	;__wxRoute = "acquire/components/payErrorModal/payErrorModal";__wxRouteBegin = true;__wxAppCurrentFile__="acquire/components/payErrorModal/payErrorModal.js";define("acquire/components/payErrorModal/payErrorModal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({methods:{showModal:function(a){var t=a.msg,i=a.cbk,o=a.confirmText,c=a.confirmCallback;this.setData({msg:t,confirmText:o,confirmCallback:c,show:!0},i)},hideModal:function(){this.setData({msg:"",confirmCallback:null,show:!1})},confirmBtnClick:function(){this.data.confirmCallback&&this.data.confirmCallback(),this.hideModal()}}});
},{isPage:false,isComponent:true,currentFile:'acquire/components/payErrorModal/payErrorModal.js'});require("acquire/components/payErrorModal/payErrorModal.js");$gwx84_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx84_XC_22 || [];
function gz$gwx84_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx84_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx84_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx84_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'case']])
Z([3,'d'])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx84_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx84_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx84_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx84_XC_22=true;
var x=['./acquire/pages/dynamic/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx84_XC_22_1()
var cVF=_mz(z,'dynamic',['case',0,'id',1,'useWeakNetwork',1],[],e,s,gg)
_(r,cVF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx84_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx84_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['acquire/pages/dynamic/index.wxml'] = [$gwx84_XC_22, './acquire/pages/dynamic/index.wxml'];else __wxAppCode__['acquire/pages/dynamic/index.wxml'] = $gwx84_XC_22( './acquire/pages/dynamic/index.wxml' );
	;__wxRoute = "acquire/pages/dynamic/index";__wxRouteBegin = true;__wxAppCurrentFile__="acquire/pages/dynamic/index.js";define("acquire/pages/dynamic/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var n=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("acquire",{privacyMode:!1});(0,require("../../../npm/@mtfe/archer/dist/es6/index.js").page)({onLoad:function(n){this.options=n,this.setData({case:decodeURIComponent(n.scene)})},onShareAppMessage:function(){},onReachBottom:function(){},onPullDownRefresh:function(){this.selectComponent("#d").$reload().catch((function(n){console.error(n)})).then((function(){n.stopPullDownRefresh()}))},onHide:function(){},onShow:function(){},onReady:function(){},onUnload:function(){},onPageScroll:function(){}});
},{isPage:true,isComponent:true,currentFile:'acquire/pages/dynamic/index.js'});require("acquire/pages/dynamic/index.js");$gwx84_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx84_XC_23 || [];
function gz$gwx84_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx84_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx84_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx84_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-container'])
Z([3,'name-icon'])
Z([3,'http://p0.meituan.net/scarlett/9fd408edd7b0644291b0390326a9b7202184.png'])
Z([3,'amountChange'])
Z([3,'submitClick'])
Z([3,'errorModal'])
})(__WXML_GLOBAL__.ops_cached.$gwx84_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx84_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx84_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx84_XC_23=true;
var x=['./acquire/pages/pay/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx84_XC_23_1()
var oXF=_n('view')
_rz(z,oXF,'class',0,e,s,gg)
var cYF=_mz(z,'image',['class',1,'src',1],[],e,s,gg)
_(oXF,cYF)
var oZF=_mz(z,'keyboard',['bind:inputChange',3,'bind:submit',1],[],e,s,gg)
_(oXF,oZF)
var l1F=_n('pay-error-modal')
_rz(z,l1F,'id',5,e,s,gg)
_(oXF,l1F)
_(r,oXF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx84_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx84_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['acquire/pages/pay/index.wxml'] = [$gwx84_XC_23, './acquire/pages/pay/index.wxml'];else __wxAppCode__['acquire/pages/pay/index.wxml'] = $gwx84_XC_23( './acquire/pages/pay/index.wxml' );
	;__wxRoute = "acquire/pages/pay/index";__wxRouteBegin = true;__wxAppCurrentFile__="acquire/pages/pay/index.js";define("acquire/pages/pay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e,r=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("acquire",{privacyMode:!1}),a=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,i=require("../../api/marketingApis"),o=i.getMerchantNameApi,c=i.createPayOrderApi,u=i.reportUserActionApi,s=require("../../config/enum"),d=s.UserActionEnum,p=s.CatPointEnum,f=s.PerformanceIndexEnum,m=s.SystemCheckBidEnum,h=require("../../util/monitor"),l=require("../../util/lx"),g=require("../../util/common"),v=g.getCurrentParams,P=g.LOG,I=g.showLoading,A=g.hideLoading,y=g.getApiEnv,C=g.objectToQuery;a({perfCache:[],data:{amount:"",merchantName:"美团收钱助手特约商户"},onLoad:function(){var e=this;return t(r().mark((function t(){return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:e.initPerformance(),e.errorModal=e.selectComponent("#errorModal"),e.initData();case 3:case"end":return r.stop()}}),t)})))()},onShow:function(){h.reportMetric(p.PAYMENT_PV)},onHide:function(){h.report()},onUnload:function(){var r;null===(r=e)||void 0===r||r.disconnect(),h.report()},initPerformance:function(){var r=this;if(n.getPerformance)try{if(!e){var t=n.getPerformance();e=t.createObserver((function(){var e=t.getEntries();e.forEach((function(e){if(!r.perfCache.includes("".concat(e.name||"").concat(e.startTime))&&"acquire/pages/pay/index"===e.path)switch(r.perfCache.push("".concat(e.name||"").concat(e.startTime)),e.name){case"appLaunch":h.perfPoint(f.APP_LAUNCH,e.duration),h.perfPoint(f.ALL_LAUNCH,e.duration),l.sc(m.APP_LAUNCH,{duration:e.duration});break;case"route":"reLaunch"===e.navigationType&&(h.perfPoint(f.APP_RELAUNCH,e.duration),h.perfPoint(f.ALL_LAUNCH,e.duration),l.sc(m.APP_LAUNCH,{duration:e.duration}));break;case"firstRender":h.perfPoint(f.FIRST_RENDER,e.duration)}})),P.info("缓冲区性能数据：",e,r.perfCache)}))}e.observe({entryTypes:["render","navigation"]})}catch(e){P.error("获取性能数据异常",e)}},initData:function(){var e=this;return t(r().mark((function t(){var n,a,i,o;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return I(),e.initUuid(),r.prev=2,r.next=5,getApp().getWxIds();case 5:return n=r.sent,a=n.openId,i=n.unionId,e.data.openId=a,e.data.unionId=i,P.info("OPENID---111",a),P.info("UNIONID---111",i),r.next=14,e.initMerchantInfo();case 14:A(),e.reportUserAction(d.ENTER_PAGE),P.info("ACQUIRE_ENV","production"),r.next=26;break;case 19:r.prev=19,r.t0=r.catch(2),A(),h.reportCustomError("获取openId和unionid异常",r.t0),P.error("获取openId和unionid异常",r.t0),o="网络异常，".concat(r.t0&&r.t0.toString(),"，请稍后重试"),e.errorModal.showModal({msg:o,confirmText:"重试",confirmCallback:function(){e.initData()}});case 26:case"end":return r.stop()}}),t,null,[[2,19]])})))()},initUuid:function(){var e=v().q;P.info("码牌地址",e),e&&(this.data.uuid=decodeURIComponent(e).split("scan/")[1]||"",P.info("UUID",this.data.uuid))},initMerchantInfo:function(){var e=this;return o({uuid:this.data.uuid}).then((function(r){P.info("商户信息",r),e.setData({merchantName:r.merchantName||"美团收钱助手特约商户"})})).catch((function(r){h.reportCustomError("商户信息获取异常",r),P.error("商户信息获取异常",r),e.errorModal.showModal({msg:(null==r?void 0:r.msg)||"网络异常，请稍后重试",confirmText:"重试",confirmCallback:function(){e.initMerchantInfo()}})}))},reportUserAction:function(e){var r=this.data,t=r.uuid,n=r.payOrderId,a="".concat(t,"_").concat((new Date).getTime(),"_").concat(Math.floor(1e4*Math.random()));u({userAction:e,uuid:t,tradeOrderId:n,requestId:a}).then((function(r){P.info("用户行为上报",e,a,r)})).catch((function(e){h.reportCustomError("用户上报异常",e),P.error("用户上报异常",e)}))},preOrder:function(){var e=this;return t(r().mark((function t(){var n,a,i,o,u;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return n=e.data,a=n.amount,i=n.uuid,o=n.openId,u=n.unionId,r.abrupt("return",c({amountStr:a,channel:"WX",src:1,uuid:i,openId:o,unionId:u}));case 2:case"end":return r.stop()}}),t)})))()},wxPay:function(e){var r=e.timeStamp,t=e.nonceStr,a=e.prePayId,i=e.signType,o=e.paySign,c=e.poiId,u=e.tradeOrderId;return this.data.poiId=c,this.data.payOrderId=u,n.requestPayment({timeStamp:r,nonceStr:t,package:"prepay_id="+a,signType:i,paySign:o})},amountChange:function(e){this.setData({amount:e.detail})},submitClick:function(){var e=this;return t(r().mark((function t(){var n,a;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(!e.isPaying){r.next=2;break}return r.abrupt("return");case 2:return e.isPaying=!0,r.prev=3,I("支付中"),h.reportMetric(p.START_PAY),r.next=8,e.preOrder();case 8:return n=r.sent,A(),r.next=12,e.wxPay(n);case 12:a=r.sent,P.info("支付成功",a),e.isPaying=!1,e.jumpResultPage(),r.next=27;break;case 18:if(r.prev=18,r.t0=r.catch(3),A(),e.isPaying=!1,h.reportCustomError("支付失败",r.t0),P.error("支付失败",r.t0),!["test","dev"].includes(y())){r.next=26;break}return r.abrupt("return",e.jumpResultPage());case 26:"requestPayment:fail cancel"===(null===r.t0||void 0===r.t0?void 0:r.t0.errMsg)?(e.reportUserAction(d.CANCEL_PAY),h.reportMetric(p.WXPAY_FAILED)):(e.errorModal.showModal({msg:(null===r.t0||void 0===r.t0?void 0:r.t0.msg)||"支付失败，请稍后重试",confirmText:"完成"}),(null===r.t0||void 0===r.t0?void 0:r.t0.retCode)&&h.reportMetric(p.PREORDER_FAILED));case 27:case"end":return r.stop()}}),t,null,[[3,18]])})))()},jumpResultPage:function(){var e=this.data,r=e.poiId,t=e.payOrderId,a="/acquire/caster/page-pay-result/index?".concat(C({poiId:r,payOrderId:t,from:0}));P.info("跳转地址",a),n.navigateTo({url:a})}});
},{isPage:true,isComponent:true,currentFile:'acquire/pages/pay/index.js'});require("acquire/pages/pay/index.js");