var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('train/components/12306/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/components/btn/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/components/common/pop-manager/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/components/dialog/index',{"component":true,"usingComponents":{"pop-manager":"../common/pop-manager/index","zan-button":"../btn/index"}});__wxCodeSpace__.addComponentStaticConfig('train/components/error-page/error-page',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/components/fill-passenger-id/fill-passenger-id',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/components/half-modal/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/components/loading/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/components/paper-info-confirm/paper-info-confirm',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/components/pay-detail/pay-detail',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/components/slider/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/components/time-table/time-table',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/components/tips/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/mp-pages/pages/index/index',{"navigationBarTitleText":"","disableScroll":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/mp-pages/pages/login-12306/login-12306',{"navigationBarTitleText":"","disableScroll":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/mp-pages/pages/order-view/order-view',{"navigationBarTitleText":"","disableScroll":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/mp-pages/pages/qorder-view/qorder-view',{"navigationBarTitleText":"","disableScroll":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/mp-pages/pages/submit/submit',{"navigationBarTitleText":"","disableScroll":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/mp-pages/pages/train-list/train-list',{"navigationBarTitleText":"","disableScroll":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/mp-pages/pages/train-seat/train-seat',{"navigationBarTitleText":"","disableScroll":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/mp-pages/pages/voucher-info/voucher-info',{"navigationBarTitleText":"","disableScroll":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/mp-pages/pages/voucher/voucher',{"navigationBarTitleText":"","disableScroll":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/mp-pages/pages/wechat-withhold/wechat-withhold',{"navigationBarTitleText":"","disableScroll":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/mp-pages/pages/withhold-agreement/withhold-agreement',{"navigationBarTitleText":"","disableScroll":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/buy-terms/index',{"navigationBarTitleText":"取票、退票说明","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#ffffff","backgroundColor":"#F4F4F4","enablePullDownRefresh":false,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/buy/components/passenger-selected/passenger-selected',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/buy/components/seat-opt-normal/seat-opt-normal',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/buy/components/select-seat/select-seat',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/buy/components/train-extendInfo/train-extendInfo',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/buy/components/train-head/train-head',{"component":true,"usingComponents":{"time-table":"../../../../components/time-table/time-table"}});__wxCodeSpace__.addComponentStaticConfig('train/pages/buy/components/train-seats/train-seats',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/buy/index',{"navigationBarTitleText":"填写订单","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#ffffff","backgroundColor":"#F4F4F4","enablePullDownRefresh":false,"disableScroll":true,"usingComponents":{"zan-dialog":"../../components/dialog/index","train-seats":"./components/train-seats/train-seats","train-head":"./components/train-head/train-head","train-extendInfo":"./components/train-extendInfo/train-extendInfo","select-seat":"./components/select-seat/select-seat","pay-detail":"../../components/pay-detail/pay-detail","passenger-selected":"./components/passenger-selected/passenger-selected","submit-12306":"../../components/12306/index","seat-opt-normal":"./components/seat-opt-normal/seat-opt-normal","fill-passenger-id":"../../components/fill-passenger-id/fill-passenger-id","paper-info-confirm":"../../components/paper-info-confirm/paper-info-confirm"}});__wxCodeSpace__.addComponentStaticConfig('train/pages/calendar/calendar',{"navigationBarTitleText":"选择日历","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#ffffff","backgroundColor":"#F4F4F4","enablePullDownRefresh":false,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/city/city',{"navigationBarTitleText":"选择城市","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#ffffff","backgroundColor":"#F8F8F8","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/free-order-sharing/components/activity-description/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/free-order-sharing/components/operation-area/index',{"component":true,"usingComponents":{"half-modal":"../../../../components/half-modal/index"}});__wxCodeSpace__.addComponentStaticConfig('train/pages/free-order-sharing/components/participation-guide/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/free-order-sharing/components/ticket-info/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/free-order-sharing/components/winning-list/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/free-order-sharing/index',{"navigationBarTitleText":"免单活动","navigationBarTextStyle":"white","navigationBarBackgroundColor":"#ed3251","enablePullDownRefresh":false,"usingComponents":{"ticket-info":"./components/ticket-info/index","operation-area":"./components/operation-area/index","activity-description":"./components/activity-description/index","participation-guide":"./components/participation-guide/index","winning-list":"./components/winning-list/index"}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-index/components/item-card/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-index/components/select-station/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-index/index',{"usingComponents":{"select-station":"./components/select-station/index","item-card":"./components/item-card/index"},"navigationBarTitleText":"","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#ffffff","disableScroll":true});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-order-status/components/bottom-warper/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-order-status/components/button-warper/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-order-status/components/candidate-warper/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-order-status/components/detail-modal/index',{"component":true,"usingComponents":{"preview-modal":"../preview-modal/index","table-card":"../table-card/index"}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-order-status/components/order-info/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-order-status/components/preview-modal/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-order-status/components/speed-warper/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-order-status/components/status-header/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-order-status/components/table-card/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-order-status/index',{"navigationBarTitleText":"抢票详情","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#ffffff","backgroundColor":"#ffffff","enablePullDownRefresh":true,"backgroundTextStyle":"dark","usingComponents":{"status-header":"./components/status-header/index","speed-warper":"./components/speed-warper/index","candidate-warper":"./components/candidate-warper/index","order-info":"./components/order-info/index","button-warper":"./components/button-warper/index","bottom-warper":"./components/bottom-warper/index","detail-modal":"./components/detail-modal/index","loading":"../../components/loading/index"}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-select-seat/index',{"usingComponents":{},"navigationBarTitleText":"选择坐席","navigationBarTextStyle":"black"});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-select-train/components/train-item/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-select-train/index',{"navigationBarBackgroundColor":"#616DF2","navigationBarTextStyle":"white","navigationBarTitleText":"选择车次","enablePullDownRefresh":false,"disableScroll":true,"usingComponents":{"train-item":"./components/train-item/index"}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-submit/components/acceleration/index',{"component":true,"usingComponents":{"half-modal":"../../../../components/half-modal/index","pack-slider":"../../../../components/slider/index"}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-submit/components/header/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-submit/components/passenger-item/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-submit/components/passenger/index',{"component":true,"usingComponents":{"passenger-item":"../passenger-item/index","half-modal":"../../../../components/half-modal/index"}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-submit/components/pay-way/index',{"component":true,"usingComponents":{"half-modal":"../../../../components/half-modal/index"}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-submit/components/speed-trace/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-submit/components/submit/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-submit/components/voucher/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/grab-submit/index',{"navigationBarTitleText":"订单填写","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#ffd420","backgroundColor":"#F4F4F4","disableScroll":true,"enablePullDownRefresh":false,"usingComponents":{"submit-header":"./components/header/index","submit-12306":"../../components/12306/index","submit-passenger":"./components/passenger/index","submit-acceleration":"./components/acceleration/index","submit-pay-way":"./components/pay-way/index","submit-btn":"./components/submit/index","submit-slider":"../../components/slider/index","submit-voucher":"./components/voucher/index","submit-speed-trace":"./components/speed-trace/index"}});__wxCodeSpace__.addComponentStaticConfig('train/pages/index/index',{"navigationBarTitleText":"","disableScroll":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/license-12306/index',{"navigationBarTitleText":"账户授权协议","navigationBarTextStyle":"black","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/license-withhold/index',{"usingComponents":{},"navigationBarTitleText":"抢票代扣协议","navigationBarTextStyle":"black"});__wxCodeSpace__.addComponentStaticConfig('train/pages/list/components/list/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/list/components/no-data/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/list/components/screen-select/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/list/components/screen-type/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/list/components/switch-date/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/list/index',{"navigationBarTitleText":"火车票","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#ffffff","backgroundColor":"#F4F4F4","enablePullDownRefresh":true,"backgroundTextStyle":"dark","usingComponents":{"zan-dialog":"../../components/dialog/index","t-tips":"../../components/tips/index","switch-date":"./components/switch-date/index","no-data":"./components/no-data/index","list":"./components/list/index","screen-type":"./components/screen-type/index","screen-select":"./components/screen-select/index","loading":"../../components/loading/index"}});__wxCodeSpace__.addComponentStaticConfig('train/pages/login-12306/index',{"navigationBarTitleText":"登录12306账号","navigationBarTextStyle":"black","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/order-list/components/order-list/order-list',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/order-list/index',{"navigationBarTitleText":"火车票订单","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#ffffff","backgroundColor":"#F4F4F4","enablePullDownRefresh":true,"usingComponents":{"order-list":"./components/order-list/order-list"}});__wxCodeSpace__.addComponentStaticConfig('train/pages/order-view/components/order-detail-tips/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/order-view/components/refund-passenger/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/order-view/components/refund-tips/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/order-view/components/refund-type/index',{"component":true,"usingComponents":{"half-modal":"../../../../components/half-modal/index"}});__wxCodeSpace__.addComponentStaticConfig('train/pages/order-view/components/tickets/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/order-view/components/tips/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/order-view/index',{"navigationBarTitleText":"订单详情","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#ffffff","backgroundColor":"#F4F4F4","enablePullDownRefresh":true,"usingComponents":{"tips":"./components/tips/index","tickets":"./components/tickets/index","order-detail-tips":"./components/order-detail-tips/index","refund-tips":"./components/refund-tips/index","refund-passenger":"./components/refund-passenger/index","pay-detail":"../../components/pay-detail/pay-detail","time-table":"../../components/time-table/time-table","error-page":"../../components/error-page/error-page","refund-type":"./components/refund-type/index"}});__wxCodeSpace__.addComponentStaticConfig('train/pages/passenger/index',{"navigationBarTitleText":"","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#ffffff","backgroundColor":"#F4F4F4","enablePullDownRefresh":false,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/refund-terms/index',{"navigationBarTitleText":"退款列表","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#ffffff","backgroundColor":"#F4F4F4","enablePullDownRefresh":false,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/refund/index',{"navigationBarTitleText":"退款列表","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#ffffff","backgroundColor":"#F4F4F4","enablePullDownRefresh":false,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/voucher-info/index',{"usingComponents":{},"navigationBarTitleText":"如何获取抵用券","navigationBarTextStyle":"black"});__wxCodeSpace__.addComponentStaticConfig('train/pages/voucher/components/voucher/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/voucher/index',{"navigationBarTitleText":"选择抵用券","navigationBarTextStyle":"black","usingComponents":{"voucher-item":"./components/voucher/index"}});__wxCodeSpace__.addComponentStaticConfig('train/pages/webview/index',{"navigationBarTitleText":"","backgroundColor":"#ffffff","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('train/pages/wechat-withhold/index',{"usingComponents":{},"navigationBarTitleText":"微信授权","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#ffd420"});__wxCodeSpace__.addComponentStaticConfig('train/pages/yoda-middle/index',{"navigationBarTitleText":"加载中","backgroundColor":"#ffffff","usingComponents":{}});__wxCodeSpace__.addTemplateDependencies("train/pages/passenger/index",["train/pages/passenger/notice-tips/notice-tips"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx97=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97 || [];
function gz$gwx97_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_1)return __WXML_GLOBAL__.ops_cached.$gwx97_1
__WXML_GLOBAL__.ops_cached.$gwx97_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'notice-tips'])
Z([3,'noticeTipsHandler'])
Z([a,[3,'notice-tips-content '],[[2,'?:'],[[7],[3,'isShowTips']],[1,'notice-tips-content-top'],[1,'']]])
Z([3,'order-detail-close'])
Z([3,'https://p0.meituan.net/travelcube/aa75ebb48c34e33f94a3e006a892b815507.png@46w_46h_80q'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_1);return __WXML_GLOBAL__.ops_cached.$gwx97_1
}
__WXML_GLOBAL__.ops_set.$gwx97=z;
__WXML_GLOBAL__.ops_init.$gwx97=true;
var nv_require=function(){var nnm={"m_./train/pages/grab-submit/components/passenger/index.wxml:checkIsInclude":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./train/pages/grab-submit/components/passenger/index.wxml']={};
f_['./train/pages/grab-submit/components/passenger/index.wxml']['checkIsInclude'] =nv_require("m_./train/pages/grab-submit/components/passenger/index.wxml:checkIsInclude");
function np_0(){var nv_module={nv_exports:{}};var nv_check = (function (nv_arr,nv_item){var nv_i = 0;var nv_len = nv_arr.nv_length;for(;nv_i < nv_len;nv_i++){var nv_passenger = nv_arr[((nt_0=(nv_i),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))];if (nv_passenger.nv_passenger_type === nv_item.nv_passenger_type && nv_passenger.nv_passenger_id_no === nv_item.nv_passenger_id_no && nv_passenger.nv_passenger_name === nv_item.nv_passenger_name)return(true);};return(false)});var nv_passengerCardNoFormatting = (function (nv_passenger_id_no){if (nv_passenger_id_no && nv_passenger_id_no.nv_length === 18){var nv_firstStr = nv_passenger_id_no.nv_substring(0,4);var nv_secondStr = '***********';var nv_thirdStr = nv_passenger_id_no.nv_substring(15);return(nv_firstStr + nv_secondStr + nv_thirdStr)} else {return(nv_passenger_id_no)}});nv_module.nv_exports.nv_check = nv_check;nv_module.nv_exports.nv_passengerCardNoFormatting = nv_passengerCardNoFormatting;return nv_module.nv_exports;}

var x=['./train/pages/passenger/notice-tips/notice-tips.wxml'];d_[x[0]]={}
d_[x[0]]["notice-tips"]=function(e,s,r,gg){
var z=gz$gwx97_1()
var b=x[0]+':notice-tips'
r.wxVkey=b
gg.f=$gdc(f_["./train/pages/passenger/notice-tips/notice-tips.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var xC=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx97_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx97();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/passenger/notice-tips/notice-tips.wxml'] = [$gwx97, './train/pages/passenger/notice-tips/notice-tips.wxml'];else __wxAppCode__['train/pages/passenger/notice-tips/notice-tips.wxml'] = $gwx97( './train/pages/passenger/notice-tips/notice-tips.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/common/lx.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=e(require("../../npm/@analytics/wechat-sdk/lib/index.js")),r={category:"traffic"},i={init:function(){},moduleClick:function(e){var i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return t.default.moduleClick(e,i,r)},moduleView:function(e){var i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return t.default.moduleView(e,i,r)},pageView:function(e){var i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return t.default.pageView(e,i,r)},order:function(e,i){var u=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};return t.default.order(e,i,u,r)},setTag:function(e){var r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return t.default.setTag(e,r)}};exports.default=i;
},{isPage:false,isComponent:false,currentFile:'train/common/lx.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/common/merge.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(e){for(var t=arguments.length,r=new Array(t>1?t-1:0),o=1;o<t;o++)r[o-1]=arguments[o];return r.reduce((function(e,t){return n(e,t)}),e)};var e=["onLoad","onShow","onHide","onError"];function t(e){return"[object Object]"===Object.prototype.toString.call(e)}function r(e){return"function"==typeof e}function n(o,i){if(!i)return o;for(var c=Object.keys(i),u=function(){var u=c[f],a=o[u],s=i[u];if(e.indexOf(u)>-1&&r(a)&&r(s))o[u]=function(e){a.call(this,e),s.call(this,e)};else if("data"===u&&t(a)&&t(s))n(a,s);else{if(o.hasOwnProperty(u))throw new Error("property: ".concat(u," is existed. Choose another name"));o[u]=s}},f=0;f<c.length;f++)u();return o}
},{isPage:false,isComponent:false,currentFile:'train/common/merge.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/common/navigate.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default;require("../../@babel/runtime/helpers/Arrayincludes"),Object.defineProperty(exports,"__esModule",{value:!0}),exports.selectVoucher=exports.goToYodaPage=exports.goToPageWechatWithhold=exports.goToPageWebview=exports.goToPageVoucherInfo=exports.goToPageVoucher=exports.goToPageTrafficHomeIndex=exports.goToPageTrafficCity=exports.goToPageRemoteUrl=exports.goToPageRefundTerms=exports.goToPageRefund=exports.goToPagePassengerList=exports.goToPagePassenger=exports.goToPageOrderView=exports.goToPageOrderList=exports.goToPageLogin12306=exports.goToPageList=exports.goToPageLicenseWithhold=exports.goToPageLicense12306=exports.goToPageInviteSpeedUp=exports.goToPageInviteSpeedResult=exports.goToPageGrabSubmit=exports.goToPageGrabSelectTrain=exports.goToPageGrabSelectSeat=exports.goToPageGrabOrderStatus=exports.goToPageGrabIndex=exports.goToPageFreeOrderSharing=exports.goToPageCalendar=exports.goToPageBuyTerms=exports.goToPageBuy=void 0,require("../../@babel/runtime/helpers/Arrayincludes");var t=require("../../@babel/runtime/helpers/regeneratorRuntime"),o=require("../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../@babel/runtime/helpers/typeof"),n=require("../../@babel/runtime/helpers/slicedToArray");require("../../@babel/runtime/helpers/Objectentries");var i=e(require("./navigateClient.js")),a=e(require("../config/index")),g=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),c="production"===a.default.env?"https://awp.meituan.com":"staging"===a.default.env?"http://awp.hfe.st.meituan.com":"http://test01-awp.hfe.test.meituan.com",s=a.default.isMMP?"/pages":"/train/pages",d=Object.freeze({trafficHome:"/traffic-home/pages/index/index",trafficCity:a.default.isMMP?"".concat(s,"/city/city"):"/traffic-home/pages/city/city",buy:"".concat(s,"/buy/index"),buyTerms:"".concat(s,"/buy-terms/index"),calendar:"".concat(s,"/calendar/calendar"),freeOrderSharing:"".concat(s,"/free-order-sharing/index"),grabIndex:"".concat(s,"/grab-index/index"),grabOrderStatus:"".concat(s,"/grab-order-status/index"),grabSelectSeat:"".concat(s,"/grab-select-seat/index"),grabSelectTrain:"".concat(s,"/grab-select-train/index"),grabSubmit:"".concat(s,"/grab-submit/index"),inviteSpeedResult:"".concat(s,"/invite-speed-result/index"),inviteSpeedUp:"".concat(s,"/invite-speed-up/index"),license12306:"".concat(s,"/license-12306/index"),licenseWithhold:"".concat(s,"/license-withhold/index"),list:"".concat(s,"/list/index"),login12306:"".concat(s,"/login-12306/index"),orderList:"".concat(s,"/order-list/index"),orderView:"".concat(s,"/order-view/index"),passenger:"".concat(s,"/passenger/index"),refund:"".concat(s,"/refund/index"),refundTerms:"".concat(s,"/refund-terms/index"),voucher:"".concat(s,"/voucher/index"),voucherInfo:"".concat(s,"/voucher-info/index"),webview:"".concat(s,"/webview/index"),wechatWithhold:"".concat(s,"/wechat-withhold/index"),passengerList:"".concat(c,"/ctfe/train_max_page_passenger_list/web/index.html"),newLogin12306:"".concat(c,"/ctfe/train_max_page_login_12306/web/index.html"),yoda:"/npm/@mtfe/yoda-static-weapp/yoda_modules/modules/index/index"}),u=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!e)return"";var t=Object.entries(e);return t.length?t.map((function(e){var t=n(e,2),o=t[0],i=t[1];return"".concat(o,"=").concat("object"===r(i)?JSON.stringify(i):i)})).join("&"):""},l=function(e,t){var o=arguments.length>2&&void 0!==arguments[2]&&arguments[2],r=u(t),n=r?e+(e.includes("?")?"&":"?")+r:e;return new Promise((function(e,t){g[o?"redirectTo":"navigateTo"]({url:n,success:e,fail:t})}))};exports.goToPageTrafficHomeIndex=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]&&arguments[1],o=d.trafficHome;if(a.default.isDP){var r="/pages/city/city?channel=".concat(channel,"&type=").concat(type);return new Promise((function(e,t){g.openLink({url:"dianping://mmp?appId=trafficmmp&targetPath=".concat(encodeURIComponent(r)),success:e,fail:t})}))}return l(o,e,t)},exports.goToPageTrafficCity=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]&&arguments[1],o=d.trafficCity;return l(o,e,t)},exports.goToPageBuy=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]&&arguments[1],o=e.isOneTrip,r=e.isStudent,n=d.buy+"?isOneTrip=".concat(o?1:0,"&isStudent=").concat(r);return l(n,{},t)},exports.goToPageBuyTerms=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]&&arguments[1],o=d.buyTerms;return l(o,e,t)},exports.goToPageCalendar=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]&&arguments[1],o=d.calendar;return l(o,e,t)},exports.goToPageFreeOrderSharing=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]&&arguments[1],o=d.freeOrderSharing;return l(o,e,t)},exports.goToPageGrabIndex=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]&&arguments[1],o=(e.fromName,e.fromStationTelecode,e.toName,e.toStationTelecode,e.startDates,e.trainCode,e.seatType,d.grabIndex);return l(o,e,t)},exports.goToPageGrabOrderStatus=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]&&arguments[1],o=e.qorderId,r=e.pagesource,n=void 0===r?"":r,i=d.grabOrderStatus;return l(i,{qorderId:o,pagesource:n},t)},exports.goToPageGrabSelectSeat=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]&&arguments[1],o=d.grabSelectSeat;return l(o,e,t)},exports.goToPageGrabSelectTrain=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]&&arguments[1],o=d.grabSelectTrain;return l(o,e,t)},exports.goToPageGrabSubmit=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]&&arguments[1],o=d.grabSubmit;return l(o,e,t)},exports.goToPageInviteSpeedResult=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]&&arguments[1],o=d.inviteSpeedResult;return l(o,e,t)},exports.goToPageInviteSpeedUp=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]&&arguments[1],o=d.inviteSpeedUp;return l(o,e,t)},exports.goToPageLicense12306=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]&&arguments[1],o=d.license12306;return l(o,e,t)},exports.goToPageLicenseWithhold=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]&&arguments[1],o=d.licenseWithhold;return l(o,e,t)},exports.goToPageList=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]&&arguments[1],o=d.list;return l(o,e,t)},exports.goToPageLogin12306=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=d.newLogin12306;return i.default.navigateTo(t,e,{barcol:"FDF6CA",barfcol:"000000"})},exports.goToPageOrderList=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]&&arguments[1],o=d.orderList;return l(o,e,t)},exports.goToPageOrderView=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]&&arguments[1],o=(e.orderId,d.orderView);return l(o,e,t)},exports.goToPagePassenger=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]&&arguments[1],o=(e.operation,e.passengertype,d.passenger);return l(o,e,t)},exports.goToPagePassengerList=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=d.passengerList;return i.default.navigateTo(t,e)},exports.goToPageRefund=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]&&arguments[1],o=d.refund;return l(o,e,t)},exports.goToPageRefundTerms=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]&&arguments[1],o=d.refundTerms;return l(o,e,t)},exports.goToPageVoucher=function(){throw new Error("不要直接导航进入 `voucher` 页面，而是调用 `selectVoucher` 异步api")},exports.goToPageVoucherInfo=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]&&arguments[1],o=d.voucherInfo;return l(o,e,t)},exports.goToYodaPage=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]&&arguments[1],o=d.yoda;return l(o,e,t)},exports.goToPageWebview=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]&&arguments[1],o=d.webview;return l(o,e,t)},exports.goToPageWechatWithhold=function(){throw new Error("不要直接导航进入 `wechat-withhold` 页面，而是调用 `bindeWechatWithhold` 异步api")},exports.goToPageRemoteUrl=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return i.default.navigateTo(e,t)},exports.selectVoucher=function(){var e=o(t().mark((function e(o){var r,n,i;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=d.voucher,n=u(o),i=n?r+(r.includes("?")?"&":"?")+n:r,e.abrupt("return",new Promise((function(e,t){g.navigateTo({url:i,success:function(t){t.eventChannel.once("onSelectVoucher",e)},fail:t})})));case 4:case"end":return e.stop()}}),e)})));return function(t){return e.apply(this,arguments)}}();
},{isPage:false,isComponent:false,currentFile:'train/common/navigate.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/common/navigateClient.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var a=require("../../@babel/runtime/helpers/objectSpread2"),t=e(require("./utils")),r=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0});exports.default={navigateTo:function(e){var i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{barcol:"FFFFFF",barfcol:"000000"};return new Promise((function(o){var u=t.default.queryToBuild(e,{trafficPageParams:a({trafficsource:"wx_miniprogram"},i)}),l=u.startsWith("http")?t.default.queryToBuild("/index/pages/h5/traffic-act/h5",{weburl:u,f_userId:1,f_token:1,f_openId:1,app_version:1,barcol:n.barcol||"FFFFFF",barfcol:n.barfcol||"000000"}):u;r.navigateTo({url:l,events:{acceptDataFromOpenedPage:function(e){o({type:e.type,data:e.data&&e.data[0]})}}})}))},navigateBack:function(e){var a=getCurrentPages();a[a.length-1].getOpenerEventChannel().emit("acceptDataFromOpenedPage",{type:"confirm",data:e}),r.navigateBack()}};
},{isPage:false,isComponent:false,currentFile:'train/common/navigateClient.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/common/pay.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=exports.PayForGrabTicket=void 0;var r=require("../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../@babel/runtime/helpers/asyncToGenerator"),n=e(require("../config/index")),a=require("./request"),i=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),o=getApp(),u=function(){var e=getApp().globalData,r=e.appid,t=e.openId,n=e.uuid,a=i.getSystemInfoSync();return{openid:t,app_id:r,nb_app:"weixin",nb_platform:a.platform,nb_version:a.version,nb_uuid:n,fromMiniProgram:!0}},p=function(e){var r=e.paySuccessUrl,t=void 0===r?"/train/pages/order-view/index?orderId=":r,n={auth:"v2",token:e.token,tradeno:e.tradeNo||e.trade_no,pay_token:e.payToken||e.pay_token,pay_success_url:t+(e.orderId||e.order_id)},o=(0,a.getQueryUrlWithParam)("https://npay.meituan.com/i/cashier/show/index",n);i.navigateTo({url:"/index/pages/h5/h5?weburl=".concat(encodeURIComponent(o))})},s=function(){var e=t(r().mark((function e(t){var n,u,p,s;return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={uuid:o.globalData.uuid,order_id:t},e.next=3,a.trainNetWork.post("/trainorder/payorder",n);case 3:return u=e.sent,p=u.pay_token,s=u.trade_no,e.abrupt("return",new Promise((function(e,r){i.mtRequestPayment({tradeno:s,payToken:p,success:e,fail:r})})));case 6:case"end":return e.stop()}}),e)})));return function(r){return e.apply(this,arguments)}}(),c=function(e){var r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return n.default.isMMP?s(e):a.trainNetWork.post("/trainorder/payorder",Object.assign({order_id:e},u())).then((function(e){"h5cashier"===e.degrade_contract&&(r.paySuccessUrl&&(e.paySuccessUrl=r.paySuccessUrl),p(e));var t=JSON.parse(e.url);return new Promise((function(e,r){i.requestPayment({timeStamp:t.timeStamp,nonceStr:t.nonceStr,package:t.package,signType:t.signType||"MD5",paySign:t.paySign,success:function(r){e(r)},fail:function(e){r(e)}})}))}))};exports.default=c,exports.PayForGrabTicket=function(){var e=t(r().mark((function e(t){return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,c(t,{paySuccessUrl:"/train/pages/order-view/index?orderId="});case 3:return e.abrupt("return",!0);case 6:return e.prev=6,e.t0=e.catch(0),e.abrupt("return",!1);case 9:case"end":return e.stop()}}),e,null,[[0,6]])})));return function(r){return e.apply(this,arguments)}}();
},{isPage:false,isComponent:false,currentFile:'train/common/pay.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/common/request.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireWildcard").default;require("../../@babel/runtime/helpers/Arrayincludes"),require("../../@babel/runtime/helpers/Objectentries"),Object.defineProperty(exports,"__esModule",{value:!0}),exports.trainNetWork=exports.getQueryUrlWithParam=exports.Request=void 0;var t=require("../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../@babel/runtime/helpers/typeof"),n=require("../../@babel/runtime/helpers/createClass"),i=require("../../@babel/runtime/helpers/classCallCheck");require("../../@babel/runtime/helpers/Arrayincludes");var s=require("../../@babel/runtime/helpers/slicedToArray");require("../../@babel/runtime/helpers/Objectentries");var o=e(require("../config/index")),u=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),c={production:"https://i.meituan.com",staging:"https://test.i.meituan.com",test:"http://api.train.test.meituan.com"},l=getApp(),p=exports.getQueryUrlWithParam=function(e,t){if(!e||!t)return e;var r=Object.entries(t);if(!r.length)return e;var a=r.filter((function(e){return void 0!==s(e,2)[1]})).map((function(e){var t=s(e,2),r=t[0],a=t[1];return"".concat(r,"=").concat(encodeURIComponent(a))})).join("&");return"".concat(e).concat(e.includes("?")?"&":"?").concat(a)},d=exports.Request=n((function e(t){var r=this;i(this,e),this.requestConfig={},this.setHost=function(){r.host=r.requestConfig.baseUrl||c[(0,o.getApiEnv)()]||"https://i.meituan.com",r.requestConfig.prefixPath&&(r.host+=r.requestConfig.prefixPath)},this.get=function(e,t){var a=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};return r._commonRequest(!1,e,t,a)},this.post=function(e,t){var a=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};return r._commonRequest(!0,e,t,a)},this._commonRequest=function(e,t,a,n){r.setHost();var i=r.host+t,s=Object.assign({},r.requestConfig,n);s.showLoading&&u.showLoading({title:s.loadingText||""});var o=Object.assign({},r.requestConfig.defaultData),c=l.globalData||{},d=c.userId,h=void 0===d?"":d,f=c.uuid,g=void 0===f?"":f,b=c.token,m=void 0===b?"":b,v=c.cityId,q=void 0===v?"":v;o.userId=h,o.uuid=g,o.token=m,o.ci=q||1,e&&(i=p(i,Object.assign({},o,s.query)));var x=Object.assign({},o,a);return new Promise((function(t,a){u.request({url:i,data:x,method:e?"POST":"GET",header:Object.assign({},s.header||{},{"X-USER-TOKEN":m}),success:function(e){r.handleWXCallBackResult(t,a,e,s),s.showLoading&&u.hideLoading()},fail:function(e){a(e),s.showLoading&&u.hideLoading()}})}))},this.handleWXCallBackResult=function(e,t,r,n){if(200!==r.statusCode)return t(r);var i=r.data;return 0!==i.status&&n.showBusinessError?(u.showModal({title:"提示",content:i.message||"系统异常，请稍后重试",showCancel:!1,confirmText:"知道了"}),t(i)):n.extractData&&void 0!==a(i.data)?e(i.data):void e(i)},this.requestConfig=Object.assign({},e.defaultRequestConfig,t)}));d.defaultRequestConfig={showBusinessError:!1,extractData:!1,showLoading:!1,loadingText:""};var h=new d({prefixPath:"test"!==(0,o.getApiEnv)()?"/uts/train":"",showBusinessError:!0,extractData:!0,showLoading:!0,loadingText:"加载中...",defaultData:{train_source:o.TRAIN_SOURCE,utm_campaign:o.UTM_CAMPAIGN}}),f=Symbol("request.aop");exports.trainNetWork=h;if(o.default.isMMP&&!h[f]){var g=h.get,b=h.post,m=function(){var e=r(t().mark((function e(r){var a,n,i,s,o,u=arguments;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if((a=getApp()).globalData.uuid||console.log("在发起网络请求时，app.globalData没有用户信息，需要重新获取数据"),e.t0=a.globalData.userId||a.globalData.uuid,e.t0){e.next=6;break}return e.next=6,a.resolveAuthInfo();case 6:for(e.prev=6,n=u.length,i=new Array(n>1?n-1:0),s=1;s<n;s++)i[s-1]=u[s];return o=r.call.apply(r,[h].concat(i)),e.abrupt("return",o);case 12:throw e.prev=12,e.t1=e.catch(6),console.log("请求失败",e.t1),e.t1;case 16:case"end":return e.stop()}}),e,null,[[6,12]])})));return function(t){return e.apply(this,arguments)}}();h.get=r(t().mark((function e(){var r,a,n,i=arguments;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:for(r=i.length,a=new Array(r),n=0;n<r;n++)a[n]=i[n];return e.abrupt("return",m.call.apply(m,[h,g].concat(a)));case 2:case"end":return e.stop()}}),e)}))),h.post=r(t().mark((function e(){var r,a,n,i=arguments;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:for(r=i.length,a=new Array(r),n=0;n<r;n++)a[n]=i[n];return e.abrupt("return",m.call.apply(m,[h,b].concat(a)));case 2:case"end":return e.stop()}}),e)}))),h[f]=!0}
},{isPage:false,isComponent:false,currentFile:'train/common/request.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/common/storage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../@babel/runtime/helpers/typeof"),t=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),r={set:function(e,r){try{t.setStorageSync(e,r)}catch(e){console.info(e)}},get:function(r){var n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"String",o=null;try{o=t.getStorageSync(r)}catch(e){}return o&&"Object"===n&&"object"!==e(o)&&(o=JSON.parse(o)),o},remove:function(e){t.removeStorageSync(e)},clear:function(){t.clearStorageSync()}};exports.default=r;
},{isPage:false,isComponent:false,currentFile:'train/common/storage.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/common/switches.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default,t=require("./request"),r=e(require("./storage")),a=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),i={get:function(e){var n=a.getStorageSync("/train/switches")||{},s=n.studentSeat||[],u=Number(a.getStorageSync("/train/get-switches-time")||0),o=(new Date).getTime(),c=60*(new Date).getHours()+(new Date).getMinutes();return n&&s.length>0&&o-u<18e5&&!(c>330&&c<390||c>1350&&c<1410)&&!e?Promise.resolve(n):t.trainNetWork.get("/switches").then((function(e){var t=(new Date).getTime();r.default.set("/train/get-switches-time",t);var a=i.getDefaultData(),n=Object.assign({},a,e);return r.default.set("/train/switches",n),e})).catch((function(){}))},getDefaultData:function(){var e=a.getStorageSync("/train/switches")||{};return Object.assign({},{calendar:{calendarDay:59,yuShouDay:0},yupiaoThreshold:0,book12306EndTime:"23:00",book12306StartTime:"05:00"},e)}};module.exports=i;
},{isPage:false,isComponent:false,currentFile:'train/common/switches.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/common/types.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.STORE=exports.SELECT_VOUCHER_FlAG=exports.ORDERS_STATE=exports.INDEX_STORE=void 0;exports.ORDERS_STATE={TO_BE_PAY_HOLDSEAT_CANCEL:"45",SEATING:"60",SEAT_FAIL_PAY:"70",SEAT_SUCCESS_PAY:"80",SEAT_FAIL:"90",TO_PAY:"100",HAS_CANCELED:"110",PAY_TIMEOUT:"120",TO_BE_PAY_HOLDSEAT_TIMEOUT:"125",BOOK_FAIL:"130",BOOKING_UNLOCK:"150",BOOKING_LOCK_1:"160",BOOKING_LOCK_2:"180",BOOK_SUCCESS:"200",CHANGEING:"201",CHANGE_TO_PAY:"202",CHANGE_TICKETING:"203",CAHNGE_CANCEL:"204",CAHNGE_FAIL:"205",CAHNGE_SUCCESS:"206",REFUNDING_ALL:"210",REFUNDING_PART:"220",HAS_REFUNDED:"230",REFUND_FAIL:"240",REFUNDING_MONEY_ALL:"260",REFUNDING_MONEY_PART:"270",HAS_REFUND_MONEY_1:"280",REFUND_MONEY_FAIL:"290",HAS_DEPART:"300",HAS_REFUND_MONEY_2:"310"},exports.INDEX_STORE={HOME_CITY_TRAIN:"subscribe_ticket_city",CITY_TRAIN:"city.home.train",STPONE_DAY:"/train/stponeDay",SELECTED_DATES:"/train/selectDates",SELECTED_SEATS:"/train/seatsSelected",ALL_SELECT_TYPES:"/train/allSeatTypes",SELECTED_TRAIN_LIST:"/train/trainSelected",OLD_CITY:"/train/oldCity",OLD_SELECTED_DATES:"/train/oldSelectDates",OLD_SELECTED_SEATS:"/train/oldSeatsSelected",OLD_SELECTED_TRAIN_LIST:"/train/oldTrainSelected",HISTORY_ROUTES:"train/historyRoutes"},exports.STORE={SELECTED_VOUCHER:"train/voucher"},exports.SELECT_VOUCHER_FlAG={DEFAULT:0,SELECT:1,NO_SELECT:2};
},{isPage:false,isComponent:false,currentFile:'train/common/types.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/common/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../@babel/runtime/helpers/Arrayincludes"),require("../../@babel/runtime/helpers/Objectentries");var e=require("../../@babel/runtime/helpers/typeof"),t=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),n={getDateString:function(e){return e.getFullYear()+"-"+(parseInt(e.getMonth()+1,10)>9?e.getMonth()+1:"0"+(e.getMonth()+1))+"-"+(parseInt(e.getDate(),10)>9?e.getDate():"0"+e.getDate())},identityCodeValid:function(e){var t=e,n=!0;if(t&&/(^\d{15}$)|(^\d{17}([0-9]|X)$)/i.test(t))if({11:"北京",12:"天津",13:"河北",14:"山西",15:"内蒙古",21:"辽宁",22:"吉林",23:"黑龙江 ",31:"上海",32:"江苏",33:"浙江",34:"安徽",35:"福建",36:"江西",37:"山东",41:"河南",42:"湖北 ",43:"湖南",44:"广东",45:"广西",46:"海南",50:"重庆",51:"四川",52:"贵州",53:"云南",54:"西藏 ",61:"陕西",62:"甘肃",63:"青海",64:"宁夏",65:"新疆",71:"台湾",81:"香港",82:"澳门",91:"国外 "}[t.substr(0,2)])if(/^(18|19|20)\d{2}$/.test(t.substr(6,4)))if(/^(0[1-9]|1[0-2])((0[1-9])|((1|2)[0-9])|30|31)$/.test(t.substr(10,4))){if(18===t.length){t=t.split("");for(var r=[7,9,10,5,8,4,2,1,6,3,7,9,10,5,8,4,2],a=0,o=0;o<17;o++)a+=t[o]*r[o];[1,0,"X",9,8,7,6,5,4,3,2][a%11].toString()!==t[17]&&(n=!1)}}else n=!1;else n=!1;else n=!1;else n=!1;return n},test:function(e,t){return"personId"===t?n.identityCodeValid(e):{personId:"",phone:/^0?1[0-9]{10}$/,chinese:/^[a-zA-Z\u4E00-\u9FA5][a-zA-Z\u4E00-\u9FA5.·\s]{0,28}[a-zA-Z\u4E00-\u9FA5]$/,email:/^(\w)+(\.\w+)*@(\w)+((\.\w+)+)$/,password:/((?=.*[0-9])(?=.*[A-z]))|((?=.*[A-z])(?=.*[^A-z0-9]))|((?=.*[0-9])(?=.*[^A-z0-9]))^.{6,20}$/}[t].test(e)},getDateFromString:function(e){var t=new Date(e.substring(0,10)),n=e.substring(11,13),r=e.substring(14,16),a=e.substring(17,19);return n?t.setHours(n):t.setHours(0),r&&t.setMinutes(r),a&&t.setSeconds(a),t},addDate:function(e,t){var n=new Date(e);return n.setDate(n.getDate()+t),n.getMonth()+1+"月"+n.getDate()+"日"},getWeekDay:function(e){var t=e.getDay();return"周"+"日一二三四五六".charAt(t)},getDayDiff:function(e,t){for(var n=new Date(e.getFullYear(),e.getMonth(),e.getDate()),r=new Date(t.getFullYear(),t.getMonth(),t.getDate()),a=0;n<r;)n=new Date(e.getFullYear(),e.getMonth(),e.getDate()+ ++a);return a},formatTime:function(t){var n,r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"yyyy-MM-dd",a=r;if(!t)return"";if("object"!==e(t)){var o=parseInt(t);10===o.toString().length&&(o*=1e3),n=new Date(o)}else n=t;var i={"M+":n.getMonth()+1,"d+":n.getDate(),"h+":n.getHours(),"m+":n.getMinutes(),"s+":n.getSeconds(),"q+":Math.floor((n.getMonth()+3)/3),S:n.getMilliseconds(),w:"日一二三四五六"[n.getDay()]};for(var u in/(y+)/.test(a)&&(a=a.replace(RegExp.$1,String(n.getFullYear()).substr(4-RegExp.$1.length))),i)new RegExp("("+u+")").test(a)&&(a=a.replace(RegExp.$1,1===RegExp.$1.length?i[u]:("00"+String(i[u])).substr(String(i[u]).length)));return a},dateCustomFormat:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"MM月dd日",n=new Date,r=n.getFullYear(),a=n.getMonth(),o=n.getDate(),i=new Date(r,a,o+1),u=new Date(r,a,o+2),s=this.formatTime(n,"yyyy-MM-dd"),g=e;if(!e||e<s){var c=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1);g=this.formatTime(c,"yyyy-MM-dd")}var l=g,d=new Date(g),f=this.formatTime(d,t);return{day:f,customTip:l===this.formatTime(n,"yyyy-MM-dd")?"今天":l===this.formatTime(i,"yyyy-MM-dd")?"明天":l===this.formatTime(u,"yyyy-MM-dd")?"后天":" 周"+"日一二三四五六"[d.getDay()],customDay:g}},getOS:function(){var e=t.getSystemInfoSync()||{};return e.system=e.system||"",e.system.toUpperCase().indexOf("IOS")>-1?"IOS":"Android"},formatFloat:function(e){var t=Math.pow(10,1);return Math.round(e*t)/t},is12306WorkTime:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"5",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"23.5",n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"",r=new Date,a=r.getMinutes(),o=r.getHours(),i=o+Number.parseFloat((a/60).toFixed(2)),u=n||i,s=Number(e),g=Number(t);return(Number.isNaN(s)||Number.isNaN(g))&&console.error("无效的时间"),u>=s&&u<=g},qs:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=Object.entries(e);return t.length?"?"+t.map((function(e){return"".concat(e[0],"=").concat(e[1])})).join("&"):""},debounce:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0;if(!t)return e;var n=null;return function(){for(var r=arguments.length,a=new Array(r),o=0;o<r;o++)a[o]=arguments[o];n&&clearTimeout(n),n=setTimeout((function(){e.apply(null,a)}),t)}},throttle:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0;if(!t)return e;var n=!1;return function(){for(var r=arguments.length,a=new Array(r),o=0;o<r;o++)a[o]=arguments[o];n||(n=!0,setTimeout((function(){e.apply(null,a),n=!1}),t))}},queryToBuild:function(t){var n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},r=Object.keys(n),a=r.reduce((function(t,r){var a=encodeURIComponent(r),o=encodeURIComponent("object"===e(n[r])?JSON.stringify(n[r]):n[r]);return t&&n[r]?"".concat(t,"&").concat(a,"=").concat(o):n[r]?"".concat(r,"=").concat(o):t}),"");return t.includes("?")?"".concat(t).concat(a?"&".concat(a):""):"".concat(t).concat(a?"?".concat(a):"")},queryToParse:function(e){var t={},n=e.split("?");return n.length>1&&(n=n[1].split("&")).forEach((function(e){var n=e.split("="),r=n[0],a=n[1];t[r]=a?decodeURIComponent(a):a})),t},compareTime:function(e,t){var n=e.replace(/-/g,"/"),r=t.replace(/-/g,"/"),a=new Date(n),o=new Date(r),i=0;return a.getTime()>o.getTime()?i=1:a.getTime()<o.getTime()?i=2:a.getTime()===o.getTime()&&(i=0),i}};module.exports=n;
},{isPage:false,isComponent:false,currentFile:'train/common/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/common/watch.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(e,t){for(var r=arguments.length,n=new Array(r>2?r-2:0),o=2;o<r;o++)n[o-2]=arguments[o];if("string"!=typeof t)throw new Error("key should be string");var u=e[t];Object.defineProperty(e,t,{get:function(){return u},set:function(e){u=e,setTimeout((function(){n.forEach((function(e){return e(u)}))}),0)}})};
},{isPage:false,isComponent:false,currentFile:'train/common/watch.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/common/withhold-sign.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.wxSignWithhold=exports.getSignUrl=void 0;var r=require("../../@babel/runtime/helpers/slicedToArray"),t=require("./request"),n=e(require("./storage")),i=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),u=getApp(),o=u.accountSDK;exports.wxSignWithhold=function(e){var r=e.isNeedSign,u=void 0===r||r,a=function(e){return Promise.resolve({status:e})};return t.trainNetWork.get("/qiangpiao/queryUserSignStatus",{userid:(o.getAuthInfoSync()||{}).userId,entrance:"",version_name:"",utm_medium:"",utm_source:""},{showLoading:u,extractData:!1}).then((function(e){return e&&e.data?a("SUCCESS"):u?(n.default.set("NEED_WITHHOLD_SIGN",1),i.navigateTo({url:"/train/pages/wechat-withhold/index?page_source=submit"}),null):a("PENDING")})).catch((function(e){return console.error(e.message),{type:"fail",msg:"系统异常，请稍候再试"}}))},exports.getSignUrl=function(){return new Promise((function(e,t){var n=i.getStorageSync("userInfo")||{};n.openId?e(n):Promise.all([o.silentLogin(),u.getUUID()]).then((function(t){var u=r(t,2),o=u[0],a=u[1];o&&o.openId&&(n.openId=o.openId,n.unionId=o.unionId),a&&(n.uuid=a),i.setStorageSync("userInfo",n),e(n)})).catch((function(e){console.log(e),t(e)}))})).then((function(e){var r=e.uuid,t=e.userId,n={};try{n=i.getSystemInfoSync()}catch(e){throw new Error("getSystemInfoSync 执行错误")}return{uuid:r,systemInfo:n,userid:t}})).then((function(e){var r,n=e.uuid,i=e.userid,u={app_id:"wxde8ac0a21135c07d",app:"weixin",platform:e.systemInfo.platform||"",uuid:n||"",fromMiniProgram:!0,userid:i,entrance:"",version_name:"",utm_medium:"",utm_source:""};return"/qiangpiao/querySignUrl",r=Object.assign({},u,{uuid:n,ua:"miniprogram"}),t.trainNetWork.get("/qiangpiao/querySignUrl",r,{extractData:!1})})).then((function(e){return e&&e.data&&JSON.parse(e.data)}))};
},{isPage:false,isComponent:false,currentFile:'train/common/withhold-sign.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/components/btn/native-button-behaviors.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports=Behavior({properties:{loading:Boolean,openType:String,appParameter:String,hoverStopPropagation:Boolean,hoverStartTime:{type:Number,value:20},hoverStayTime:{type:Number,value:70},lang:{type:String,value:"en"},sessionFrom:{type:String,value:""},sendMessageTitle:String,sendMessagePath:String,sendMessageImg:String,showMessageCard:String},methods:{bindgetuserinfo:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.detail,i=void 0===t?{}:t;this.triggerEvent("getuserinfo",i)},bindcontact:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.detail,i=void 0===t?{}:t;this.triggerEvent("contact",i)},bindgetphonenumber:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.detail,i=void 0===t?{}:t;this.triggerEvent("getphonenumber",i)},binderror:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.detail,i=void 0===t?{}:t;this.triggerEvent("error",i)}}});
},{isPage:false,isComponent:false,currentFile:'train/components/btn/native-button-behaviors.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/components/dialog/data.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={title:"",message:" ",selector:"#zan-dialog",buttonsShowVertical:!1,showConfirmButton:!0,confirmButtonText:"确定",confirmButtonColor:"#3CC51F",showCancelButton:!1,cancelButtonText:"取消",cancelButtonColor:"#333"};
},{isPage:false,isComponent:false,currentFile:'train/components/dialog/data.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/components/dialog/dialog.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./data");module.exports=function(e,o){var n=Object.assign({buttons:[]},t,e),r=o;if(!r){var s=getCurrentPages();r=s[s.length-1]}var c=r.selectComponent(n.selector);if(!c)return Promise.reject({type:"component error"});var u=n.buttons||[],i=!1;if(0===u.length){if(n.showConfirmButton&&u.push({type:"confirm",text:n.confirmButtonText,color:n.confirmButtonColor}),n.showCancelButton){var a={type:"cancel",text:n.cancelButtonText,color:n.cancelButtonColor};n.buttonsShowVertical?u.push(a):u.unshift(a)}}else i=!0;return new Promise((function(t,e){c.setData(Object.assign({},n,{buttons:u,showCustomBtns:i,key:String((new Date).getTime()),show:!0,promiseFunc:{resolve:t,reject:e}}))}))};
},{isPage:false,isComponent:false,currentFile:'train/components/dialog/dialog.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/config/ads.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../@babel/runtime/helpers/Objectvalues"),Object.defineProperty(exports,"__esModule",{value:!0}),exports.selectAdid=exports.ALL_ADIDS=exports.ADS=exports.ADIDS=void 0,require("../../@babel/runtime/helpers/Objectvalues");var e=exports.ALL_ADIDS={production:{INDEX_POPUP:"7002051",INDEX_SIDEBAR:"7002050",INDEX_BANNER:"7002049",ACCELERATOR_SHARE_BANNER:"7002053",JIZAN_BANNER:"7002056"},staging:{INDEX_POPUP:"4002050",INDEX_SIDEBAR:"4002049",INDEX_BANNER:"4002048",ACCELERATOR_SHARE_BANNER:"4002052",JIZAN_BANNER:"4002052"},development:{INDEX_POPUP:"4002033",INDEX_SIDEBAR:"4002032",INDEX_BANNER:"4002034",ACCELERATOR_SHARE_BANNER:"4002035",JIZAN_BANNER:"4002035"}},A=exports.ADS=e.production;exports.ADIDS=Object.values(e.production),exports.selectAdid=function(e){return e.map((function(e){return A[e]}))};
},{isPage:false,isComponent:false,currentFile:'train/config/ads.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/config/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getApiEnv=exports.default=exports.UTM_CAMPAIGN=exports.TRAIN_SOURCE=exports.TRAIN_BUSINESS_LINE=void 0;var e=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),t="undefined"!=typeof mmp,p=e.getSystemInfoSync(),r=t&&"nova"===p.app.toLocaleLowerCase(),o=t&&"group"===p.app.toLocaleLowerCase(),i=/iOS\s/.test(p.system||""),n=exports.getApiEnv=function(){if(t)return"production";var p=e.getStorageSync("$apiPoxyInfo$");return p&&p.env||"production"},s=(exports.TRAIN_SOURCE=t?"dianping@wap":"miniprogram@wap",exports.UTM_CAMPAIGN=t?"dianping":"group_wxapp",exports.TRAIN_BUSINESS_LINE=1,Object.freeze({isMMP:t,isDP:r,isMeituan:o,isIOS:i,get env(){return n()}}));exports.default=s;
},{isPage:false,isComponent:false,currentFile:'train/config/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/npm/@hfe/utils/lib/check.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",u={phone:/^0?1[0-9]{10}$/,chinese:/^[a-zA-Z\u4E00-\u9FA5][a-zA-Z\u4E00-\u9FA5.·\s]{0,28}[a-zA-Z\u4E00-\u9FA5]$/,email:/^(\w)+(\.\w+)*@(\w)+((\.\w+)+)$/,password:/((?=.*[0-9])(?=.*[A-z]))|((?=.*[A-z])(?=.*[^A-z0-9]))|((?=.*[0-9])(?=.*[^A-z0-9]))^.{6,20}$/},s=u[t];return!!s&&s.test(e)};
},{isPage:false,isComponent:false,currentFile:'train/npm/@hfe/utils/lib/check.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/pages/buy/buy-api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t,e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../common/request"),a=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),o={getTrainInfo:function(){var t=a.getStorageSync("/train/current-trip"),e=a.getStorageSync("/train/current-search");return{seats:t.seats||[],can_buy_now:t.can_buy_now,f_canDiscount:(t.seats||[]).filter((function(t){return t.discount_list&&t.discount_list.length>0})).length>0,trainInfo:{start_date:e.start_date,from_station_telecode:e.from_station_telecode,day_diff:t.day_diff,from_station_name:e.from_station_name,to_station_telecode:e.to_station_telecode,start_time:t.start_time,train_code:t.train_code,arrive_time:t.arrive_time,run_time:t.run_time,to_station_name:e.to_station_name,train_no:t.train_no,start_date_time:t.startDateTime}}},submitOrder:function(t){return n.trainNetWork.post("/trainorder/submitorder",t,{showBusinessError:!1,extractData:!1}).catch((function(){}))},getExtendInfo:function(t){return n.trainNetWork.post("/active/submitOrder/extendInfo",t,{showBusinessError:!1,showLoading:!1,query:{sourceType:"submitOrder"}}).catch((function(){}))},decryptWxPhoneNumber:function(t){return n.trainNetWork.post("/wechat/decryptWechatMobilePhoneNumber",t)},logout12306:(t=r(e().mark((function t(){var r;return e().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,n.trainNetWork.post("/account12306/unbind",{isNative:!1});case 2:return r=t.sent,t.abrupt("return",r);case 4:case"end":return t.stop()}}),t)}))),function(){return t.apply(this,arguments)})};exports.default=o;
},{isPage:false,isComponent:false,currentFile:'train/pages/buy/buy-api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/pages/buy/js/msgConfig.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;exports.default={301:"此优惠券不可用，请重新提交订单"};
},{isPage:false,isComponent:false,currentFile:'train/pages/buy/js/msgConfig.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/pages/buy/js/passenger-api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=e(require("./passenger-utils")),r=e(require("./passenger-config")),n=require("./passenger-types"),s=require("../../../common/request"),a=e(require("../../../common/storage")),u=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),o=r.default.getConfig(n.AGENTS),i=function(e){return!1===e},g={getPassengers:function(){return s.trainNetWork.get("/passenger/getpassenger",{}).then((function(e){return t.default.convertPassengerByAGENTS(e&&e.list||[])}))},get12306Passengers:function(e){return s.trainNetWork.post("/account12306/getpassenger?account12306=".concat(e),{account12306:e,needAgentPassenger:!1}).then((function(e){return e.list||[]}))},addPassenger:function(e,t){var r=(u.getStorageSync(o.store.selected)||[]).filter((function(e){return"儿童"!==e.passenger_type_name}));return s.trainNetWork.post("/passenger/savepassenger",e,{extractData:!1}).then((function(n){return!n.status&&i(t)&&(e.is_validate=!0,r.push(e),a.default.set(o.store.selected,r)),n}))},addPassenger12306:function(e){return s.trainNetWork.post("/passenger12306/addPassenger",e,{extractData:!1,showBusinessError:!1}).then((function(e){return e}))},updatePassenger:function(e){return s.trainNetWork.post("/passenger/updatepassenger",e,{extractData:!1}).then((function(e){return e}))},updatePassenger12306:function(e){var t=!(arguments.length>1&&void 0!==arguments[1])||arguments[1],r=(u.getStorageSync(o.store.selected)||[]).filter((function(e){return"儿童"!==e.passenger_type_name}));return s.trainNetWork.post("/passenger12306/updatepassenger",e,{extractData:!1,showBusinessError:!1}).then((function(n){return!n.status&&i(t)&&(e.is_validate=!0,r.some((function(t){return t.passenger_id_no===e.passenger_id_no}))||(r.push(e),a.default.set(o.store.selected,r))),n}))},delPassenger:function(e){var r=(u.getStorageSync(o.store.selected)||[]).filter((function(e){return"儿童"!==e.passenger_type_name}));return s.trainNetWork.post("/passenger/delpassenger",e,{extractData:!1}).then((function(n){return r=t.default.removePassegerById(r,e.passenger_id_no),a.default.set(o.store.selected,r),n}))},delPassenger12306:function(e){return s.trainNetWork.post("/passenger12306/deletePassenger",e,{extractData:!1}).then((function(e){return e}))}};exports.default=g;
},{isPage:false,isComponent:false,currentFile:'train/pages/buy/js/passenger-api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/pages/buy/js/passenger-config.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.storeKey=exports.default=void 0;var e=require("./passenger-types"),s={typeName:"代理商成人",api:{get:"/uts/train/passenger/getpassenger",add:"/uts/train/passenger/savepassenger",del:"/uts/train/passenger/delpassenger",edit:"/uts/train/passenger/updatepassenger"},store:{selected:"/train/passengers/agents",edited:"/train/passengers/agents/edited"},switch:{isHasChild:!0,isStudent:!1,isHasFresh:!1},logs:{}};exports.storeKey=s.store,exports.default={getConfig:function(t){var r={};switch(t){case e.AGENTS:default:r=s}return r}};
},{isPage:false,isComponent:false,currentFile:'train/pages/buy/js/passenger-config.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/pages/buy/js/passenger-selected.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("../../../../@babel/runtime/helpers/objectWithoutProperties"),s=require("../../../../@babel/runtime/helpers/objectSpread2"),a=require("./passenger-types"),n=e(require("./passenger-config")),r=e(require("./passenger-utils")),i=e(require("../../../common/lx")),o=require("../../../common/navigate"),d=e(require("../../../common/storage")),u=["passenger_id_no_decode"],c=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0});exports.default={getInitPassenger:function(){var e=this.data.passenger;return e.passengerConfig=n.default.getConfig(e.passengerType),s(s({},e),{},{selectedPassengers:e&&e.selectedPassengers})},addAdultHandler:function(){var e=this;i.default.moduleClick("b_nazuhhtw");var a=this.data,n=a.passenger,c=a.currentSeat,l=a.isStudent,g=a.studentSeat,p=void 0===g?[]:g,f=a.trainInfo,_=a.selectNormalSeatCount,h=a.customeSeatList,m=f.trainInfo||{},v=m.from_station_name,P=void 0===v?"":v,S=m.to_station_name,y=void 0===S?"":S,C=(c||{}).seat_type_name,D=void 0===C?"":C,b=n.selectedPassengers||[],q=p.indexOf(D)<0;b=b.map((function(e){var a=e||{},n=(a.passenger_id_no_decode,t(a,u));return s({},n)}));var L={isStudentProcess:l,isNotStudentDiscountSeat:q,stationName:"".concat(P,"-").concat(y),selectedPassengerList:b,isPaper:this.data.isPaper};(0,o.goToPagePassengerList)(L).then((function(t){var a=t.data,i=a.selectedPassengerList,o=void 0===i?[]:i,u=a.isPaper,l=e.formatPassenger(o),g=r.default.getPayDetail(l,c),p=h,f=_;return l.length<_&&(f=0,p=p.map((function(e){return s(s({},e),{},{count:0})}))),e.setData({passenger:Object.assign(n,{selectedPassengers:l}),payDetail:Object.assign(e.data.payDetail,g),isPaper:u,customeSeatList:p,selectNormalSeatCount:f}),d.default.set(n.passengerConfig.store.selected,l),e.initData(),l}))},idNoEncryptShow:function(e){var t=4,s=3,a=e.replace(/\s+/g,"");return a.length<18&&(t=2,s=2),a.split("").map((function(e,n){return n>=t&&n<a.length-s?18!==a.length||5!==n&&13!==n?"*":"* ":e})).join("")},delPassengerHandler:function(e){var t=this,s=e.detail.index,a=this.data.passenger.selectedPassengers[s];c.showActionSheet({itemList:[a.passenger_name+": "+a.passenger_id_no,"移除当前乘车人"],success:function(e){1===e.tapIndex&&t.validateChild(a,(function(){t.delPassenger(s)}))&&t.delPassenger(s)},fail:function(){return!1}})},delPassenger:function(e){var t=this.data,n=t.selectNormalSeatCount,i=t.customeSeatList,o=this.data.passenger,u=(o||{}).selectedPassengers,c=void 0===u?[]:u,l=[],g=c[e];if(g){var p=i,f=n,_=(g||{}).passenger_type;(void 0===_?"":_)===a.CHILD_TYPE?(c.splice(e,1),l=c):c.forEach((function(e){e&&e.passenger_id_no&&e.passenger_id_no!==(g&&g.passenger_id_no||"")&&l.push(e)})),l.length<n&&(f=0,p=p.map((function(e){return s(s({},e),{},{count:0})})));var h=r.default.getPayDetail(c,this.data.currentSeat);this.setData({passenger:s(s({},o),{},{selectedPassengers:l}),payDetail:Object.assign(this.data.payDetail,h),orderPrice:h.totalPrice-this.data.orderCoupon.promotion_money,selectNormalSeatCount:f,customeSeatList:p}),d.default.set(o.passengerConfig.store.selected,l),this.initData()}},validateChild:function(e,t){var s=this.data.passenger;if(s.passengerConfig.switch.isHasChild){var n=!1;if(s.selectedPassengers.forEach((function(t){t.passenger_type===a.CHILD_TYPE&&t.passenger_id_no===e.passenger_id_no&&(n=!0)})),n&&e.passenger_type!==a.CHILD_TYPE)return c.showModal({title:"提示",content:"将同时删除同行的儿童乘车人",success:function(e){return e.confirm?(t(),!1):(e.cancel,!1)}}),!1}return!0},formatPassenger:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];if(0===t.length)return t;var n=t.map((function(t){var n=t.passenger_type===a.STUDENT_TYPE&&!t.isStudentToAdult;return n&&i.default.moduleView("b_traffic_r4fgfvdo_mv"),s(s({},t),{},{passenger_id_no_decode:e.idNoEncryptShow(t.passenger_id_no),isShowStudentExplain:n})}));return n}};
},{isPage:false,isComponent:false,currentFile:'train/pages/buy/js/passenger-selected.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/pages/buy/js/passenger-types.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.STUDENT_TYPE=exports.CHILD_TYPE=exports.AGENTS=exports.ADULT_TYPE=void 0;exports.AGENTS="AGENTS",exports.ADULT_TYPE="1",exports.STUDENT_TYPE="2",exports.CHILD_TYPE="3";
},{isPage:false,isComponent:false,currentFile:'train/pages/buy/js/passenger-types.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/pages/buy/js/passenger-utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("./passenger-types"),s={convertPassengerByAGENTS:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],s=[];return e.forEach((function(e){e.is_validate="0"===e.state,e.passenger_type!==t.CHILD_TYPE&&e.passenger_type!==t.STUDENT_TYPE&&s.push(e)})),s},getIndexsInPassengersById:function(e,t){var s=[];return e.forEach((function(e,a){t===e.passenger_id_no&&s.push(a)})),s},removePassegerById:function(e,t){var s=this.getIndexsInPassengersById(e,t);return s.length>0&&e.splice(s[0],1),e},getPayDetail:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],s=arguments.length>1?arguments[1]:void 0,a=arguments.length>2?arguments[2]:void 0,r=0,n=0,i=0,p=0,c={},u={},o={},_=a||{},d=_.railwayTicketServiceFee,l=_.selectSeatFee;return e.forEach((function(e){switch(e.passenger_type){case t.STUDENT_TYPE:i+=1,p+=s.studentPrice;break;case t.CHILD_TYPE:n+=1,p+=s.seat_price;break;case t.ADULT_TYPE:default:r+=1,p+=s.seat_price}})),r>0&&(c[s.seat_price]={typeName:s.seat_type_name,num:r,price:s.seat_price}),n>0&&(u[s.seat_price]={typeName:s.seat_type_name,num:n,price:s.seat_price}),i>0&&(o[s.seat_price]={typeName:s.seat_type_name,num:i,price:s.studentPrice}),{adults:c,childs:u,students:o,basePrice:p,totalPrice:p+d+l}},isStudentToAdultFunc:function(s,a){var r=a.passenger,n=a.trainInfo,i=(r||{}).selectedPassengers,p=void 0===i?[]:i,c=(n||{}).seats,u=void 0===c?[]:c;return u=u.map((function(t){return t.seat_type_name===s.seat_type_name?e(e({},t),{},{isShowHasSShowupportStudentModal:!0}):t})),r.selectedPassengers=p.map((function(s){var a=(s||{}).passenger_type;return a===t.STUDENT_TYPE?e(e({},s),{},{passenger_type:"1",passenger_type_name:"成人",isStudentToAdult:a===t.STUDENT_TYPE}):s})),{passenger:r,trainInfo:e(e({},n),{},{seats:u})}}};exports.default=s;
},{isPage:false,isComponent:false,currentFile:'train/pages/buy/js/passenger-utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/pages/buy/js/seat-opt-normal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("../../../../@babel/runtime/helpers/objectSpread2"),a=e(require("./select-seat-utils")),s=require("./passenger-types"),n=e(require("./passenger-utils")),r=e(require("../../../components/dialog/dialog")),i=e(require("../../../common/lx"));exports.default={addSelectSeatHandler:function(e){var l=this,o=e.detail||{},u=o.id,c=o.name,d=this.data||{},f=d.passenger,p=d.customeSeatList,m=void 0===p?[]:p,g=d.studentToPaperInterceptPop,S=void 0===g?"":g,v=d.currentSeat,b=d.payDetail,_=(f||{}).selectedPassengers,h=void 0===_?[]:_;return a.default.isCanClickPlus(h,m)?(i.default.moduleClick("b_traffic_wmw7ms4g_mc",{check_status:1,seat_type:c}),h.some((function(e){return e.passenger_type===s.STUDENT_TYPE}))?(i.default.moduleView("b_traffic_q1301ezu_mv"),(0,r.default)({title:"",message:S,showCancelButton:!0,selector:"#zan-dialog",messageAlign:"center",buttons:[{text:"暂不选座",type:"cancel"},{text:"购买成人票",color:"#F24E4C",type:"navigator",target:"self"}]},this).then((function(e){var a="b_traffic_t6qq2m2q_mc";if("navigator"===e.type){a="b_traffic_070oxtu1_mc";var s=n.default.isStudentToAdultFunc(v,l.data),r=s.passenger&&s.passenger.selectedPassengers,o=n.default.getPayDetail(r,v,b);l.setData(t(t({},s),{},{payDetail:Object.assign(b,o),isShowTrainSeats:!1})),l.addSelectSeat(u,l.data)}i.default.moduleClick(a)})),null):void this.addSelectSeat(u,this.data)):null},addSelectSeat:function(e,s){var n=s||{},r=n.customeSeatList,i=void 0===r?[]:r,l=n.selectNormalSeatCount,o=n.orderCoupon,u=n.passenger,c=n.normalSelectInfo,d=(u||{}).selectedPassengers,f=void 0===d?[]:d,p=(o||{}).promotion_money,m=void 0===p?0:p,g=i.map((function(a){return a.id===e?t(t({},a),{},{count:a.count+1}):a})),S=a.default.getPaperFee(this.data,g,l+1),v=a.default.isCanClickPlus(f,g)?"https://p0.meituan.net/travelcube/5e9aea8fb19fd3cee029e62f821b970a193.png":"https://p1.meituan.net/travelcube/64483b8935aefb01397633f376346f19193.png";this.setData({selectNormalSeatCount:l+1,customeSeatList:g,payDetail:S,orderPrice:S.totalPrice-m,normalSelectInfo:t(t({},c),{},{plusIcon:v})})},minusSelectSeatHandler:function(e){var s=e.detail||{},n=s.id,r=s.count,l=void 0===r?0:r,o=s.name,u=this.data||{},c=u.customeSeatList,d=void 0===c?[]:c,f=u.selectNormalSeatCount,p=u.orderCoupon,m=u.agreementStatus,g=u.passenger,S=u.normalSelectInfo,v=(g||{}).selectedPassengers,b=void 0===v?[]:v,_=(p||{}).promotion_money,h=void 0===_?0:_,C=f-1,P=m;if(0===l)return null;i.default.moduleClick("b_traffic_wmw7ms4g_mc",{check_status:0,seat_type:o});var y=d.map((function(e){var a=e.count-1;return e.id===n?t(t({},e),{},{count:a<0?0:a}):e})),q=a.default.getPaperFee(this.data,y,C),D=a.default.isCDG(this.data),k=a.default.isCanClickPlus(b,y)?"https://p0.meituan.net/travelcube/5e9aea8fb19fd3cee029e62f821b970a193.png":"https://p1.meituan.net/travelcube/64483b8935aefb01397633f376346f19193.png";return C<=0&&!D&&(P=!1),this.setData({selectNormalSeatCount:C<0?0:C,customeSeatList:y,payDetail:q,orderPrice:q.totalPrice-h,agreementStatus:P,normalSelectInfo:t(t({},S),{},{plusIcon:k})}),y},hangeAgreementStatuHandler:function(e){var t=e.detail;this.setData({agreementStatus:t})}};
},{isPage:false,isComponent:false,currentFile:'train/pages/buy/js/seat-opt-normal.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/pages/buy/js/select-seat-utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("../../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../../@babel/runtime/helpers/createForOfIteratorHelper"),n=e(require("../../../common/utils")),a={isSleep:function(e){return!!["软卧","硬卧","高级软卧","动卧","一等卧","二等卧","高级动卧","包厢硬卧"].find((function(t){return e&&e.seat_type_name===t}))},isCDG:function(e){var t=e||{},r=t.currentSeat,n=t.trainInfo,i=((void 0===n?{}:n).trainInfo||{}).train_code,c=a.isSleep(r);if(i.length<1)return!1;if(i.trim().length<1)return!1;var u=i.charAt(0).toUpperCase();return["C","D","G"].indexOf(u)>-1&&!c},isCanClickPlus:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];if(!e||Array.isArray(e)&&0===e.length||!t||Array.isArray(t)&&0===t.length)return!1;var r=0;return t.forEach((function(e){r+=e.count})),r<e.length},resetSeatOpt:function(e,t){var n=[];if(!e||!e.length)return null;var a,i=r(e);try{for(i.s();!(a=i.n()).done;){var c=a.value,u={name:c.name,id:c.id,tag:c.tag,count:0,price:0},o=this.addSeatOptPrice(u,t);n.push(o)}}catch(e){i.e(e)}finally{i.f()}return n},addSeatOptPrice:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],r=e;if(!(r&&t.length>0))return r;var n=this.getPaperElectricPurchaseByID(r.id,t);return n&&(r.price=n.purchasePriceNew||0,r.seatTypeName=n.seatTypeName||"",r.seatTypeCode=n.seatRes||0),r},getPaperElectricPurchaseByID:function(e,t){return!e||!t||t.length<1?null:t.find((function(t){return t&&t.seatTypeCode===e}))},getPaperFee:function(e){var r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:0,a=e||{},i=a.isPaper,c=a.payDetail,u=a.passenger,o=a.normalSelectInfo,s=o||{},l=s.paperTicketPurchasingPrice,f=void 0===l?0:l,p=u||{},d=p.selectedPassengers,h=void 0===d?[]:d,v=c||{},g=v.basePrice,S=[],P=0,y=0,m=[4,5,6];n<=0&&i&&h.length>0&&(P=f*h.length,S.push({title:"代购费",price:f,count:h.length})),n>0&&(r.forEach((function(e){var t=e||{},r=t.price,n=void 0===r?0:r,a=t.count,i=void 0===a?0:a;y+=n*i,i>0&&S.push({title:e.seatTypeName,price:e.price,count:i})})),S=S.reduce((function(e,t){if(t&&t.count>0){if(m.indexOf(t.seatTypeCode)>-1)return e.concat(t);var r=e.findIndex((function(e){return e&&e.price===t.price&&e.title===t.title}));if(-1===r)return e.concat(t);e[r].count+=t.count}return e}),[]));var I=g+y+P;return t(t({},c),{},{railwayTicketServiceFee:P,selectSeatFee:y,totalPrice:I,seriveFeeList:S})},isContainStar:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=e.filter((function(e){var t=(e||{}).passenger_id_no;return(void 0===t?"":t).indexOf("*")>-1}));return t},isInXminutes:function(e,t){if(!e||!t||t<=0)return!1;return(e instanceof Date?e:n.default.getDateFromString(e)).getTime()-Date.now()<60*t*1e3},getPaperElectricCostList:function(e){var r=(e||{}).paperInfoPurchaseList,n=void 0===r?[]:r,i=a.selectedPaperElectricSeatInfo(e);if(!i||0===i.length)return null;var c=[4,5,6],u=t(t({},a.getPaperElectricPurchaseByID(8,n)),{},{count:0}),o=[9],s=t(t({},a.getPaperElectricPurchaseByID(9,n)),{},{count:0}),l=i.reduce((function(e,t){return c.indexOf(t.seatTypeCode)>-1&&t.count>0?e.concat(t):(o.indexOf(t.seatTypeCode)>-1&&t.count>0?s.count+=t.count:t.count>0&&(u.count+=t.count),e)}),[]);return u.count>0&&l.push(u),s.count>0&&l.push(s),l},selectedPaperElectricSeatInfo:function(e){var t=(e.passenger||{}).selectedPassengers,r=void 0===t?[]:t,n=a.isCDG(e);return r.length<1?[]:n?a.highSpeedElectricSeatInfo(e):a.normalElectricSeatInfo(e)},highSpeedElectricSeatInfo:function(e){var r=e.paperInfoPurchaseList,n=e.selectSeatArr,i=(void 0===n?[]:n).length,c=[];if(i>0){var u=t(t({},a.getPaperElectricPurchaseByID(9,r)),{},{count:i});return c.push(u),c}return[]},normalElectricSeatInfo:function(e){var n=e.paperInfoPurchaseList,i=e.customeSeatList,c=[];if(!e.displayCustomSeat)return c;if(a.getSeatCnt(i)>0){var u,o=r(i);try{for(o.s();!(u=o.n()).done;){var s=u.value;if(s){var l=s.count,f=a.getPaperElectricPurchaseByID(s.id,n),p=t(t({},f),{},{count:l});c.push(p)}}}catch(e){o.e(e)}finally{o.f()}}return c.filter((function(e){return e.count>0}))},getSeatSelectResultString:function(e){var t=e.customeSeatList,r=e.selectSeatArr,n=void 0===r?[]:r;return a.isCDG(e)?n.join(""):a.getNormalSeatSelectResult(t)},getNormalSeatSelectResult:function(e){var t=[];if(!e)return[];var n,a=r(e);try{for(a.s();!(n=a.n()).done;){var i=n.value;i&&i.count>0&&i.name&&i.name.length>0&&t.push("".concat(i.count).concat(i.name))}}catch(e){a.e(e)}finally{a.f()}return t.join("")},getSeatCnt:function(e){var t=0;if(e&&e.length>0){var n,a=r(e);try{for(a.s();!(n=a.n()).done;){t+=n.value.count}}catch(e){a.e(e)}finally{a.f()}}return t},getSeatOptType:function(e){var t=e||{},r=t.passenger,n=t.isPaperStatus,a=(r||{}).selectedPassengers;return(void 0===a?[]:a).length<=5||!n?1:2}};exports.default=a;
},{isPage:false,isComponent:false,currentFile:'train/pages/buy/js/select-seat-utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/pages/buy/js/train-extendInfo.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../@babel/runtime/helpers/toConsumableArray"),a=require("../../../../@babel/runtime/helpers/createForOfIteratorHelper"),s=t(require("../buy-api")),i=t(require("../../../common/watch")),n=t(require("../../../common/utils"));exports.default={data:{isShowTrainDiscount:!1,discountList:[],usableDiscountList:[],optimalDiscount:{},userSelectedDiscount:{},selectedDiscount:{}},onLoad:function(){(0,i.default)(this.data.passenger,"selectedPassengers",this.getExtendInfo),(0,i.default)(this.data,"selectedDiscount",this.computedOrderPrice)},getExtendInfo:function(){var t=this;try{var i=this.data.passenger&&this.data.passenger.selectedPassengers||[];if(0===i.length)return this.setData({discountList:[]},this.computeUsableDiscount);var n=i.map((function(t){return{is12306AccountOwner:!1,passengerIdNo:t.passenger_id_no,passengerIdTypeCode:t.passenger_id_type_code,passengerIdTypeName:t.passenger_id_type_name,passengerName:t.passenger_name,passengerType:t.passenger_type,passengerTypeName:t.passenger_type_name}})),r=new Date("".concat(this.data.trainInfo.trainInfo.start_date," ").concat(this.data.trainInfo.trainInfo.start_time)).getTime(),o=Object.assign({},{passengerInfoList:n,startTime:r},{toStationTelecode:this.data.trainInfo.trainInfo.to_station_telecode||"",fromStationTelecode:this.data.trainInfo.trainInfo.from_station_telecode||"",orderId:this.data.orderId||"",grab:!1,account12306:"",student:!1,ticketPrice:100*this.data.currentSeat.seat_price||0,consumePrice:0,purchaseChannelFromDetailPage:2});return s.default.getExtendInfo(o).then((function(s){if(!s)return null;var i,n=s.discountList||[],r=[],o=a(n);try{var c=function(){var t=i.value,a=t.iconColor,s=t.iconText,n=t.title,o=t.type,c=t.list.map((function(t){return Object.assign({},t,{iconColor:a,iconText:s,discountTitle:n,type:o})}));r.push.apply(r,e(c))};for(o.s();!(i=o.n()).done;)c()}catch(t){o.e(t)}finally{o.f()}return t.setData({discountList:r},t.computeUsableDiscount)}))}catch(t){}},computeUsableDiscount:function(){var t=(this.data.discountList||[]).filter((function(t){return t}));this.setData({usableDiscountList:t},this.computeOptimalDiscount)},computeOptimalDiscount:function(){var t=this.data.usableDiscountList.filter((function(t){return!0===t.optimal}))[0]||{};this.setData({optimalDiscount:t,userSelectedDiscount:t,selectedDiscount:t})},computedOrderPrice:function(){try{var t=this.data.selectedDiscount,e=(t.reducedPrice||0)/100,a=this.data.payDetail,s=n.default.formatFloat(a.totalPrice-e),i={is_promotion:Boolean(t.activityId),promotion_title:t.discountTitle,promotion_money:e};this.setData({orderCoupon:i,orderPrice:s>0?s:0})}catch(t){}},refreshExtendInfo:function(t){var e=t.detail;this.setData(Object.assign(this.data,e))}};
},{isPage:false,isComponent:false,currentFile:'train/pages/buy/js/train-extendInfo.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/pages/buy/js/train-seats.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../common/navigate"),n=t(require("../../../components/dialog/dialog")),s=t(require("../../../common/lx")),i=t(require("./passenger-utils")),o=require("./passenger-types");exports.default={trainSeatsHandler:function(){this.data.isShowTrainSeats||s.default.moduleClick("b_4hnqo8hw"),this.setData({isShowTrainSeats:!this.data.isShowTrainSeats})},selectSeatHandler:function(t){var a=this,r=t.detail,d=this.data,u=d.notSupportStudentSeatWindowTitle,l=void 0===u?"":u,p=d.notSupportStudentSeatWindowContent,S=void 0===p?"":p,c=d.isStudent,g=(d.passenger||{}).selectedPassengers,h=(void 0===g?[]:g).some((function(t){return t.passenger_type===o.STUDENT_TYPE})),m=r&&r.isSupportStudent&&c;if(r&&r.seat_yupiao>0)return s.default.moduleClick("b_4hnqo8hw",{tips_type:m}),r.isShowHasSShowupportStudentModal||r.isSupportStudent||!c&&!h?(this.setData({currentSeat:r,isShowTrainSeats:!1,isFirstTime:!0}),void this.getSubmitOrder(!0)):void(0,n.default)({title:l,message:S,showCancelButton:!0,selector:"#zan-dialog",messageAlign:"center",buttons:[{text:"取消",type:"cancel"},{text:"购买成人票",color:"#F24E4C",type:"navigator",target:"self"}]},this).then((function(t){if("navigator"===t.type){var n=i.default.isStudentToAdultFunc(r,a.data);a.setData(e(e({},n),{},{currentSeat:r,isShowTrainSeats:!1,isFirstTime:!0})),a.initData()}}));this.data.qiangpiaoStatus&&(s.default.moduleView("b_qqhv3747"),(0,n.default)({title:"提示",message:"该座席已无票，进行抢票",showCancelButton:!0,selector:"#zan-dialog",buttons:[{text:"取消",type:"cancel"},{text:"去抢票",color:"#F24E4C",type:"navigator",target:"self"}]},this).then((function(t){"navigator"===t.type&&a.goGrabTicketPageIndex({seatTypeName:r.seat_type_name})})))},goGrabTicketPageIndex:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.seatTypeName,n=void 0===e?this.data.currentSeat.seat_type_name:e,s=this.data.trainInfo.trainInfo;return(0,a.goToPageGrabIndex)({fromName:s.from_station_name,fromStationTelecode:s.from_station_telecode,toName:s.to_station_name,toStationTelecode:s.to_station_telecode,startDates:s.start_date,trainCode:s.train_code,seatType:n,isStudent:this.data.isStudent})},isStudentToAdultFunc:function(t){var a=this.data,n=a.passenger,s=a.trainInfo,i=(n||{}).selectedPassengers,r=void 0===i?[]:i,d=(s||{}).seats,u=void 0===d?[]:d;u=u.map((function(a){return a.seat_type_name===t.seat_type_name?e(e({},a),{},{isShowHasSShowupportStudentModal:!0}):a})),n.selectedPassengers=r.map((function(t){var a=(t||{}).passenger_type;return a===o.STUDENT_TYPE?e(e({},t),{},{passenger_type:o.ADULT_TYPE,passenger_type_name:"成人",isStudentToAdult:a===o.STUDENT_TYPE}):t})),this.setData({passenger:n,trainInfo:e(e({},s),{},{seats:u})})}};
},{isPage:false,isComponent:false,currentFile:'train/pages/buy/js/train-seats.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/pages/calendar/date-format.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports=function(e,t){var g=e;"string"==typeof g&&(g=parseInt(g));var r=new Date(g),n={"m+":r.getMonth()+1,"d+":r.getDate()},p=t;for(var s in/(y+)/.test(p)&&(p=p.replace(RegExp.$1,String(r.getFullYear()).substr(4-RegExp.$1.length))),/(e+)/.test(p)&&(p=p.replace(RegExp.$1,(RegExp.$1.length>1?RegExp.$1.length>2?"星期":"周":"")+{0:"日",1:"一",2:"二",3:"三",4:"四",5:"五",6:"六"}[String(r.getDay())])),n)new RegExp("("+s+")").test(p)&&(p=p.replace(RegExp.$1,1===RegExp.$1.length?n[s]:("00"+n[s]).substr(String(n[s]).length)));return p};
},{isPage:false,isComponent:false,currentFile:'train/pages/calendar/date-format.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/pages/calendar/lunarUtil.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,r,t;e=[[0,"0212","0313","0412","0512","0610","0710","0808","0907","1006","1105","1204","1303"],[0,"0201","0303","0401","0501","0530","0629","0729","0827","0926","1025","1124","1223"],[2,"0122","0220","0322","0420","0519","0618","0718","0816","0915","1015","1113","1213","1311"],[0,"0210","0310","0409","0508","0606","0706","0804","0903","1003","1101","1201","1231"],[6,"0129","0228","0329","0428","0527","0625","0725","0823","0922","1021","1120","1220","1319"],[0,"0217","0319","0417","0517","0615","0714","0813","0911","1010","1109","1209","1308"],[0,"0206","0308","0407","0506","0605","0704","0802","0901","0930","1029","1128","1228"],[5,"0126","0225","0326","0425","0524","0623","0722","0820","0919","1018","1116","1216","1315"],[0,"0213","0315","0414","0513","0612","0711","0810","0908","1008","1106","1205","1304"],[0,"0203","0304","0403","0502","0601","0701","0730","0829","0927","1027","1125","1225"],[3,"0123","0221","0323","0422","0521","0620","0719","0818","0917","1016","1115","1214","1313"],[0,"0211","0312","0410","0509","0608","0707","0806","0905","1004","1103","1203","1301"],[7,"0131","0301","0331","0429","0528","0627","0726","0825","0923","1023","1122","1222","1320"],[0,"0219","0320","0419","0518","0616","0716","0814","0913","1012","1111","1211","1309"],[0,"0208","0310","0408","0508","0606","0705","0804","0902","1001","1031","1130","1229"],[6,"0128","0227","0328","0426","0526","0624","0723","0822","0920","1019","1118","1217","1316"],[0,"0215","0317","0416","0515","0614","0713","0811","0910","1009","1107","1207","1305"],[0,"0204","0306","0405","0504","0603","0702","0801","0830","0929","1028","1126","1226"],[5,"0124","0223","0325","0423","0523","0622","0721","0820","0918","1018","1116","1216","1314"],[0,"0212","0313","0411","0511","0610","0709","0808","0906","1006","1105","1204","1303"],[0,"0201","0302","0401","0430","0530","0628","0728","0827","0925","1025","1124","1223"],[2,"0122","0220","0322","0420","0519","0618","0717","0816","0914","1014","1113","1212","1311"],[0,"0210","0311","0410","0509","0607","0707","0805","0903","1003","1102","1201","1231"],[7,"0130","0229","0329","0428","0527","0625","0725","0823","0921","1021","1119","1219","1318"],[0,"0217","0319","0417","0517","0615","0714","0813","0911","1010","1109","1208","1307"],[0,"0206","0308","0406","0506","0604","0704","0802","0901","0930","1029","1128","1227"],[5,"0126","0225","0326","0425","0525","0623","0723","0821","0920","1019","1117","1217","1315"],[0,"0214","0314","0413","0513","0611","0711","0810","0908","1008","1106","1205","1304"],[0,"0202","0304","0402","0502","0531","0630","0730","0828","0927","1027","1125","1225"],[3,"0123","0221","0323","0421","0521","0619","0719","0817","0916","1016","1114","1214","1313"],[0,"0211","0313","0411","0510","0609","0708","0806","0905","1005","1103","1203","1302"],[8,"0201","0301","0331","0429","0528","0627","0726","0824","0923","1022","1121","1221","1320"]],t=function(r,t,a,n,u){var o=e[t];if(!o)return!1;for(var l,h,s,c=r.getFullYear(),i=r.getMonth()+1,m=r.getDate(),M=c,f=o.length-1;f>0;f--){l=f;var g=Number(o[f].substring(0,2)),p=Number(o[f].substring(2,4));if(h=(s=u&&g>12?g-12:g)<i||s==i&&p<=m||(g<=a||g>=n)&&u,12==s&&s>i&&1==f&&(h=!0,c--),h)break}return!!h&&(u&&12==g&&(c-=1),{year:c,month:s,day:p,lunarYear:M=u?M-1:M,lunarMonth:l,leapMonth:o[0]})},(r={}).solarToLunar=function(a,n){var u=a.getFullYear()-2021;if(u<0||u>=e.length)throw new Error("Specified date range is invalid.");var o=t(a,u,0,13,!1);if(!(o=o||t(a,u-1,12,99,!0)))return!1;var l=function(e,r,t){var a=e.getTime()-r.getTime();switch(t){case"y":return parseInt(e.getFullYear()-r.getFullYear());case"M":return parseInt(12*(e.getFullYear()-r.getFullYear())+(e.getMonth()-r.getMonth()));case"d":return Math.ceil(a/1e3/60/60/24);case"w":return Math.floor(a/1e3/60/60/24/7);case"h":return Math.floor(a/1e3/60/60);case"m":return Math.floor(a/1e3/60);case"s":return Math.floor(a/1e3);case"ms":return parseInt(a)}}(a,new Date(o.year,o.month-1,o.day),"d")+1,h={leap:o.leapMonth>0&&o.leapMonth+1==o.lunarMonth,year:o.lunarYear,month:o.leapMonth>0&&o.lunarMonth>o.leapMonth?o.lunarMonth-1:o.lunarMonth,day:l,leapMonth:o.leapMonth};return n&&h?r.format(h,n):h},r.monthName=function(e,r,t){var a="正,二,三,四,五,六,七,八,九,十,十一,十二".split(",");return r&&(a[11]="腊"),(t?"闰":"")+a[e-1]+"月"},r.dayName=function(e){switch(e){case 10:return"初十";case 20:return"二十";case 30:return"三十";default:return"初十廿卅".split("")[Math.floor(e/10)]+"一二三四五六七八九十".split("")[(e-1)%10]||e}},r.format=function(e,t){return t.replace(/[TAYyMmdD]/g,(function(t){switch(t){case"y":return e.year;case"m":return r.monthName(e.month,!1,e.leap);case"M":return r.monthName(e.month,!0,e.leap);case"d":return r.dayName(e.day);case"D":return 1==e.day?r.monthName(e.month,!1,e.leap):r.dayName(e.day)}}))},r.getLunarDay=function(e){var t=new Date(e.getFullYear(),e.getMonth(),e.getDate());return r.solarToLunar(t,"D")},module.exports=r;
},{isPage:false,isComponent:false,currentFile:'train/pages/calendar/lunarUtil.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/pages/city/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e,t,r=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../common/request"),u=(require("../../common/utils"),require("../../config/index")),s=function(e){return{id:"",name:e.stationName,code:e.stationCode,pinyin:e.cityEnName}},o=function(e){return i({id:e.mtCityId,name:e.stationName,code:e.stationCode,pinyin:e.cityEnName},e)},c=new a.Request({baseUrl:"https://apitrain.meituan.com",showBusinessError:!1,extractData:!1,showLoading:!1,defaultData:{train_source:u.TRAIN_SOURCE,utm_campaign:u.UTM_CAMPAIGN}});exports.default={suggests:(t=n(r().mark((function e(t){var n,i,a;return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=t.keyword,e.next=3,c.get("/transit/persona/city/suggest",{businessLine:u.TRAIN_BUSINESS_LINE,international:!1,keyword:n});case 3:if(!(i=e.sent)||!i.data){e.next=9;break}return a=(a=(a=i.data).filter((function(e){return!e.inter}))).map((function(e){var t=o(e);return t.childList&&t.childList.length>0&&(t.childList=t.childList.map((function(e){return o(e)}))),t})),e.abrupt("return",a);case 9:return e.abrupt("return",[]);case 10:case"end":return e.stop()}}),e)}))),function(e){return t.apply(this,arguments)}),getCities:(e=n(r().mark((function e(){var t,n,i,a,o,p,d;return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,c.get("/transit/persona/city/list",{businessLine:u.TRAIN_BUSINESS_LINE});case 2:if(!(t=e.sent)||!t.data){e.next=10;break}for(p in n=t.data,i=n.normals,a=n.hots,o=[],i)i.hasOwnProperty(p)&&(d=i[p].filter((function(e){return!e.inter})).map((function(e){return s(e)})),o.push({group:p,values:d}));return a=(a=a.filter((function(e){return!e.inter}))).map((function(e){return s(e)})),e.abrupt("return",{cityList:o,hotcity:a});case 10:return e.abrupt("return",{});case 11:case"end":return e.stop()}}),e)}))),function(){return e.apply(this,arguments)})};
},{isPage:false,isComponent:false,currentFile:'train/pages/city/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/pages/city/lxstat.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=e(require("../../../npm/@analytics/wechat-sdk/lib/index.js")),i="c_zgmel0bo",r={pv:function(){return t.default.pageView(i,{custom:{business_line:"train"}},{category:"traffic"})},searchInputClick:function(){return t.default.moduleClick("b_traffic_tw0g694c_mc",{business_line:"train"},{category:"traffic",cid:i})},historyCityClick:function(e){return t.default.moduleClick("b_traffic_blus8dfn_mc",{business_line:"train",message:e},{category:"traffic",cid:i})},hotCityClick:function(e){return t.default.moduleClick("b_traffic_610xni9k_mc",{business_line:"train",message:e},{category:"traffic",cid:i})},otherCityClick:function(e){return t.default.moduleClick("b_traffic_zymy4kt3_mc",{business_line:"train",message:e},{category:"traffic",cid:i})}};exports.default=r;
},{isPage:false,isComponent:false,currentFile:'train/pages/city/lxstat.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/pages/free-order-sharing/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.receiveAward=exports.getInviteeInfo=exports.getInitiatorInfo=void 0;var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),t=require("../../common/request"),n=require("./constant");exports.getInitiatorInfo=function(){var n=r(e().mark((function r(n){var a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=Number(n)||0,e.next=3,t.trainNetWork.post("/active/free/order/invite/homepage",{orderId:n},{showLoading:!1,extractData:!1,showBusinessError:!1});case 3:if(a=e.sent){e.next=6;break}throw new Error("网络请求失败");case 6:if(0===a.status){e.next=8;break}throw new Error(a.message);case 8:return e.abrupt("return",a.data);case 9:case"end":return e.stop()}}),r)})));return function(e){return n.apply(this,arguments)}}(),exports.getInviteeInfo=function(){var a=r(e().mark((function r(){var a,s,o,i,u,c,p,d,v,f,h,w,I,g,x,m,b=arguments;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=b.length>0&&void 0!==b[0]?b[0]:{},s=a.inviterUserId,o=void 0===s?-1:s,i=a.inviterUserOrderId,u=void 0===i?-1:i,c=a.openId,p=void 0===c?"":c,d=a.currentTimeStamp,v=void 0===d?0:d,f=a.curAuth,h=void 0===f?"":f,w=a.guestUserId,I=void 0===w?0:w,g=a.guestAvatarUrl,x=a.guestNickname,e.next=4,t.trainNetWork.post("/active/free/order/guest/help",{inviterUserId:o,inviterUserOrderId:u,openId:p,currentTimeStamp:v,curAuth:h,guestUserId:I,guestAvatarUrl:g||"https://p0.meituan.net/travelcube/c7aee8869b7d81f1fe4c9d6687e61b128206.png",guestNickname:x||"微信用户",activityId:n.ACTIVITY_ID},{showLoading:!1,showBusinessError:!1,extractData:!1});case 4:if(0===(m=e.sent).status){e.next=7;break}throw new Error(m.message||"网络请求失败");case 7:return e.abrupt("return",m.data);case 8:case"end":return e.stop()}}),r)})));return function(){return a.apply(this,arguments)}}(),exports.receiveAward=function(){var a=r(e().mark((function r(){var a,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.trainNetWork.post("/active/welfare/push",{activityId:n.ACTIVITY_ID},{showLoading:!1,showBusinessError:!1,extractData:!1});case 2:if(a=e.sent){e.next=5;break}throw new Error("网络请求失败");case 5:if(0===a.status){e.next=7;break}throw new Error(a.message);case 7:if((s=a.data)&&s.length){e.next=10;break}throw new Error("网络请求失败");case 10:return e.abrupt("return",s[0]);case 11:case"end":return e.stop()}}),r)})));return function(){return a.apply(this,arguments)}}();
},{isPage:false,isComponent:false,currentFile:'train/pages/free-order-sharing/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/pages/free-order-sharing/constant.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.USER_AWARD_TYPE=exports.STORAGE_FREE_ORDER_ID=exports.MAX_INVITEE_NUM=exports.LOTTERY_TYPE=exports.INVITE_STATUS=exports.DEFAULT_INITIATOR_AVATAR=exports.ACTIVITY_ID=exports.ACTIVITY_AWARD_TYPE=void 0;exports.ACTIVITY_ID="13",exports.LOTTERY_TYPE=Object.freeze({FREE_ORDER:5,COUPON:1,SPEED_UP_PACK:2}),exports.INVITE_STATUS=Object.freeze({PROCESSING:1,LOCKING:2,COMPLETE:3,EXPIRED:4,MAX_HELP:5}),exports.USER_AWARD_TYPE=Object.freeze({NEW_CUSTOMER:1,OLD_CUSTOMER:2}),exports.ACTIVITY_AWARD_TYPE=Object.freeze({COUPON:1,SPEED_UP_PACK:2}),exports.DEFAULT_INITIATOR_AVATAR="https://p0.meituan.net/travelcube/c7aee8869b7d81f1fe4c9d6687e61b128206.png",exports.MAX_INVITEE_NUM=4,exports.STORAGE_FREE_ORDER_ID="/train/pages/free-order-sharing/freeOrderId";
},{isPage:false,isComponent:false,currentFile:'train/pages/free-order-sharing/constant.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/pages/free-order-sharing/eventTrack.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=e(require("../../common/lx")),o={onPageView:function(e){var o=e.status,l=e.type;void 0===l?t.default.pageView("c_traffic_y52kmhsf",{custom:{status:o}}):t.default.pageView("c_traffic_51eqkqea",{custom:{status:o,type:l}})},onMainInviteButtonClick:function(){t.default.moduleClick("b_traffic_q3kwe4x8_mc",{button_name:"立即邀请好友"})},onOperationAreaView:function(e,o){t.default.moduleView(o?"b_traffic_7bj1le1m_mv":"b_traffic_8vce5494_mv",{title:e})},onButtonClick:function(e,o,l){t.default.moduleClick(l?"b_traffic_bmwcslwa_mc":"b_traffic_5c6lxcyu_mc",{button_name:e,title:o})},onRedEnvelopeModalShow:function(){t.default.moduleView("b_traffic_sdrsgwnd_mv",{})},onRedEnvelopeOpen:function(){t.default.moduleClick("b_traffic_qhl8tg36_mc",{})},onRedEnvelopeModalClose:function(){t.default.moduleClick("b_traffic_rpdzi0x8_mc",{})},onWelfareModalShow:function(e){t.default.moduleView("b_traffic_aoefol5k_mv",{type:e})},onWelfareModalClose:function(e){t.default.moduleClick("b_traffic_y4lplf8o_mc",{type:e})}};exports.default=o;
},{isPage:false,isComponent:false,currentFile:'train/pages/free-order-sharing/eventTrack.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/pages/free-order-sharing/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;require("../../../@babel/runtime/helpers/Arrayincludes"),require("../../../@babel/runtime/helpers/Arrayincludes"),require("../../../@babel/runtime/helpers/Arrayincludes"),Object.defineProperty(exports,"__esModule",{value:!0}),exports.getTopLevelDesc=exports.getTitle=exports.getSubtitle=exports.getIsAbleToShowCountdown=exports.getInitiatorNextLevel=exports.getInitiatorInviteTag=exports.getInitiatorDrawMultiple=exports.getFormattedUserList=exports.formatWinningList=exports.formatWelfareInfo=void 0,require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("./constant"),i=e(require("../../../npm/date-fns/format/index.js"));exports.formatWelfareInfo=function(e){return e?(e.expireTimeStr?(e.expireTimeMD=(0,i.default)(e.expireTimeStr,"M月D日"),e.expireTimeYMD=(0,i.default)(e.expireTimeStr,"YYYY年MM月DD日")):(e.expireTimeMD="",e.expireTimeYMD=""),e):null},exports.formatWinningList=function(e){return e.map((function(e){return t(t({},e),{},{submitOrderTime:(0,i.default)(e.submitOrderTime,"YYYY年MM月DD日 hh:mm")})}))},exports.getInitiatorDrawMultiple=function(){for(var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,r=null,i=e.length-1;i>=0;i--){var n=e[i];if(n.giveUserNum<=t){r=n;break}}return r&&r.drawMultiple||0},exports.getInitiatorNextLevel=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,r=e.find((function(e){return e.giveUserNum>t&&e.levelDesc}));return r?{deltaGiveUserNum:r.giveUserNum-t,levelDesc:r.levelDesc,drawMultiple:r.drawMultiple}:{deltaGiveUserNum:0,levelDesc:""}},exports.getTopLevelDesc=function(e){return e&&e.length?e[e.length-1].levelDesc:""},exports.getIsAbleToShowCountdown=function(e){var t=e.isInvitee,i=e.inviteStatus,n=void 0===i?-1:i,a=e.welfareInfo,u=void 0===a?null:a,o=e.lotteryType;if(n===r.INVITE_STATUS.EXPIRED)return!1;if(t){if(u)return!1;if([r.INVITE_STATUS.LOCKING,r.INVITE_STATUS.MAX_HELP].includes(n))return!1}else{if(o===r.LOTTERY_TYPE.FREE_ORDER||u)return!1;if(n===r.INVITE_STATUS.LOCKING)return!1}return!0},exports.getTitle=function(e){var t=e.isInvitee,i=e.activityPayed,n=e.inviteStatus,a=e.lotteryType,u=e.initiatorDrawMultiple,o=e.lotteryTime,l=e.currentTime,T=e.currentInviteeNum,s=e.maxInviteeNum,v=void 0===s?r.MAX_INVITEE_NUM:s,c=e.initiatorNextLevel,E=(e.topLevelDesc,e.welfareInfo);if(t)return"";if(n===r.INVITE_STATUS.LOCKING)return"本期奖池已锁定";if(o>l)return v>T?i?"再邀请".concat(c.deltaGiveUserNum,"人免单率翻").concat(c.levelDesc,"倍"):"再邀请".concat(c.deltaGiveUserNum,"人获得抽奖资格，免单率翻倍"):i?"真棒！当前免单中奖率已翻".concat(u,"倍"):"真棒！已进入奖池，免单率翻倍～";switch(a){case r.LOTTERY_TYPE.COUPON:case r.LOTTERY_TYPE.SPEED_UP_PACK:return"恭喜您获得".concat(E.awardName);case r.LOTTERY_TYPE.FREE_ORDER:return"恭喜您获得免单";default:return"活动已过期"}},exports.getSubtitle=function(e){var t=e.isInvitee,i=e.welfareInfo,n=void 0===i?null:i,a=e.inviteStatus,u=void 0===a?-1:a,o=e.lotteryType,l=void 0===o?-1:o,T=e.freeAmount,s=void 0===T?0:T,v=e.lotteryTime,c=void 0===v?0:v,E=e.currentTime,d=void 0===E?0:E,I=e.activityPayed,f=e.currentInviteeNum,m=void 0===f?0:f,p=e.orderAmount,_=void 0===p?0:p;if(t)if(n)switch(n.activityAwardTypeCode){case r.ACTIVITY_AWARD_TYPE.COUPON:return"您获得一张"+n.awardName;case r.ACTIVITY_AWARD_TYPE.SPEED_UP_PACK:return"您获得".concat(n.awardValue,"份").concat(n.awardName,"奖励")}else switch(u){case r.INVITE_STATUS.LOCKING:break;case r.INVITE_STATUS.MAX_HELP:return"明天再来试试哦～";case r.INVITE_STATUS.COMPLETE:case r.INVITE_STATUS.EXPIRED:if(![r.LOTTERY_TYPE.FREE_ORDER,r.LOTTERY_TYPE.COUPON,r.LOTTERY_TYPE.SPEED_UP_PACK].includes(l))return"您也可以赢取美团火车票免单资格"}else{if(l===r.LOTTERY_TYPE.FREE_ORDER)return"您本次实际支付".concat(_,"元，美团火车票将为您返还").concat(s,"元");if(u===r.INVITE_STATUS.LOCKING)return!I&&m<r.MAX_INVITEE_NUM?"您本次未获得抽奖资格":"开奖后会以App通知形式告知您";if(c<=d&&![r.LOTTERY_TYPE.FREE_ORDER,r.LOTTERY_TYPE.COUPON,r.LOTTERY_TYPE.SPEED_UP_PACK].includes(l))return"您本次未获得抽奖资格"}return""},exports.getFormattedUserList=function(e){for(var i=e.currentInviteeNum,n=void 0===i?0:i,a=e.maxInviteeNum,u=void 0===a?4:a,o=e.inviteUserList,l=void 0===o?[]:o,T=e.giveLevelList,s=void 0===T?[]:T,v=e.inviteStatus,c=void 0===v?-1:v,E=e.inviteAvatarUrl,d=void 0===E?"":E,I=e.inviteNickname,f=void 0===I?"":I,m=e.lotteryTime,p=void 0===m?0:m,_=e.currentTime,N=void 0===_?0:_,A=[],g=0;g<u;g++){var U=l[g]||{avatarUrl:"",nickname:"待助力"};A[g]=t(t({},U),{},{__isInvitee:!0})}A.unshift({avatarUrl:d||r.DEFAULT_INITIATOR_AVATAR,nickname:f||"美小团"});for(var D=s.length-1;D>=0;D--){var S=s[D];if(S.giveUserNum<=n&&S.levelDesc){Object.assign(A[0],S);break}}return c===r.INVITE_STATUS.LOCKING||p<=N||s.forEach((function(e){if(0!==e.giveUserNum){var t=A[e.giveUserNum];t&&Object.assign(t,e)}})),A},exports.getInitiatorInviteTag=function(e){var t=e.isInvitee,r=e.giveLevelList,i=void 0===r?[]:r,n=e.currentInviteeNum,a=void 0===n?0:n;if(t)return"";var u=i.find((function(e){return e.giveUserNum>a&&e.levelDesc}));return u?"好友助力免单中奖率翻".concat(u.drawMultiple,"倍"):""};
},{isPage:false,isComponent:false,currentFile:'train/pages/free-order-sharing/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/pages/grab-index/ad.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.fetchAd=function(r){return new Promise((function(e,r){t.getSystemInfo({success:function(t){e(t)},fail:function(){r()}})})).then((function(t){return e.trainNetWork.post("/active/wx/advert/info",{advertIds:r,sdkVersion:t.SDKVersion},{showBusinessError:!1,extractData:!1})}))};var e=require("../../common/request"),t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0});
},{isPage:false,isComponent:false,currentFile:'train/pages/grab-index/ad.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/pages/grab-order-status/constants.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.qorderStatusCodeExtraClass=exports.orderStatus=exports.initalData=exports.countFontSizeMap=void 0;var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=(exports.qorderStatusCodeExtraClass={30:"topay",40:"timeout",50:"snaping",60:"snaping",80:"waiting",90:"waiting",100:"snaping",120:"resume",121:"resume",122:"resume",123:"resume",124:"resume",125:"resume",130:"zhanzuo",140:"waiting",150:"waiting",160:"outDate",170:"cancel",220:"resume",400:"failed"},exports.orderStatus={topay:"待支付",timeout:"支付超时",snaping:"抢票中",waiting:"未开售",resume:"已暂停",zhanzuo:"已占座",outDate:"已过期",cancel:"已取消",failed:"抢票失败"},exports.countFontSizeMap={3:2,4:1.5,5:1.3,6:1.1,7:.9,8:.7},[{passengerName:"",passengerTypeName:"",passengerIDNo:"",ticketPrice:""},{passengerName:"",passengerTypeName:"",passengerIDNo:"",ticketPrice:""}]);exports.initalData={showEmptyPage:!0,isInit:!0,lastTime:{},urlOptions:{},PAGE_VIEW:"LOADING",qsObj:"",showPage:0,currentTime:0,qticketStartTime:0,qDeadline:0,speedUpData:null,canFriendSpeedUp:!0,qorderId:"",orderId:"",qorderStatusCode:-1,passengersData:e({},t),showBackupComponent:[50,60,80,90,100,140,150],orderInfo:{orderId:"",qorderId:"",payTotalMoney:"",ticketTotalPrice:"",promotionMoney:"",insuranceMoney:"",backInsurancePrice:"",passengersData:e({},t),packageId:""},statusMessage:{message:"",orderDescription:""},count:0,payTimeOut:"",fromStationName:"",fromStationCode:"",toStationName:"",toStationCode:"",payParams:{payPrice:"",list:[]},interval:0,qoderMoney:"",qticketNumber:"",isPayFirst:"",selectInfo:{fromTo:"",stationInfo:"",trainNo:"",seats:"",qDeadline:"",qorderId:"",orderId:"",optionalDatesText:"",passengersData:e({},t),money:"",refundTotalMoney:0},isFromOrder:!1,sideAd:{},speedTraceInfo:null,candidateInfo:null,showDetail:!1,lastPayLimitTime:""};
},{isPage:false,isComponent:false,currentFile:'train/pages/grab-order-status/constants.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/pages/grab-order-status/order-api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../common/request"),t={getData:function(e){return r.trainNetWork.post("/qiangpiao/task/qorderinfo",e,{showLoading:!1})},cancalOrder:function(t,o){var a=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};return r.trainNetWork.post("/trainorder/cancelorder",t,e({},a))},deleteOrder:function(t,o){var a=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};return r.trainNetWork.post("/qiangpiao/task/delete",t,e({},a))}};exports.default=t;
},{isPage:false,isComponent:false,currentFile:'train/pages/grab-order-status/order-api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/pages/grab-order-status/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.formatterDate=function(e){var t=/(\d{4})(\d{2})(\d{2})/g,r=/(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2})/g;if(t.test(e))return e.replace(t,"$2月$3日");if(r.test(e))return e.replace(r,"$2月$3日 $4:$5");return""},exports.formatterTime=function(e){function t(e){return e<10?"0"+e:e}var r=864e5,n=parseInt(e/r),u=parseInt((e-n*r)/36e5),s=parseInt((e-n*r-36e5*u)/6e4),a=parseInt((e-n*r-36e5*u-6e4*s)/1e3);return n?{d:n,h:t(u),m:t(s),s:t(a)}:{h:t(u),m:t(s),s:t(a)}},exports.formatterTimeWithUnit=function(e){function t(e){return e<10?"0"+e:e}var r=864e5,n=parseInt(e/r),u=parseInt((e-n*r)/36e5),s=parseInt((e-n*r-36e5*u)/6e4),a=parseInt((e-n*r-36e5*u-6e4*s)/1e3);return{d:{t:n,u:"天"},h:{t:t(u),u:"时"},m:{t:t(s),u:"分"},s:{t:t(a),u:"秒"}}},exports.getDateString=function(e){var t=/(\d{4})(\d{2})(\d{2})/g,r=/(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2})/g;if(t.test(e))return e.replace(t,"$2月$3日");if(r.test(e))return e.replace(r,"$1年$2月$3日 $4:$5");return!1},exports.isNight=function(e){var t=new Date(e).getHours(),r=new Date(e).getMinutes(),n=Number((r/60).toFixed(2)),u=t+n;if(u>=23.5||u<5)return!0;return!1};
},{isPage:false,isComponent:false,currentFile:'train/pages/grab-order-status/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/pages/grab-submit/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.submitGrabTicketTask=exports.logout12306=exports.fetchVouchers=exports.fetchSubmitInfo=exports.default=void 0;var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=e(require("../../../npm/date-fns/format/index.js")),a=require("../../common/request"),o=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0});exports.fetchVouchers=function(){var e=r(t().mark((function e(r){var n;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,a.trainNetWork.post("/active/voucher/v2/list",r,{showLoading:!0});case 3:return n=e.sent,e.abrupt("return",n&&n.list||[]);case 7:return e.prev=7,e.t0=e.catch(0),e.abrupt("return",[]);case 10:case"end":return e.stop()}}),e,null,[[0,7]])})));return function(t){return e.apply(this,arguments)}}(),exports.logout12306=function(){var e=r(t().mark((function e(){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,a.trainNetWork.post("/account12306/unbind",{isNative:!1});case 2:case"end":return e.stop()}}),e)})));return function(){return e.apply(this,arguments)}}(),exports.fetchSubmitInfo=function(){var e=r(t().mark((function e(r){var o,i;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return o={from_station_telecode:r.fromStationTelecode||"",to_station_telecode:r.toStationTelecode||"",start_dates:(r.startDates||[]).map((function(e){return(0,n.default)(e,"YYYYMMDD")})),optionalDates:(r.optionalDates||[]).map((function(e){return(0,n.default)(e,"YYYYMMDD")})),trainCodes:(r.trainCodes||[]).map((function(e){return e.trainCode})),seatTypes:(r.seatType||[]).map((function(e){return e.seatTypeName})),traceId:r.traceId||"",intervalTrainInfoReqs:(r.trainCodes||[]).map((function(e){return{fromStationTelecode:e.fromStationTelecode,toStationTelecode:e.toStationTelecode,trainCode:e.trainCode}}))},e.prev=1,e.next=4,a.trainNetWork.post("/miniProgram/qiangpiao/getSubmitInfoV2",o);case 4:return i=e.sent,console.log(i),e.abrupt("return",i);case 9:e.prev=9,e.t0=e.catch(1);case 11:case"end":return e.stop()}}),e,null,[[1,9]])})));return function(t){return e.apply(this,arguments)}}(),exports.default={name:"api"},exports.submitGrabTicketTask=function(){var e=r(t().mark((function e(r){var n;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,a.trainNetWork.post("/qiangpiao/task/submit",r,{showLoading:!0});case 3:if(0!==(n=e.sent).verifyCode){e.next=6;break}return e.abrupt("return",n);case 6:o.showToast({title:"系统繁忙，请稍后再试",icon:"none"}),e.next=11;break;case 9:e.prev=9,e.t0=e.catch(0);case 11:case"end":return e.stop()}}),e,null,[[0,9]])})));return function(t){return e.apply(this,arguments)}}();
},{isPage:false,isComponent:false,currentFile:'train/pages/grab-submit/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/pages/grab-submit/components/passenger/passenger-types.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.STUDENT_TYPE=exports.CHILD_TYPE=exports.AGENTS=exports.ADULT_TYPE=void 0;exports.AGENTS="AGENTS",exports.ADULT_TYPE="1",exports.STUDENT_TYPE="2",exports.CHILD_TYPE="3";
},{isPage:false,isComponent:false,currentFile:'train/pages/grab-submit/components/passenger/passenger-types.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/pages/grab-submit/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getSelectedPassengerCount=exports.getMaxTicketPrice=void 0;var e=require("../../../@babel/runtime/helpers/toConsumableArray");exports.getSelectedPassengerCount=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];return Array.isArray(e)?e.reduce((function(e,r){return(r.childrenCount||0)+1+e}),0):0},exports.getMaxTicketPrice=function(r){return Array.isArray(r)?Math.max.apply(Math,e(r.map((function(e){return e.seatPrice})))):0};
},{isPage:false,isComponent:false,currentFile:'train/pages/grab-submit/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/pages/grab-submit/xproduct.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t,e){return e.filter((function(e){return e.minPrice/100<t&&t<=e.maxPrice/100||e.minPrice/100===t&&e.maxPrice/100===t}))[0]||{}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.getXProductList=exports.getXProductDesc=void 0;exports.getXProductDesc=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],i=t(e,r);return i.xProductTips||""},exports.getXProductList=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],i=t(e,r);return i.xProductList||[]};
},{isPage:false,isComponent:false,currentFile:'train/pages/grab-submit/xproduct.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/pages/list/js/list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../common/navigate"),n=e(require("../../../common/lx")),o=e(require("../../../common/storage")),i=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),s=getApp();exports.default={clickTrainCodeHandler:function(e){var o=this;return a(t().mark((function a(){var c,u,d,l,m,_,f,p,x,b;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(c=o.data.traincodes,u=o.data.isStudent,d=e.detail.index,l=c[d],m=l.status,_={status:o.data.tipsInfo&&1===o.data.tipsInfo.tipType?1:0,train_status:m.text},n.default.moduleClick("b_traffic_yl5pxa1c_mc",_),!(f=l.startDateTime||"")){t.next=18;break}if(f=f.replace(/\-/g,"/"),p=(new Date).getTime(),!(new Date(f).getTime()-p<15e5)){t.next=18;break}return t.next=15,i.showModal({title:"温馨提示",content:"您选择的列车距离开车时间很近了，请确保有足够的时间办理安全检查、实名制验证及检票等手续，以免耽误您的行程。",showCancel:!1,confirmText:"确定"});case 15:if(!(x=t.sent)||x.confirm){t.next=18;break}return t.abrupt("return");case 18:if(0===m.code){t.next=28;break}if(!o.data.qiangpiaoStatus||1!==m.code&&2!==m.code){t.next=22;break}return s.login().then((function(){n.default.moduleView("b_2ma2lkyl"),(0,r.goToPageGrabIndex)({fromName:l.from_station_name,fromStationTelecode:l.from_station_telecode,toName:l.to_station_name,toStationTelecode:l.to_station_telecode,startDates:l.startDateTime.split(" ")[0],trainCode:l.train_code,seatType:"",isStudent:u})})),t.abrupt("return");case 22:return b="该车次"+m.text,2===m.code&&l.note&&(b="该车次"+l.note),5!==m&&7!==m||!l.note||(b+=l.note),9===m&&(b=m.text),i.showModal({title:"提示",content:b,showCancel:!1,confirmText:"知道了",success:function(e){e.confirm}}),t.abrupt("return");case 28:o.gotoBuyPage(l,!1,u);case 29:case"end":return t.stop()}}),a)})))()},saveCurrentTrip:function(e){var t=this.data.currentSearch;o.default.set("/train/current-trip",e);var a=Object.assign({},t,{seat_type:[],train_type:[],train_codes:[{train_code:e.train_code,control_day:e.control_day,sale_time:e.sale_time}],from_station_name:e.from_station_name,to_station_name:e.to_station_name,from_station_telecode:e.from_station_telecode,to_station_telecode:e.to_station_telecode});o.default.set("/train/current-search",a)}};
},{isPage:false,isComponent:false,currentFile:'train/pages/list/js/list.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/pages/list/js/switch-date.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=t(require("../../../common/utils")),a=t(require("../../../common/storage")),r=t(require("../../../common/lx"));exports.default={initCurrentDate:function(){var t=this.data.switchData,a=this.data.currentDate;a.isDisablePre=function(t){var a=e.default.formatTime(new Date);return t.startDate.customDay<=a}(a),a.isDisableNext=function(t,a){var r=a.calendar&&a.calendar.yuShouDay,i=new Date,u=new Date(i.getFullYear(),i.getMonth(),i.getDate()+r);return u=e.default.formatTime(u),t.startDate.customDay>=u}(a,t),this.setData({currentDate:a})},datePreviewHandler:function(){r.default.moduleClick("b_lbeltpis"),this.data.currentDate.isDisablePre||this.dateChange(-1)},dateNextHandler:function(){r.default.moduleClick("b_fbf9p5zg"),this.data.currentDate.isDisableNext||this.dateChange(1)},dateChange:function(t){var r=this.data.currentDate;if(r&&r.startDate&&r.startDate.customDay){var i=this.data.currentSearch,u=e.default.getDateFromString(r.startDate.customDay);u=e.default.formatTime(new Date(u.getFullYear(),u.getMonth(),u.getDate()+t)),r.startDate=e.default.dateCustomFormat(u),i.start_date=r.startDate.customDay,a.default.set("/train/current-search",i),a.default.set("date.train",{date:new Date(i.start_date).getTime(),dateStr:i.start_date,price:""}),this.setData({currentDate:r,currentSearch:i}),this.initCurrentDate(),this.initData()}},updateStartDate:function(){var t=this.data.currentDate,r=this.data.currentSearch,i=a.default.get("date.train","String").chosenStart||"",u={};i&&i.dateStr!==t.startDate.customDay&&(u=e.default.dateCustomFormat(i.dateStr),t.startDate=u,r.start_date=u.customDay,a.default.remove("date.train"),a.default.set("/train/current-search",r),this.setData({currentDate:t}),this.initCurrentDate(),this.initData())}};
},{isPage:false,isComponent:false,currentFile:'train/pages/list/js/switch-date.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/pages/list/list-api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=t(require("./list-init")),a=require("../../common/request"),n={getData:function(t,n){return a.trainNetWork.get("/train/querytripnew",t,{showLoading:!1}).then((function(a){var o=a.departure_stations||[],r=a.arrival_stations||[],i=a.trains||[],s=!1;i.forEach((function(a,o){a.seats=a.seats.map((function(t){return t.discount_list=(t.discount_list||[]).filter((function(t){return 0===t.type||4===t.type})).map((function(t){return t.f_desc=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e="";return 0===t.type?e=t.value?"立减 ¥".concat(t.value):"":4===t.type&&(e=t.desc||""),{discountText:e}}(t).discountText,t})),t.seat_type_name_show=e.default.formatSeatTypeName(a.seats,t.seat_type_name),t})),a.originIndex=o,a.runTime=e.default.formatRunTime(a),a.stationGroup=e.default.getStationGroup(a,{from_station_telecode:t.from_station_telecode,to_station_telecode:t.to_station_telecode}),a.status=e.default.formatTrainStatus({train:a,yupiaoThreshold:t.yupiaoThreshold,isStudentBuying:t.isStudentBuying,start_date:t.start_date}),e.default.seatDataSort(a,t.yupiaoThreshold),a.show=e.default.formatTrainShow(a,t.yupiaoThreshold,n.qiangpiaoStatus,n.isStudent),new RegExp(a.train_code.substr(0,1)).test("G/C/D")&&(s=!0)}));var u=r.map((function(t){return e.default.formatStationsData(t)})),d=o.map((function(t){return e.default.formatStationsData(t)}));return{traincodes:i,stations:u.concat(d),hasGD:s,tipsInfo:a.tipsInfo||{}}}))},getStationNames:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];return a.trainNetWork.post("/station/queryListByCode",{stationCodeList:t},{showLoading:!1}).then((function(e){if(e.length===t.length)return e.map((function(t){return t.stationName}))})).catch((function(t){console.error(t)}))}};exports.default=n;
},{isPage:false,isComponent:false,currentFile:'train/pages/list/list-api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/pages/list/list-filter.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=e(require("./list-sort")),r={multiData:[{title:"车次类型",type:"trainType",data:[{label:"高铁",subLabel:"(G/C)",value:"G/C",selected:!1,tempSelected:!1},{label:"动车",subLabel:"(D)",value:"D",selected:!1,tempSelected:!1},{label:"普通",subLabel:"(K/Z/T)",value:"K/Z/T",selected:!1,tempSelected:!1},{label:"其他",subLabel:"(L/Y等)",value:"L/Y",selected:!1,tempSelected:!1}]},{title:"坐席类型",type:"seatType",data:[{label:"二等座",value:"二等座",selected:!1,tempSelected:!1},{label:"一等座",value:"一等座",selected:!1,tempSelected:!1},{label:"硬座",value:"硬座",selected:!1,tempSelected:!1},{label:"硬卧",value:"硬卧",selected:!1,tempSelected:!1},{label:"软卧",value:"软卧",selected:!1,tempSelected:!1},{label:"其他",value:"其他",selected:!1,tempSelected:!1}]},{title:"出发/到达站",type:"stationType",data:[]}]};r.sort=function(e){var r=[],l=[].concat(e.rawTraincodes),a=e.screen;if(l&&0===l.length)return[];r=l;var n=function(e){return e.filter[0].data.filter((function(e){return!0===e.selected})).map((function(e){return e.value}))||[]}(a),u=function(e){return e.filter[1].data.filter((function(e){return!0===e.selected})).map((function(e){return e.value}))||[]}(a),o=function(e){return e.filter[2].data.filter((function(e){return!0===e.selected})).map((function(e){return e.value}))||[]}(a);return 1===o.length?r=r.filter((function(e){return o.indexOf(e.from_station_telecode)>-1||o.indexOf(e.to_station_telecode)>-1})):o.length>1&&(r=r.filter((function(e){return o.indexOf(e.from_station_telecode)>-1&&o.indexOf(e.to_station_telecode)>-1}))),n.length>0&&(r=r.filter((function(e){return n.some((function(t){var r=new RegExp(e.train_code.substr(0,1)).test(t),l="L/Y"===t&&!new RegExp(e.train_code.substr(0,1)).test("G/C/D/Z/T/K");return r||l}))}))),u.length>0&&(r=r.filter((function(t){var r=function(e,t,r){var l=!1,a=1;return e.seats.forEach((function(e){t.indexOf(e.seat_type_name)>-1&&(l=!0,a=e.seat_yupiao>r?1:2)})),{hasSelectedSeatType:l,seatGroup:a}}(t,u,e.yupiaoThreshold),l=r.hasSelectedSeatType;return t.seatGroup=r.seatGroup,l}))),0===a.sortType?r.sort(t.default.orderByStartTimeASC):1===a.sortType?r.sort(t.default.orderByStartTimeDESC):2===a.sortType?r.sort(t.default.orderByDurationASC):3===a.sortType&&r.sort(t.default.orderByDurationDESC),r};exports.default=r;
},{isPage:false,isComponent:false,currentFile:'train/pages/list/list-filter.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/pages/list/list-init.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e={formatRunTime:function(e){var t=e.run_time.split(":"),s=t[0],a=t[1],n=("00"===s?"":Number(s)+"时")+Number(a)+"分";return"99时59分"===n&&(n=""),n},formatStationsData:function(e){return e.label=e.station_name+"站",e.value=e.station_code,e.selected=!1,e.tempSelected=!1,e},seatDataSort:function(e){return e.seats.sort((function(e,t){return e.seat_min_price<=.01?1:t.seat_min_price<=.01?-1:"无座"===e.seat_type_name?1:"无座"===t.seat_type_name?-1:e.seat_min_price>t.seat_min_price?1:e.seat_min_price<t.seat_min_price?-1:0})),e},formatSeatTypeName:function(e,t){var s=["一等卧","二等卧"];return e.find((function(e){return s.indexOf(e.seat_type_name)>-1}))?t:["二等座","一等座","商务座"].indexOf(t)>-1?t.slice(0,t.length-1):t},formatTrainStatus:function(e){var t,s=e.train;switch(s.can_buy_now){case"NOT_ON_SALE":t={text:"未开售",code:2};break;case"TRAIN_DEPARTURE":t={text:"已发车",code:3};break;case"STOPPED_SELLING":t={text:"已停售",code:4};break;case"ADJUST_NOTBUY":t={text:"暂停售",code:5};break;case"ALREADY_OUTAGE":t={text:"已停运",code:6};break;case"TRMP_NOTBUY":t={text:"暂售至",code:7};break;default:var a=s.seats;if(!a||0===a.length){t={text:"不可订",code:8};break}var n=["二等座","硬座","硬卧","无座"];t=a.every((function(t){return e.isStudentBuying&&n.indexOf(t.seat_type_name),t.seat_yupiao<=e.yupiaoThreshold}))?{text:"无票",code:1}:"N"===s.can_buy_now?{text:"不可订",code:8}:{text:"可预订",code:0}}return t},formatTrainShow:function(e,t,s,a){var n=!1;e.seats.map((function(e){Boolean(e.studentPrice)&&(n=!0)}));var i=e.seats[0]&&e.seats[0].seat_price-(e.seats[0]&&e.seats[0].discount||0)||99999;a&&n&&(i=e.seats[0]&&e.seats[0].studentPrice-(e.seats[0]&&e.seats[0].discount||0)||99999);var r,o,c,u,_,d={isMoney:!0,showPriceText:i,discountText:"",isShowSeat:!0,bottomText:""};if(0===e.status.code){var f=e.seats.filter((function(e){return e.seat_price&&e.seat_yupiao>t}));return d.showPriceText=a&&n?f[0]&&f[0].studentPrice:f[0]&&f[0].seat_price,d.discountText=((f[0]&&f[0].discount_list||[])[0]||{}).f_desc||"",d}return 1===e.status.code?(e.seats.forEach((function(e){a?e.studentPrice&&e.studentPrice<d.showPriceText&&(d.showPriceText=e.studentPrice,d.discountText=((e.discount_list||[])[0]||{}).f_desc||""):e.seat_price&&e.seat_price<d.showPriceText&&(d.showPriceText=e.seat_price,d.discountText=((e.discount_list||[])[0]||{}).f_desc||"")})),d):2===e.status.code?(d.isShowSeat=!1,d.bottomText=(r=e.startDateTime,o=e.note,c=e.noteWithStyle,u=s,_=r.split(" ")[0]||"2021-02-11",new Date(_).getTime()<new Date("2021-02-12").getTime()?u?o&&"可预约抢票，"+o||"":o&&"未开售，"+o||"":c&&c.length&&c.reduce((function(e,t){return t&&t.text?String(e)+t.text:e}),"")),d):(d.showPriceText=e.status.text,d.isMoney=!1,d.isShowSeat=!1,d)},getStationGroup:function(e,t){return e.from_station_telecode===t.from_station_telecode&&e.to_station_telecode===t.to_station_telecode?1:2}};exports.default=e;
},{isPage:false,isComponent:false,currentFile:'train/pages/list/list-init.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/pages/list/list-sort.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=function(t,r){return t.originIndex<=r.originIndex?-1:1},r=function(r,e){return r.start_time&&e.start_time?"--:--"===r.start_time&&"--:--"!==e.start_time?1:"--:--"!==r.start_time&&"--:--"===e.start_time||r.start_time<e.start_time?-1:r.start_time>e.start_time?1:t(r,e):!r.start_time&&e.start_time?1:-1};exports.default={orderBySeatGroup:function(t,r){return t.seatGroup<=r.seatGroup?-1:1},orderByStatus:function(t,r){return t.currentStatus<=r.currentStatus?-1:1},orderByStartTimeASC:r,orderByStartTimeDESC:function(r,e){return r.start_time&&e.start_time?"--:--"===r.start_time&&"--:--"!==e.start_time?1:"--:--"!==r.start_time&&"--:--"===e.start_time?-1:r.start_time<e.start_time?1:r.start_time>e.start_time?-1:t(r,e):!r.start_time&&e.start_time?1:-1},orderByDurationASC:function(t,e){return"--:--"===t.start_time&&"--:--"!==e.start_time?1:"--:--"!==t.start_time&&"--:--"===e.start_time||t.run_time<e.run_time?-1:t.run_time>e.run_time?1:r(t,e)},orderByDurationDESC:function(t,e){return"--:--"===t.start_time&&"--:--"!==e.start_time?1:"--:--"!==t.start_time&&"--:--"===e.start_time?-1:t.run_time<e.run_time?1:t.run_time>e.run_time?-1:r(t,e)},orderByStationGroup:function(t,r){return t.stationGroup<=r.stationGroup?-1:1}};
},{isPage:false,isComponent:false,currentFile:'train/pages/list/list-sort.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/pages/login-12306/crypto.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.encrypt=exports.decrypt=void 0;var r=e(require("../../../npm/crypto-js/aes.js")),t=e(require("../../../npm/crypto-js/enc-utf8.js")),p=e(require("../../../npm/crypto-js/pad-pkcs7.js")),u=t.default.parse("oHpM:Wg-1wgJoUEg"),a=t.default.parse("8jq1gbW=l~b5c?yt");exports.encrypt=function(e){var d=t.default.parse(e);return r.default.encrypt(d,u,{padding:p.default,iv:a}).toString()},exports.decrypt=function(e){return r.default.decrypt(e,u,{padding:p.default,iv:a}).toString(t.default)};
},{isPage:false,isComponent:false,currentFile:'train/pages/login-12306/crypto.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/pages/login-12306/methods.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.validate=exports.default=exports.checkLoginResult=void 0;var s=e(require("../../config/index")),a=exports.validate=function(e,s){var a=e.userName,t=void 0===a?"":a,c=e.password,i=void 0===c?"":c;return t?t.length<2||t.length>30?"请输入正确的12306账号":i?s?"":"请同意条款":"请输入12306密码":"请输入12306账号"},t=exports.checkLoginResult=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},a=e.code,t=e.message,c=void 0===t?"":t,i=String(a),r={status:"FAIL",title:"温馨提示",message:"系统繁忙，请重试"};switch(i){case"0":r=Object.assign({},r,{status:"SUCCESS"});break;case"603":r=Object.assign({},r,{message:c||"12306账号异常,无法出票"});break;case"604":r=Object.assign({},r,{message:c||"12306账号密码错误"});break;case"505":case"610":case"601":case"611":r=Object.assign({},r,{message:c||"登录失败"});break;case"100":r=Object.assign({},r,{title:"密码错误",message:c||"请核对填写是否正确"});break;case"102":r=Object.assign({},r,{title:"手机号待核验",message:"该手机号尚未通过核验，您需要持本人有效证件到车站窗口进行核验。"});break;case"105":r=Object.assign({},r,{message:c||"登录名不存在，请确认录入信息正确"});break;case"101":case"104":r=Object.assign({},r,{title:"账号被锁定",message:"因多次登录失败，账号被暂时锁定20分钟"});break;case"103":r=Object.assign({},r,{title:"身份信息异常",message:"您的用户信息可能被他人冒用，请您重新注册新的账户。为确保您的购票安全，您还需到就近办理客运售票业务的车站完成身份核验"});break;case"107":case"106":case"999":r=Object.assign({},r,{title:"系统异常",message:c||"12306系统异常，可能暂无法登录"});break;case"605":r=Object.assign({},r,{status:"PENDING",message:c||"登录失败"});break;case"602":r=Object.assign({},r,{message:c||"验证错误，请稍候重试登录"});break;case"123":case"124":case"127":var g=s.default.isDP?"为确保账户安全，本次需验证是户主本人操作，点评暂不支持。请前往美团App进行购票。":"为确保账户安全，本次需验证是户主本人操作，请尝试联系美团客服协助。";r=Object.assign({},r,{title:"温馨提示",message:g})}return r};exports.default={validate:a,checkLoginResult:t};
},{isPage:false,isComponent:false,currentFile:'train/pages/login-12306/methods.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/pages/order-view/async-utils/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.loadMaxBaseAsync=function(){try{return new Promise((function(e,t){if(getApp&&"function"==typeof getApp){var o=getApp();o&&o.loadSubPackage&&"function"==typeof o.loadSubPackage?o.loadSubPackage("max-base").then((function(){e()})).catch((function(e){t(e)})):t({mod:"",msg:"预加载异步分包失败"})}else t({mod:"",msg:"无getApp方法，导致无法获取APP实例以获取loadSubPackage方法"})}))}catch(e){return Promise.reject({mod:"",msg:"预加载异步分包失败"})}};
},{isPage:false,isComponent:false,currentFile:'train/pages/order-view/async-utils/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/pages/order-view/view-state-config.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../common/types"),E="../refund/index?order_id=";exports.default={showRebook:function(E){return[e.ORDERS_STATE.PAY_TIMEOUT,e.ORDERS_STATE.HAS_CANCELED,e.ORDERS_STATE.SEAT_FAIL,e.ORDERS_STATE.HAS_REFUND_MONEY_1,e.ORDERS_STATE.HAS_REFUND_MONEY_2,e.ORDERS_STATE.HAS_DEPART].indexOf(E)>-1},showBuyReturn:function(E){return[e.ORDERS_STATE.BOOK_SUCCESS,e.ORDERS_STATE.CAHNGE_SUCCESS].indexOf(E)>-1},getStateInfo:function(S,_){var r={isShow:!0,descripe:"",hasArrow:!1,hasCancel:_.can_cancel,hasDelete:!1,hasPay:0};switch(S){case e.ORDERS_STATE.SEATING:r.hasPay=1,r.descripe="正在为您占座，成功后可支付，请稍后...";break;case e.ORDERS_STATE.SEAT_FAIL_PAY:case e.ORDERS_STATE.TO_PAY:r.hasPay=2,r.descripe="请您尽快支付，剩余支付时间：",r.isShowCountdown=!0;break;case e.ORDERS_STATE.SEAT_SUCCESS_PAY:r.hasPay=2,r.descripe="占座成功，请尽快支付，支付剩余时间：",r.isShowCountdown=!0;break;case e.ORDERS_STATE.BOOK_FAIL:r.hasDelete=!0,r.descripe="预订失败，为您自动退款，点击查看详情",r.hasArrow=!0,r.url=E+_.orderId;break;case e.ORDERS_STATE.SEAT_FAIL:r.hasDelete=!0,r.descripe=(_.failReason||"").split(":")[1];break;case e.ORDERS_STATE.HAS_CANCELED:case e.ORDERS_STATE.PAY_TIMEOUT:r.isShow=!0,r.hasDelete=!0;break;case e.ORDERS_STATE.BOOKING_UNLOCK:r.descripe="正在努力为您出票中，请耐心等待";break;case e.ORDERS_STATE.BOOKING_LOCK_1:case e.ORDERS_STATE.BOOKING_LOCK_2:r.descripe="正在努力为您出票中，请耐心等待";break;case e.ORDERS_STATE.BOOK_SUCCESS:_.hasStudentTicket?r.descripe="需携带身份证+带乘车磁条的学生证至车站窗口核验取票后乘车。若本学年已进行过学生优惠资质绑定核验，可直接刷身份证进站乘车。":r.descripe="购票成功，请凭有效证件到火车站或代售点取票",_.total_refund_money&&(r.descripe="订单有"+_.total_refund_money+"元退款",r.hasArrow=!0,r.url=E+_.orderId);break;case e.ORDERS_STATE.CHANGEING:case e.ORDERS_STATE.CHANGE_TO_PAY:r.isShow=!1;break;case e.ORDERS_STATE.CHANGE_TICKETING:r.descripe="改签出票中，请耐心等待";break;case e.ORDERS_STATE.CAHNGE_CANCEL:r.descripe="取消改签中，请耐心等待";break;case e.ORDERS_STATE.CAHNGE_FAIL:r.descripe="改签失败，请稍后重试";break;case e.ORDERS_STATE.CAHNGE_SUCCESS:r.descripe="改签成功，请凭购票时有效证件到火车站或代售点取票";break;case e.ORDERS_STATE.REFUNDING_ALL:case e.ORDERS_STATE.REFUNDING_PART:r.descripe="正在努力为您退票中，请耐心等待";break;case e.ORDERS_STATE.HAS_REFUNDED:r.descripe="订单有退款"+_.total_refund_money+"元",r.hasDelete=!0,r.hasArrow=!0,r.url=E+_.orderId;break;case e.ORDERS_STATE.REFUND_FAIL:_.total_refund_money?(r.descripe="退票失败，点击查看详情",r.hasArrow=!0,r.url=E+_.orderId):r.descripe="退票失败，点击下方车票状态，查看具体失败原因";break;case e.ORDERS_STATE.REFUNDING_MONEY_ALL:break;case e.ORDERS_STATE.REFUNDING_MONEY_PART:r.descripe="订单有"+_.total_refund_money+"元退款",r.hasArrow=!0,r.url=E+_.orderId;break;case e.ORDERS_STATE.HAS_DEPART:r.isShow=!0,r.hasDelete=!0;break;case e.ORDERS_STATE.REFUND_MONEY_FAIL:r.descripe="退款失败，请联系客服处理";break;case e.ORDERS_STATE.HAS_REFUND_MONEY_1:case e.ORDERS_STATE.HAS_REFUND_MONEY_2:r.descripe="订单有"+_.total_refund_money+"元退款",r.hasDelete=!0,r.hasArrow=!0,r.url=E+_.orderId}return r}};
},{isPage:false,isComponent:false,currentFile:'train/pages/order-view/view-state-config.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/pages/order-view/view-utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0,require("../../../@babel/runtime/helpers/Arrayincludes");var t=e(require("../../common/utils")),r=require("../buy/js/passenger-types"),a=require("../../common/types"),i={},n={1:"身份证",C:"回乡证",G:"台胞证",B:"护照"},s=function(e){var t=0;if(-1===e.indexOf(":"))t=e+"分";else{var r=e.split(":");t=0===parseInt(r[0])?parseInt(r[1])+"分":parseInt(r[0])+"时"+parseInt(r[1])+"分"}return t},_=function(e){var t=function(e,t,r){return e.slice(0,t)+function(e){for(var t="",r=0;r++<e;)t+="*";return t}(r)+e.slice(t+r)};e.forEach((function(e){if(e.passenger_id_type_code=e.passenger_id_type_code||"1",e.ticket_type_code===r.CHILD_TYPE)e.passengerInfo="使用"+(e.adult_name||e.passenger_name)+"的证件";else if("1"===e.passenger_id_type_code)e.passengerInfo=n[e.passenger_id_type_code]+" "+t(e.passenger_id_no,6,8);else if(e.passenger_id_no){var a=/^([a-zA-Z]+)(\d*)/;if(e.passenger_id_no&&a.test(e.passenger_id_no)){var i=e.passenger_id_no.replace(a,"$1"),s=e.passenger_id_no.replace(a,"$2");e.passengerInfo=n[e.passenger_id_type_code]+" "+i+t(s,0,4)}else e.passengerInfo=n[e.passenger_id_type_code]+" "+t(e.passenger_id_no,2,4)}}))};i.convertOrderByView=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(e.pay_limit_time){var r=t.default.getDateFromString(e.pay_limit_time).getTime(),i=(new Date).getTime();e.server_current_time&&(i=e.server_current_time),e.limitTime=Math.floor((r-i)/1e3)}if(e.insurance_cost_total=e.insurance_cost_total&&e.insurance_cost_total/e.insurance_count,e.start_date_time&&e.arrive_date_time){e.departTime=e.start_date_time.substr(11,16);var n=t.default.getDateFromString(e.start_date_time),o=t.default.getDateFromString(e.arrive_date_time);e.startDateWeek=t.default.addDate(n,0)+" "+t.default.getWeekDay(n),e.arriveTime=e.arrive_date_time.substr(11,16),e.dayDiff=t.default.getDayDiff(n,o)}return e.run_time&&(e.runTime=s(e.run_time)),_(e.tickets),e.isPolling=[a.ORDERS_STATE.BOOKING_UNLOCK,a.ORDERS_STATE.BOOKING_LOCK_1,a.ORDERS_STATE.BOOKING_LOCK_2].includes(e.order_status_code),e},i.calcOrderTotalPrice=function(e){var t=0,r=e||{},a=r.orig_total_price,i=void 0===a?0:a,n=r.purchasing_cost_total,s=void 0===n?0:n,_=r.paperElectricCostList,o=void 0===_?[]:_,u=r.promotion_money,d=void 0===u?0:u;return i&&(t+=parseFloat(i)),s&&(t+=parseFloat(s)),o&&o.length>0&&o.forEach((function(e){var r=e.purchase>0?e.purchase:0,a=e.count>0?e.count:0;t+=r*a})),d>0&&(t-=d),t};exports.default=i;
},{isPage:false,isComponent:false,currentFile:'train/pages/order-view/view-utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("train/utils/owlPage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(r,t){return(0,e.page)(r,t)};var e=require("../../npm/@dp/owl-wxapp/es6/index.js");
},{isPage:false,isComponent:false,currentFile:'train/utils/owlPage.js'});$gwx97_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_0 || [];
function gz$gwx97_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_0=true;
var x=['./train/components/12306/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_0_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/components/12306/index.wxml'] = [$gwx97_XC_0, './train/components/12306/index.wxml'];else __wxAppCode__['train/components/12306/index.wxml'] = $gwx97_XC_0( './train/components/12306/index.wxml' );
	;__wxRoute = "train/components/12306/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/components/12306/index.js";define("train/components/12306/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../common/navigate"),a=e(require("../../common/lx"));Component({options:{styleIsolation:"apply-shared"},properties:{username:{type:String,value:""},password:{type:String,value:""},isShowFreeLogin:{type:Boolean,value:!1}},data:{},methods:{handleClick:function(){var e=this;a.default.setTag("traffic",{c_u9h19omk:{bid:"b_2d9e058g"}}),a.default.moduleClick("b_2d9e058g"),(0,t.goToPageLogin12306)({account12306:this.data.username,password:this.data.password,isShowFreeLogin:this.data.isShowFreeLogin}).then((function(t){var a=t.data,o=a.account12306,i=void 0===o?"":o,r=a.isSelectedFreeLogin;e.triggerEvent("login",{account12306:i,isSelectedFreeLogin:r})}))}}});
},{isPage:false,isComponent:true,currentFile:'train/components/12306/index.js'});require("train/components/12306/index.js");$gwx97_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_1 || [];
function gz$gwx97_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'appParameter']])
Z([3,'bindcontact'])
Z([3,'binderror'])
Z([3,'bindgetphonenumber'])
Z([3,'bindgetuserinfo'])
Z([3,'handleTap'])
Z([a,[3,'custom-class zan-btn '],[[2,'?:'],[[7],[3,'inGroup']],[1,'zan-btn--group'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isLast']],[1,'zan-btn--last'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'size']],[[2,'+'],[1,'zan-btn--'],[[7],[3,'size']]],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'size']],[1,'mini']],[1,'zan-btn--plain'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'plain']],[1,'zan-btn--plain'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'type']],[[2,'+'],[1,'zan-btn--'],[[7],[3,'type']]],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'loading']],[1,'zan-btn--loading'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'disabled']],[1,'zan-btn--disabled'],[1,'']]])
Z([[7],[3,'disabled']])
Z([3,'button-hover'])
Z([[7],[3,'hoverStartTime']])
Z([[7],[3,'hoverStayTime']])
Z([[7],[3,'hoverStopPropagation']])
Z([[7],[3,'lang']])
Z([[7],[3,'openType']])
Z([[7],[3,'sendMessageImg']])
Z([[7],[3,'sendMessagePath']])
Z([[7],[3,'sendMessageTitle']])
Z([[7],[3,'sessionFrom']])
Z([[7],[3,'showMessageCard']])
Z([3,'display: flex;flex-direction: row;align-items: center;justify-content: center;'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_1=true;
var x=['./train/components/btn/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_1_1()
var oD=_mz(z,'button',['appParameter',0,'bindcontact',1,'binderror',1,'bindgetphonenumber',2,'bindgetuserinfo',3,'bindtap',4,'class',5,'disabled',6,'hoverClass',7,'hoverStartTime',8,'hoverStayTime',9,'hoverStopPropagation',10,'lang',11,'openType',12,'sendMessageImg',13,'sendMessagePath',14,'sendMessageTitle',15,'sessionFrom',16,'showMessageCard',17,'style',18],[],e,s,gg)
var fE=_n('slot')
_(oD,fE)
_(r,oD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/components/btn/index.wxml'] = [$gwx97_XC_1, './train/components/btn/index.wxml'];else __wxAppCode__['train/components/btn/index.wxml'] = $gwx97_XC_1( './train/components/btn/index.wxml' );
	;__wxRoute = "train/components/btn/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/components/btn/index.js";define("train/components/btn/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./native-button-behaviors");Component({externalClasses:["custom-class"],behaviors:[t],relations:{"../btn-group/index":{type:"parent",linked:function(){this.setData({inGroup:!0})},unlinked:function(){this.setData({inGroup:!1})}}},properties:{type:{type:String,value:""},size:{type:String,value:""},plain:{type:Boolean,value:!1},disabled:{type:Boolean,value:!1},loading:{type:Boolean,value:!1}},data:{inGroup:!1,isLast:!1},methods:{handleTap:function(){this.data.disabled?this.triggerEvent("disabledclick"):this.triggerEvent("btnclick")},switchLastButtonStatus:function(){var t=arguments.length>0&&void 0!==arguments[0]&&arguments[0];this.setData({isLast:t})}}});
},{isPage:false,isComponent:true,currentFile:'train/components/btn/index.js'});require("train/components/btn/index.js");$gwx97_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_2 || [];
function gz$gwx97_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'pop pop--'],[[7],[3,'type']],[3,' '],[[2,'?:'],[[7],[3,'show']],[1,'pop--show'],[1,'']]])
Z([[7],[3,'overlay']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_2=true;
var x=['./train/components/common/pop-manager/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_2_1()
var hG=_n('view')
_rz(z,hG,'class',0,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,1,e,s,gg)){oH.wxVkey=1
}
var cI=_n('slot')
_(hG,cI)
oH.wxXCkey=1
_(r,hG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/components/common/pop-manager/index.wxml'] = [$gwx97_XC_2, './train/components/common/pop-manager/index.wxml'];else __wxAppCode__['train/components/common/pop-manager/index.wxml'] = $gwx97_XC_2( './train/components/common/pop-manager/index.wxml' );
	;__wxRoute = "train/components/common/pop-manager/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/components/common/pop-manager/index.js";define("train/components/common/pop-manager/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{show:{type:Boolean,value:!1},overlay:{type:Boolean,value:!0},showOverlay:{type:Boolean,value:!0},type:{type:String,value:"center"}},methods:{handleMaskClick:function(){this.triggerEvent("clickmask",{})}}});
},{isPage:false,isComponent:true,currentFile:'train/components/common/pop-manager/index.js'});require("train/components/common/pop-manager/index.js");$gwx97_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_3 || [];
function gz$gwx97_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'center'])
Z([3,'zan-dialog--container'])
Z([[7],[3,'title']])
Z([[7],[3,'buttons']])
Z([3,'index'])
Z([3,'handleButtonClick'])
Z([3,'zan-dialog__button'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,0]],[1,'zan-dialog__button-inside--first'],[1,'zan-dialog__button-inside']])
Z([[6],[[7],[3,'item']],[3,'type']])
Z([[6],[[7],[3,'item']],[3,'openType']])
Z([[6],[[7],[3,'item']],[3,'tag']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_3=true;
var x=['./train/components/dialog/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_3_1()
var lK=_mz(z,'pop-manager',['show',0,'type',1],[],e,s,gg)
var aL=_n('view')
_rz(z,aL,'class',2,e,s,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,3,e,s,gg)){tM.wxVkey=1
}
var eN=_v()
_(aL,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_mz(z,'zan-button',['bind:btnclick',6,'class',1,'customClass',2,'data-type',3,'openType',4],[],xQ,oP,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,11,xQ,oP,gg)){hU.wxVkey=1
}
hU.wxXCkey=1
_(oR,cT)
return oR
}
eN.wxXCkey=4
_2z(z,4,bO,e,s,gg,eN,'item','index','index')
tM.wxXCkey=1
_(lK,aL)
_(r,lK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/components/dialog/index.wxml'] = [$gwx97_XC_3, './train/components/dialog/index.wxml'];else __wxAppCode__['train/components/dialog/index.wxml'] = $gwx97_XC_3( './train/components/dialog/index.wxml' );
	;__wxRoute = "train/components/dialog/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/components/dialog/index.js";define("train/components/dialog/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=function(){};Component({properties:{},data:{title:"",buttons:[],message:" ",selector:"#zan-dialog",buttonsShowVertical:!1,showConfirmButton:!0,confirmButtonText:"确定",confirmButtonColor:"#3CC51F",showCancelButton:!1,cancelButtonText:"取消",cancelButtonColor:"#333",key:"",show:!1,showCustomBtns:!1,promiseFunc:{},messageAlign:"left"},methods:{handleButtonClick:function(o){var e=(o.currentTarget||{}).dataset||{},n=this.data.promiseFunc||{},s=n.resolve||t,a=n.reject;this.setData({show:!1}),this.data.showCustomBtns?s({type:e.type}):"confirm"===e.type?s({type:"confirm"}):(a||t)({type:"cancel"})}}});
},{isPage:false,isComponent:true,currentFile:'train/components/dialog/index.js'});require("train/components/dialog/index.js");$gwx97_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_4 || [];
function gz$gwx97_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'error-page-image'])
Z([[7],[3,'bgImage']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_4=true;
var x=['./train/components/error-page/error-page.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_4_1()
var cW=_mz(z,'image',['class',0,'src',1],[],e,s,gg)
_(r,cW)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/components/error-page/error-page.wxml'] = [$gwx97_XC_4, './train/components/error-page/error-page.wxml'];else __wxAppCode__['train/components/error-page/error-page.wxml'] = $gwx97_XC_4( './train/components/error-page/error-page.wxml' );
	;__wxRoute = "train/components/error-page/error-page";__wxRouteBegin = true;__wxAppCurrentFile__="train/components/error-page/error-page.js";define("train/components/error-page/error-page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{errorTips:{type:String,value:"系统异常"},bgImage:{type:String,value:"https://p1.meituan.net/travelcube/55a8013b4df0616abd99610dad34058330707.png"}}});
},{isPage:false,isComponent:true,currentFile:'train/components/error-page/error-page.js'});require("train/components/error-page/error-page.js");$gwx97_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_5 || [];
function gz$gwx97_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'fillPassengerInfo']],[3,'isShowFillPassengerModal']])
Z([3,'modal-content'])
Z([3,'showPayDetailHandler'])
Z([3,'close-icon'])
Z([3,'https://p0.meituan.net/travelcube/38d3f9637ec07438cd65d4de4c4323961719.png'])
Z([3,'fill-container'])
Z([[7],[3,'showErrorMessage']])
Z([3,'clearPhoneHandler'])
Z([3,'clear'])
Z([3,'https://p0.meituan.net/travelcube/83ca764bd3fc487f806f096521813b3c361.png@32w_32h_80q'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_5=true;
var x=['./train/components/fill-passenger-id/fill-passenger-id.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_5_1()
var lY=_v()
_(r,lY)
if(_oz(z,0,e,s,gg)){lY.wxVkey=1
var aZ=_n('view')
_rz(z,aZ,'class',1,e,s,gg)
var t1=_mz(z,'image',['bindtap',2,'class',1,'src',2],[],e,s,gg)
_(aZ,t1)
var e2=_n('view')
_rz(z,e2,'class',5,e,s,gg)
var b3=_v()
_(e2,b3)
if(_oz(z,6,e,s,gg)){b3.wxVkey=1
}
var o4=_mz(z,'image',['bindtap',7,'class',1,'src',2],[],e,s,gg)
_(e2,o4)
b3.wxXCkey=1
_(aZ,e2)
_(lY,aZ)
}
lY.wxXCkey=1
lY.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/components/fill-passenger-id/fill-passenger-id.wxml'] = [$gwx97_XC_5, './train/components/fill-passenger-id/fill-passenger-id.wxml'];else __wxAppCode__['train/components/fill-passenger-id/fill-passenger-id.wxml'] = $gwx97_XC_5( './train/components/fill-passenger-id/fill-passenger-id.wxml' );
	;__wxRoute = "train/components/fill-passenger-id/fill-passenger-id";__wxRouteBegin = true;__wxAppCurrentFile__="train/components/fill-passenger-id/fill-passenger-id.js";define("train/components/fill-passenger-id/fill-passenger-id.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,s=e(require("../../common/utils")),r=require("../../common/request"),t=e(require("../../../npm/crypto-js/aes.js")),a=e(require("../../../npm/crypto-js/enc-utf8.js")),n=e(require("../../../npm/crypto-js/pad-pkcs7.js")),i=e(require("../../common/lx")),o=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0});Component({behaviors:[],properties:{fillPassengerInfo:{type:Object,value:{}}},data:{fillPassengerIdNo:"",showErrorMessage:!1},methods:{showPayDetailHandler:function(){this.triggerEvent("showFillPassengerId")},submitOrderHandler:function(){var e=this.data,t=e.fillPassengerIdNo,a=e.fillPassengerInfo.passenger||{};if(s.default.identityCodeValid(t)){var n={passengers:this.AESEncrypt(JSON.stringify([{passengerName:a.passenger_name,passengerIdNo:t,passengerIdTypeCode:a.passenger_id_type_code}]))};r.trainNetWork.post("/passenger/realNameAuth",n,{showBusinessError:!1,extractData:!1,query:n}).then((function(e){if(e&&0!==e.status)return o.showToast({title:e.message||"验证失败",icon:"none"}),void i.default.moduleClick("b_traffic_p4le6ure_mc",{result:e.status});i.default.moduleClick("b_traffic_p4le6ure_mc",{result:1})})),this.setData({fillPassengerIdNo:""}),this.triggerEvent("fillPassengerIdNo",t)}else this.setData({showErrorMessage:!0})},clearPhoneHandler:function(){this.setData({fillPassengerIdNo:""})},inputHanler:function(e){var s=e.detail.value||"";this.setData({fillPassengerIdNo:s.trim()})},handlePersonPhoneBlur:function(){this.data.fillPassengerIdNo||this.setData({showErrorMessage:!0})},AESEncrypt:function(e){var s=a.default.parse("oHpM:Wg-1wgJoUEg"),r=a.default.parse("8jq1gbW=l~b5c?yt"),i=a.default.parse(e);return t.default.encrypt(i,s,{iv:r,padding:n.default}).toString()}}});
},{isPage:false,isComponent:true,currentFile:'train/components/fill-passenger-id/fill-passenger-id.js'});require("train/components/fill-passenger-id/fill-passenger-id.js");$gwx97_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_6 || [];
function gz$gwx97_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'noop'])
Z([a,[3,'half-modal '],[[2,'?:'],[[7],[3,'show']],[1,'show'],[1,'']]])
Z([3,'half-modal-content'])
Z([a,[3,'height: '],[[7],[3,'height']]])
Z([[7],[3,'title']])
Z([3,'handleHide'])
Z([3,'close-btn'])
Z([3,'https://p0.meituan.net/travelcube/5929a27f26cbad6d3750eb46db8907fb4076.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_6=true;
var x=['./train/components/half-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_6_1()
var o6=_mz(z,'view',['catch:touchmove',0,'class',1],[],e,s,gg)
var f7=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var c8=_v()
_(f7,c8)
if(_oz(z,4,e,s,gg)){c8.wxVkey=1
var h9=_mz(z,'image',['bindtap',5,'class',1,'src',2],[],e,s,gg)
_(c8,h9)
}
var o0=_n('slot')
_(f7,o0)
c8.wxXCkey=1
c8.wxXCkey=3
_(o6,f7)
_(r,o6)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/components/half-modal/index.wxml'] = [$gwx97_XC_6, './train/components/half-modal/index.wxml'];else __wxAppCode__['train/components/half-modal/index.wxml'] = $gwx97_XC_6( './train/components/half-modal/index.wxml' );
	;__wxRoute = "train/components/half-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/components/half-modal/index.js";define("train/components/half-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{title:{type:String,value:""},height:{type:String,value:""},show:{type:Boolean,value:!1}},data:{},methods:{handleHide:function(){this.setData({show:!1}),this.triggerEvent("hide")},noop:function(){}}});
},{isPage:false,isComponent:true,currentFile:'train/components/half-modal/index.js'});require("train/components/half-modal/index.js");$gwx97_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_7 || [];
function gz$gwx97_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_7=true;
var x=['./train/components/loading/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_7_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/components/loading/index.wxml'] = [$gwx97_XC_7, './train/components/loading/index.wxml'];else __wxAppCode__['train/components/loading/index.wxml'] = $gwx97_XC_7( './train/components/loading/index.wxml' );
	;__wxRoute = "train/components/loading/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/components/loading/index.js";define("train/components/loading/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{isLoaded:{type:Boolean,value:!0}},data:{},methods:{}});
},{isPage:false,isComponent:true,currentFile:'train/components/loading/index.js'});require("train/components/loading/index.js");$gwx97_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_8 || [];
function gz$gwx97_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'paperInfoConfirm']],[3,'isShowModal']])
Z([3,'train-icon'])
Z([3,'https://p0.meituan.net/travelcube/eca501622d67256a6b18cc7247df419d5665.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_8=true;
var x=['./train/components/paper-info-confirm/paper-info-confirm.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_8_1()
var lCB=_v()
_(r,lCB)
if(_oz(z,0,e,s,gg)){lCB.wxVkey=1
var aDB=_mz(z,'image',['class',1,'src',1],[],e,s,gg)
_(lCB,aDB)
}
lCB.wxXCkey=1
lCB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/components/paper-info-confirm/paper-info-confirm.wxml'] = [$gwx97_XC_8, './train/components/paper-info-confirm/paper-info-confirm.wxml'];else __wxAppCode__['train/components/paper-info-confirm/paper-info-confirm.wxml'] = $gwx97_XC_8( './train/components/paper-info-confirm/paper-info-confirm.wxml' );
	;__wxRoute = "train/components/paper-info-confirm/paper-info-confirm";__wxRouteBegin = true;__wxAppCurrentFile__="train/components/paper-info-confirm/paper-info-confirm.js";define("train/components/paper-info-confirm/paper-info-confirm.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../common/lx"));Component({behaviors:[],properties:{paperInfoConfirm:{type:Object,value:{}}},methods:{showPaperInfoConfirmHandler:function(){var r=this.data.paperInfoConfirm.hasStudent,t=r?"b_traffic_sf4d7nws_mc":"b_traffic_0x7pc464_mc",n=r?{button_name:"返回修改"}:null;e.default.moduleClick(t,n),this.triggerEvent("paperInfoConfirm")},gotoSubmitOrderHandler:function(){this.triggerEvent("gotoSubmitOrder")}}});
},{isPage:false,isComponent:true,currentFile:'train/components/paper-info-confirm/paper-info-confirm.js'});require("train/components/paper-info-confirm/paper-info-confirm.js");$gwx97_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_9 || [];
function gz$gwx97_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'order-info '],[[2,'?:'],[[6],[[7],[3,'payDetail']],[3,'isShowPayDetal']],[1,''],[1,'pay-detail-list-animation']]])
Z([[2,'>'],[[6],[[6],[[7],[3,'payDetail']],[3,'seriveFeeList']],[3,'length']],[1,0]])
Z([[6],[[7],[3,'orderCoupon']],[3,'is_promotion']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_9=true;
var x=['./train/components/pay-detail/pay-detail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_9_1()
var eFB=_n('view')
_rz(z,eFB,'class',0,e,s,gg)
var bGB=_v()
_(eFB,bGB)
if(_oz(z,1,e,s,gg)){bGB.wxVkey=1
}
var oHB=_v()
_(eFB,oHB)
if(_oz(z,2,e,s,gg)){oHB.wxVkey=1
}
bGB.wxXCkey=1
oHB.wxXCkey=1
_(r,eFB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/components/pay-detail/pay-detail.wxml'] = [$gwx97_XC_9, './train/components/pay-detail/pay-detail.wxml'];else __wxAppCode__['train/components/pay-detail/pay-detail.wxml'] = $gwx97_XC_9( './train/components/pay-detail/pay-detail.wxml' );
	;__wxRoute = "train/components/pay-detail/pay-detail";__wxRouteBegin = true;__wxAppCurrentFile__="train/components/pay-detail/pay-detail.js";define("train/components/pay-detail/pay-detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({behaviors:[],properties:{payDetail:{type:Object,value:{}},orderCoupon:{type:Object,value:{}},orderPrice:{type:Number,value:0},payDetailText:{type:String,value:""}},methods:{noop:function(){},showPayDetailHandler:function(){this.triggerEvent("showPayDetail")},submitOrderHandler:function(){this.triggerEvent("submitOrder")}}});
},{isPage:false,isComponent:true,currentFile:'train/components/pay-detail/pay-detail.js'});require("train/components/pay-detail/pay-detail.js");$gwx97_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_10 || [];
function gz$gwx97_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_10=true;
var x=['./train/components/slider/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_10_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/components/slider/index.wxml'] = [$gwx97_XC_10, './train/components/slider/index.wxml'];else __wxAppCode__['train/components/slider/index.wxml'] = $gwx97_XC_10( './train/components/slider/index.wxml' );
	;__wxRoute = "train/components/slider/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/components/slider/index.js";define("train/components/slider/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0});Component({behaviors:[],properties:{value:{type:Number,value:0,observer:function(t){var e=this;t!==this.data.innerValue&&this.rect&&this.getRect().then((function(){var a=e.data,i=a.max,r=a.min;e.setData({innerValue:t,trackWidth:(t-r)/(i-r)*e.rect.width})})).catch((function(t){return t}))}},max:{type:Number,value:100},min:{type:Number,value:0},step:{type:Number,value:0},backgroundColor:{type:String,value:""}},data:{innerValue:0,trackWidth:"",thumbIsActive:!1},rect:{},startX:0,startValue:0,methods:{getRect:function(){var e=this;return new Promise((function(a){e.rect&&e.rect.width?a(e.rect):t.createSelectorQuery().in(e).select("#track").boundingClientRect((function(t){e.rect=t,a(t)})).exec()}))},handleTrackTap:function(){},handleThumbTouchStart:function(e){var a=this;t.createSelectorQuery().in(this).select("#track").boundingClientRect((function(t){a.rect=t})).exec();var i=e.touches[0].clientX;this.startX=i,this.startValue=this.data.value,this.setData({thumbIsActive:!0})},handletThumbTouchMove:function(t){var e=t.touches[0].clientX-this.startX,a=this.rect.width,i=this.data,r=i.max,n=i.min,c=i.step,h=Math.max(Math.min(this.startValue+e/a*(r-n),r),n),u=(h-n)/(r-n)*a;if(c>0&&(h=Math.round(h/c)*c),u!==this.data.trackWidth){var s=this.data.value;this.setData({innerValue:h,trackWidth:u}),h!==s&&this.triggerEvent("input",h)}},handleThumbTouchEnd:function(){var t=this.data,e=t.min,a=t.max,i=t.value;this.setData({thumbIsActive:!1,trackWidth:(i-e)/(a-e)*this.rect.width}),this.triggerEvent("change",i)}},attached:function(){var t=this;this.getRect().then((function(){var e=t.data,a=e.min,i=e.max,r=e.value;t.setData({trackWidth:(r-a)/(i-a)*t.rect.width})}))}});
},{isPage:false,isComponent:true,currentFile:'train/components/slider/index.js'});require("train/components/slider/index.js");$gwx97_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_11 || [];
function gz$gwx97_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'timeTable']],[3,'isShow']])
Z([3,'timeTableHandler'])
Z([3,'close-btn'])
Z([3,'https://p0.meituan.net/travelcube/6b552cca52dbc3cb27fd88c002eeaef8622.png@56w_56h_80q'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_11=true;
var x=['./train/components/time-table/time-table.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_11_1()
var fKB=_v()
_(r,fKB)
if(_oz(z,0,e,s,gg)){fKB.wxVkey=1
var cLB=_mz(z,'image',['bindtap',1,'class',1,'src',2],[],e,s,gg)
_(fKB,cLB)
}
fKB.wxXCkey=1
fKB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/components/time-table/time-table.wxml'] = [$gwx97_XC_11, './train/components/time-table/time-table.wxml'];else __wxAppCode__['train/components/time-table/time-table.wxml'] = $gwx97_XC_11( './train/components/time-table/time-table.wxml' );
	;__wxRoute = "train/components/time-table/time-table";__wxRouteBegin = true;__wxAppCurrentFile__="train/components/time-table/time-table.js";define("train/components/time-table/time-table.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({behaviors:[],properties:{timeTable:{type:Object,value:{}}},methods:{timeTableHandler:function(){this.triggerEvent("closeTimeTable")}}});
},{isPage:false,isComponent:true,currentFile:'train/components/time-table/time-table.js'});require("train/components/time-table/time-table.js");$gwx97_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_12 || [];
function gz$gwx97_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'content']])
Z([3,'noticeTipsHandler'])
Z([3,'t-tips'])
Z([a,[3,'background-color: '],[[7],[3,'backgroundColor']],[3,';']])
Z([3,'t-tips-icon'])
Z([[7],[3,'iconUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_12=true;
var x=['./train/components/tips/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_12_1()
var oNB=_v()
_(r,oNB)
if(_oz(z,0,e,s,gg)){oNB.wxVkey=1
var cOB=_mz(z,'view',['bindtap',1,'class',1,'style',2],[],e,s,gg)
var oPB=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(cOB,oPB)
_(oNB,cOB)
}
oNB.wxXCkey=1
oNB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/components/tips/index.wxml'] = [$gwx97_XC_12, './train/components/tips/index.wxml'];else __wxAppCode__['train/components/tips/index.wxml'] = $gwx97_XC_12( './train/components/tips/index.wxml' );
	;__wxRoute = "train/components/tips/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/components/tips/index.js";define("train/components/tips/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{content:String,iconUrl:{type:String,value:"https://p0.meituan.net/codeman/370af714d7f1b0b9f91df3d58670cfea1876.png"},color:{type:String,value:"#fff"},backgroundColor:{type:String,value:"#e64340"}},methods:{}});
},{isPage:false,isComponent:true,currentFile:'train/components/tips/index.js'});require("train/components/tips/index.js");$gwx97_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_13 || [];
function gz$gwx97_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_13=true;
var x=['./train/mp-pages/pages/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_13_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/mp-pages/pages/index/index.wxml'] = [$gwx97_XC_13, './train/mp-pages/pages/index/index.wxml'];else __wxAppCode__['train/mp-pages/pages/index/index.wxml'] = $gwx97_XC_13( './train/mp-pages/pages/index/index.wxml' );
	;__wxRoute = "train/mp-pages/pages/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/mp-pages/pages/index/index.js";define("train/mp-pages/pages/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../common/lx")),r=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),i=require("../../../../npm/@mtfe/archer/dist/es6/index.js").page,a=require("../../../common/utils").qs;i({data:{},onLoad:function(){var i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};r.hideLoading(),e.default.pageView("c_traffic_be0lxryx",{pagesource:"index"},{category:"traffic"}),r.redirectTo({url:"/train/pages/grab-index/index".concat(a(i))})}});
},{isPage:true,isComponent:true,currentFile:'train/mp-pages/pages/index/index.js'});require("train/mp-pages/pages/index/index.js");$gwx97_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_14 || [];
function gz$gwx97_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_14=true;
var x=['./train/mp-pages/pages/login-12306/login-12306.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_14_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/mp-pages/pages/login-12306/login-12306.wxml'] = [$gwx97_XC_14, './train/mp-pages/pages/login-12306/login-12306.wxml'];else __wxAppCode__['train/mp-pages/pages/login-12306/login-12306.wxml'] = $gwx97_XC_14( './train/mp-pages/pages/login-12306/login-12306.wxml' );
	;__wxRoute = "train/mp-pages/pages/login-12306/login-12306";__wxRouteBegin = true;__wxAppCurrentFile__="train/mp-pages/pages/login-12306/login-12306.js";define("train/mp-pages/pages/login-12306/login-12306.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../common/lx")),r=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),i=require("../../../../npm/@mtfe/archer/dist/es6/index.js").page,a=require("../../../common/utils").qs;i({data:{},onLoad:function(){var i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};e.default.pageView("c_traffic_be0lxryx",{pagesource:"login-12306"},{category:"traffic"}),r.hideLoading(),r.redirectTo({url:"/train/pages/login-12306/index".concat(a(i))})}});
},{isPage:true,isComponent:true,currentFile:'train/mp-pages/pages/login-12306/login-12306.js'});require("train/mp-pages/pages/login-12306/login-12306.js");$gwx97_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_15 || [];
function gz$gwx97_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_15=true;
var x=['./train/mp-pages/pages/order-view/order-view.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_15_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/mp-pages/pages/order-view/order-view.wxml'] = [$gwx97_XC_15, './train/mp-pages/pages/order-view/order-view.wxml'];else __wxAppCode__['train/mp-pages/pages/order-view/order-view.wxml'] = $gwx97_XC_15( './train/mp-pages/pages/order-view/order-view.wxml' );
	;__wxRoute = "train/mp-pages/pages/order-view/order-view";__wxRouteBegin = true;__wxAppCurrentFile__="train/mp-pages/pages/order-view/order-view.js";define("train/mp-pages/pages/order-view/order-view.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../common/lx")),r=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),i=require("../../../../npm/@mtfe/archer/dist/es6/index.js").page,a=require("../../../common/utils").qs;i({data:{},onLoad:function(){var i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};e.default.pageView("c_traffic_be0lxryx",{pagesource:"order-view"},{category:"traffic"}),r.hideLoading(),r.redirectTo({url:"/train/pages/order-view/index".concat(a(i))})}});
},{isPage:true,isComponent:true,currentFile:'train/mp-pages/pages/order-view/order-view.js'});require("train/mp-pages/pages/order-view/order-view.js");$gwx97_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_16 || [];
function gz$gwx97_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_16=true;
var x=['./train/mp-pages/pages/qorder-view/qorder-view.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_16_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/mp-pages/pages/qorder-view/qorder-view.wxml'] = [$gwx97_XC_16, './train/mp-pages/pages/qorder-view/qorder-view.wxml'];else __wxAppCode__['train/mp-pages/pages/qorder-view/qorder-view.wxml'] = $gwx97_XC_16( './train/mp-pages/pages/qorder-view/qorder-view.wxml' );
	;__wxRoute = "train/mp-pages/pages/qorder-view/qorder-view";__wxRouteBegin = true;__wxAppCurrentFile__="train/mp-pages/pages/qorder-view/qorder-view.js";define("train/mp-pages/pages/qorder-view/qorder-view.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../common/lx")),r=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),i=require("../../../../npm/@mtfe/archer/dist/es6/index.js").page,a=require("../../../common/utils").qs;i({data:{},onLoad:function(){var i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};e.default.pageView("c_traffic_be0lxryx",{pagesource:"qorder-view"},{category:"traffic"}),r.hideLoading(),r.redirectTo({url:"/train/pages/grab-order-status/index".concat(a(i))})}});
},{isPage:true,isComponent:true,currentFile:'train/mp-pages/pages/qorder-view/qorder-view.js'});require("train/mp-pages/pages/qorder-view/qorder-view.js");$gwx97_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_17 || [];
function gz$gwx97_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_17=true;
var x=['./train/mp-pages/pages/submit/submit.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_17_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/mp-pages/pages/submit/submit.wxml'] = [$gwx97_XC_17, './train/mp-pages/pages/submit/submit.wxml'];else __wxAppCode__['train/mp-pages/pages/submit/submit.wxml'] = $gwx97_XC_17( './train/mp-pages/pages/submit/submit.wxml' );
	;__wxRoute = "train/mp-pages/pages/submit/submit";__wxRouteBegin = true;__wxAppCurrentFile__="train/mp-pages/pages/submit/submit.js";define("train/mp-pages/pages/submit/submit.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../common/lx")),r=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),i=require("../../../../npm/@mtfe/archer/dist/es6/index.js").page,t=require("../../../common/utils").qs;i({data:{},onLoad:function(){var i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};e.default.pageView("c_traffic_be0lxryx",{pagesource:"submit"},{category:"traffic"}),r.hideLoading(),r.redirectTo({url:"/train/pages/grab-submit/index".concat(t(i))})}});
},{isPage:true,isComponent:true,currentFile:'train/mp-pages/pages/submit/submit.js'});require("train/mp-pages/pages/submit/submit.js");$gwx97_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_18 || [];
function gz$gwx97_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_18=true;
var x=['./train/mp-pages/pages/train-list/train-list.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_18_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/mp-pages/pages/train-list/train-list.wxml'] = [$gwx97_XC_18, './train/mp-pages/pages/train-list/train-list.wxml'];else __wxAppCode__['train/mp-pages/pages/train-list/train-list.wxml'] = $gwx97_XC_18( './train/mp-pages/pages/train-list/train-list.wxml' );
	;__wxRoute = "train/mp-pages/pages/train-list/train-list";__wxRouteBegin = true;__wxAppCurrentFile__="train/mp-pages/pages/train-list/train-list.js";define("train/mp-pages/pages/train-list/train-list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../common/lx")),r=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),i=require("../../../../npm/@mtfe/archer/dist/es6/index.js").page,t=require("../../../common/utils").qs;i({data:{},onLoad:function(){var i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};e.default.pageView("c_traffic_be0lxryx",{pagesource:"train-list"},{category:"traffic"}),r.hideLoading(),r.redirectTo({url:"/train/pages/grab-select-train/index".concat(t(i))})}});
},{isPage:true,isComponent:true,currentFile:'train/mp-pages/pages/train-list/train-list.js'});require("train/mp-pages/pages/train-list/train-list.js");$gwx97_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_19 || [];
function gz$gwx97_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_19=true;
var x=['./train/mp-pages/pages/train-seat/train-seat.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_19_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/mp-pages/pages/train-seat/train-seat.wxml'] = [$gwx97_XC_19, './train/mp-pages/pages/train-seat/train-seat.wxml'];else __wxAppCode__['train/mp-pages/pages/train-seat/train-seat.wxml'] = $gwx97_XC_19( './train/mp-pages/pages/train-seat/train-seat.wxml' );
	;__wxRoute = "train/mp-pages/pages/train-seat/train-seat";__wxRouteBegin = true;__wxAppCurrentFile__="train/mp-pages/pages/train-seat/train-seat.js";define("train/mp-pages/pages/train-seat/train-seat.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../common/lx")),r=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),a=require("../../../../npm/@mtfe/archer/dist/es6/index.js").page,i=require("../../../common/utils").qs;a({data:{},onLoad:function(){var a=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};e.default.pageView("c_traffic_be0lxryx",{pagesource:"train-seat"},{category:"traffic"}),r.hideLoading(),r.redirectTo({url:"/train/pages/grab-select-seat/index".concat(i(a))})}});
},{isPage:true,isComponent:true,currentFile:'train/mp-pages/pages/train-seat/train-seat.js'});require("train/mp-pages/pages/train-seat/train-seat.js");$gwx97_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_20 || [];
function gz$gwx97_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_20=true;
var x=['./train/mp-pages/pages/voucher-info/voucher-info.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_20_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/mp-pages/pages/voucher-info/voucher-info.wxml'] = [$gwx97_XC_20, './train/mp-pages/pages/voucher-info/voucher-info.wxml'];else __wxAppCode__['train/mp-pages/pages/voucher-info/voucher-info.wxml'] = $gwx97_XC_20( './train/mp-pages/pages/voucher-info/voucher-info.wxml' );
	;__wxRoute = "train/mp-pages/pages/voucher-info/voucher-info";__wxRouteBegin = true;__wxAppCurrentFile__="train/mp-pages/pages/voucher-info/voucher-info.js";define("train/mp-pages/pages/voucher-info/voucher-info.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../common/lx")),r=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),i=require("../../../../npm/@mtfe/archer/dist/es6/index.js").page,a=require("../../../common/utils").qs;i({data:{},onLoad:function(){var i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};e.default.pageView("c_traffic_be0lxryx",{pagesource:"voucher-info"},{category:"traffic"}),r.hideLoading(),r.redirectTo({url:"/train/pages/voucher-info/index".concat(a(i))})}});
},{isPage:true,isComponent:true,currentFile:'train/mp-pages/pages/voucher-info/voucher-info.js'});require("train/mp-pages/pages/voucher-info/voucher-info.js");$gwx97_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_21 || [];
function gz$gwx97_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_21=true;
var x=['./train/mp-pages/pages/voucher/voucher.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_21_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/mp-pages/pages/voucher/voucher.wxml'] = [$gwx97_XC_21, './train/mp-pages/pages/voucher/voucher.wxml'];else __wxAppCode__['train/mp-pages/pages/voucher/voucher.wxml'] = $gwx97_XC_21( './train/mp-pages/pages/voucher/voucher.wxml' );
	;__wxRoute = "train/mp-pages/pages/voucher/voucher";__wxRouteBegin = true;__wxAppCurrentFile__="train/mp-pages/pages/voucher/voucher.js";define("train/mp-pages/pages/voucher/voucher.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../common/lx")),r=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),i=require("../../../../npm/@mtfe/archer/dist/es6/index.js").page,a=require("../../../common/utils").qs;i({data:{},onLoad:function(){var i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};e.default.pageView("c_traffic_be0lxryx",{pagesource:"voucher"},{category:"traffic"}),r.hideLoading(),r.redirectTo({url:"/train/pages/voucher/index".concat(a(i))})}});
},{isPage:true,isComponent:true,currentFile:'train/mp-pages/pages/voucher/voucher.js'});require("train/mp-pages/pages/voucher/voucher.js");$gwx97_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_22 || [];
function gz$gwx97_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_22=true;
var x=['./train/mp-pages/pages/wechat-withhold/wechat-withhold.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_22_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/mp-pages/pages/wechat-withhold/wechat-withhold.wxml'] = [$gwx97_XC_22, './train/mp-pages/pages/wechat-withhold/wechat-withhold.wxml'];else __wxAppCode__['train/mp-pages/pages/wechat-withhold/wechat-withhold.wxml'] = $gwx97_XC_22( './train/mp-pages/pages/wechat-withhold/wechat-withhold.wxml' );
	;__wxRoute = "train/mp-pages/pages/wechat-withhold/wechat-withhold";__wxRouteBegin = true;__wxAppCurrentFile__="train/mp-pages/pages/wechat-withhold/wechat-withhold.js";define("train/mp-pages/pages/wechat-withhold/wechat-withhold.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../common/lx")),r=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),i=require("../../../../npm/@mtfe/archer/dist/es6/index.js").page,t=require("../../../common/utils").qs;i({data:{},onLoad:function(){var i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};e.default.pageView("c_traffic_be0lxryx",{pagesource:"wechat-withhold"},{category:"traffic"}),r.hideLoading(),r.redirectTo({url:"/train/pages/wechat-withhold/index".concat(t(i))})}});
},{isPage:true,isComponent:true,currentFile:'train/mp-pages/pages/wechat-withhold/wechat-withhold.js'});require("train/mp-pages/pages/wechat-withhold/wechat-withhold.js");$gwx97_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_23 || [];
function gz$gwx97_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_23=true;
var x=['./train/mp-pages/pages/withhold-agreement/withhold-agreement.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_23_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/mp-pages/pages/withhold-agreement/withhold-agreement.wxml'] = [$gwx97_XC_23, './train/mp-pages/pages/withhold-agreement/withhold-agreement.wxml'];else __wxAppCode__['train/mp-pages/pages/withhold-agreement/withhold-agreement.wxml'] = $gwx97_XC_23( './train/mp-pages/pages/withhold-agreement/withhold-agreement.wxml' );
	;__wxRoute = "train/mp-pages/pages/withhold-agreement/withhold-agreement";__wxRouteBegin = true;__wxAppCurrentFile__="train/mp-pages/pages/withhold-agreement/withhold-agreement.js";define("train/mp-pages/pages/withhold-agreement/withhold-agreement.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../common/lx")),r=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),i=require("../../../../npm/@mtfe/archer/dist/es6/index.js").page,t=require("../../../common/utils").qs;i({data:{},onLoad:function(){var i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};e.default.pageView("c_traffic_be0lxryx",{pagesource:"withhold-agreement"},{category:"traffic"}),r.hideLoading(),r.redirectTo({url:"/train/pages/license-withhold/index".concat(t(i))})}});
},{isPage:true,isComponent:true,currentFile:'train/mp-pages/pages/withhold-agreement/withhold-agreement.js'});require("train/mp-pages/pages/withhold-agreement/withhold-agreement.js");$gwx97_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_24 || [];
function gz$gwx97_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'buy-terms'])
Z([[7],[3,'scrollTop']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_24=true;
var x=['./train/pages/buy-terms/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_24_1()
var c3B=_mz(z,'scroll-view',['scrollWithAnimation',-1,'scrollY',-1,'class',0,'scrollIntoView',1],[],e,s,gg)
_(r,c3B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/buy-terms/index.wxml'] = [$gwx97_XC_24, './train/pages/buy-terms/index.wxml'];else __wxAppCode__['train/pages/buy-terms/index.wxml'] = $gwx97_XC_24( './train/pages/buy-terms/index.wxml' );
	;__wxRoute = "train/pages/buy-terms/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/buy-terms/index.js";define("train/pages/buy-terms/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=e(require("../../common/lx")),l=e(require("../../utils/owlPage")),t=require("../../../npm/@mtfe/archer/dist/es6/index.js").page;(0,l.default)({data:{scrollTop:"q1"},onLoad:function(e){this.setData({scrollTop:e.scroll_id||"q1"}),r.default.pageView("c_n4hlwygr")}},t);
},{isPage:true,isComponent:true,currentFile:'train/pages/buy-terms/index.js'});require("train/pages/buy-terms/index.js");$gwx97_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_25 || [];
function gz$gwx97_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'passenger-selected'])
Z([3,'passengerItem'])
Z([[6],[[7],[3,'passenger']],[3,'selectedPassengers']])
Z([3,'unique'])
Z([3,'passenger-item'])
Z([3,'delPassengerHandler'])
Z([3,'icon-delete'])
Z([[7],[3,'index']])
Z([3,'icon-delete-image'])
Z([3,'https://p0.meituan.net/travelcube/3589aaeec83dbdc975a6fa3c763dbb15405.png@36w_36h_80q'])
Z([[6],[[7],[3,'passengerItem']],[3,'isShowStudentExplain']])
Z([3,'addAdultHandler'])
Z([3,'passenger-add'])
Z([3,'icon-add'])
Z([3,'https://p1.meituan.net/travelcube/de3a44fe3f75eafddd341af4d4903157598.png@36w_36h_80q'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_25=true;
var x=['./train/pages/buy/components/passenger-selected/passenger-selected.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_25_1()
var l5B=_n('view')
_rz(z,l5B,'class',0,e,s,gg)
var a6B=_v()
_(l5B,a6B)
var t7B=function(b9B,e8B,o0B,gg){
var oBC=_n('view')
_rz(z,oBC,'class',4,b9B,e8B,gg)
var cDC=_mz(z,'view',['bindtap',5,'class',1,'data-index',2],[],b9B,e8B,gg)
var hEC=_mz(z,'image',['class',8,'src',1],[],b9B,e8B,gg)
_(cDC,hEC)
_(oBC,cDC)
var fCC=_v()
_(oBC,fCC)
if(_oz(z,10,b9B,e8B,gg)){fCC.wxVkey=1
}
fCC.wxXCkey=1
_(o0B,oBC)
return o0B
}
a6B.wxXCkey=4
_2z(z,2,t7B,e,s,gg,a6B,'passengerItem','index','unique')
var oFC=_mz(z,'view',['catchtap',11,'class',1],[],e,s,gg)
var cGC=_mz(z,'image',['class',13,'src',1],[],e,s,gg)
_(oFC,cGC)
_(l5B,oFC)
_(r,l5B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/buy/components/passenger-selected/passenger-selected.wxml'] = [$gwx97_XC_25, './train/pages/buy/components/passenger-selected/passenger-selected.wxml'];else __wxAppCode__['train/pages/buy/components/passenger-selected/passenger-selected.wxml'] = $gwx97_XC_25( './train/pages/buy/components/passenger-selected/passenger-selected.wxml' );
	;__wxRoute = "train/pages/buy/components/passenger-selected/passenger-selected";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/buy/components/passenger-selected/passenger-selected.js";define("train/pages/buy/components/passenger-selected/passenger-selected.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../common/navigate"),r=e(require("../../../../common/lx"));Component({behaviors:[],relations:{"../buy/buy":{type:"parent"}},properties:{passenger:{type:Object},isPassengerPullTriggered:{type:Boolean},studentDescriptionLink:{type:String,value:""}},data:{},methods:{delPassengerHandler:function(e){var t=e.currentTarget.dataset.index;this.triggerEvent("delPassenger",{index:t})},addAdultHandler:function(){this.triggerEvent("addAdult")},clickStudentExplain:function(){r.default.moduleClick("b_traffic_00dk74ki_mc"),(0,t.goToPageRemoteUrl)(this.data.studentDescriptionLink)}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/buy/components/passenger-selected/passenger-selected.js'});require("train/pages/buy/components/passenger-selected/passenger-selected.js");$gwx97_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_26 || [];
function gz$gwx97_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'seat-opt-normal'])
Z([3,'seat-opt-normal-container'])
Z([3,'seat-opt-background'])
Z([3,'https://p1.meituan.net/travelcube/1c414c55580574a956eefa059f17a66f12540.png@750w_80q'])
Z([3,'seat-opt-container'])
Z([3,'seat-opt-card'])
Z([3,'seat-opt-card-icon'])
Z([[6],[[7],[3,'normalSeatInfo']],[3,'selectSeatIcon']])
Z([3,'gotoExplain'])
Z([3,'https://p0.meituan.net/travelcube/d8851820544e675780723dd1484e1c26599.png'])
Z([3,'index'])
Z([3,'seat'])
Z([[7],[3,'customeSeatList']])
Z(z[10])
Z([3,'select-seats-item-count'])
Z([3,'minusSelectSeatHandler'])
Z([3,'select-seats-item-icon'])
Z([[7],[3,'seat']])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'seat']],[3,'count']],[1,0]],[1,'https://p0.meituan.net/travelcube/9fd5cf1ce0083d1fa3c246dfaa8a175e165.png'],[1,'https://p0.meituan.net/travelcube/5ecd5d70ee9b2a0ac2501f3f9a2315af165.png']])
Z([3,'addSelectSeatHandler'])
Z(z[16])
Z(z[17])
Z([[6],[[7],[3,'normalSeatInfo']],[3,'plusIcon']])
Z([[2,'>'],[[7],[3,'selectNormalSeatCount']],[1,0]])
Z(z[23])
Z([3,'gotoRefundExplain'])
Z([3,'https://p0.meituan.net/travelcube/7b0806f8b7bea32c616124d8b4da38d0695.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_26=true;
var x=['./train/pages/buy/components/seat-opt-normal/seat-opt-normal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_26_1()
var lIC=_n('view')
_rz(z,lIC,'class',0,e,s,gg)
var tKC=_n('view')
_rz(z,tKC,'class',1,e,s,gg)
var eLC=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(tKC,eLC)
var bMC=_n('view')
_rz(z,bMC,'class',4,e,s,gg)
var xOC=_n('view')
_rz(z,xOC,'class',5,e,s,gg)
var oPC=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(xOC,oPC)
var fQC=_mz(z,'image',['bindtap',8,'src',1],[],e,s,gg)
_(xOC,fQC)
_(bMC,xOC)
var cRC=_v()
_(bMC,cRC)
var hSC=function(cUC,oTC,oVC,gg){
var aXC=_n('view')
_rz(z,aXC,'class',14,cUC,oTC,gg)
var tYC=_mz(z,'image',['catchtap',15,'class',1,'data-seat',2,'src',3],[],cUC,oTC,gg)
_(aXC,tYC)
var eZC=_mz(z,'image',['catchtap',19,'class',1,'data-seat',2,'src',3],[],cUC,oTC,gg)
_(aXC,eZC)
_(oVC,aXC)
return oVC
}
cRC.wxXCkey=4
_2z(z,12,hSC,e,s,gg,cRC,'seat','index','index')
var oNC=_v()
_(bMC,oNC)
if(_oz(z,23,e,s,gg)){oNC.wxVkey=1
}
oNC.wxXCkey=1
_(tKC,bMC)
_(lIC,tKC)
var aJC=_v()
_(lIC,aJC)
if(_oz(z,24,e,s,gg)){aJC.wxVkey=1
var b1C=_mz(z,'image',['bindtap',25,'src',1],[],e,s,gg)
_(aJC,b1C)
}
aJC.wxXCkey=1
aJC.wxXCkey=3
_(r,lIC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/buy/components/seat-opt-normal/seat-opt-normal.wxml'] = [$gwx97_XC_26, './train/pages/buy/components/seat-opt-normal/seat-opt-normal.wxml'];else __wxAppCode__['train/pages/buy/components/seat-opt-normal/seat-opt-normal.wxml'] = $gwx97_XC_26( './train/pages/buy/components/seat-opt-normal/seat-opt-normal.wxml' );
	;__wxRoute = "train/pages/buy/components/seat-opt-normal/seat-opt-normal";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/buy/components/seat-opt-normal/seat-opt-normal.js";define("train/pages/buy/components/seat-opt-normal/seat-opt-normal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../common/navigate"),a=e(require("../../../../common/lx"));Component({behaviors:[],properties:{normalSeatInfo:{type:Object,value:{}},customeSeatList:{type:Array,value:[]},selectNormalSeatCount:{type:Number,value:0}},data:{seatList:[]},methods:{addSelectSeatHandler:function(e){var t=e.currentTarget.dataset.seat;this.triggerEvent("addSelectSeat",t)},minusSelectSeatHandler:function(e){var t=e.currentTarget.dataset.seat;this.triggerEvent("minusSelectSeat",t)},changeAgreementStatus:function(e){var t=(e.detail||{}).value;console.log("value: ",t),t&&a.default.moduleClick("b_traffic_ahfrzp4m_mc"),this.triggerEvent("changeAgreementStatus",t)},gotoExplain:function(){a.default.moduleClick("b_traffic_qdsw2ozd_mc",{service_type:"指定座席"}),(0,t.goToPageRemoteUrl)(this.data.normalSeatInfo.functionMean)},gotoRefundExplain:function(){a.default.moduleClick("b_traffic_qdsw2ozd_mc",{service_type:"退改说明"}),(0,t.goToPageRemoteUrl)(this.data.normalSeatInfo.functionMean)}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/buy/components/seat-opt-normal/seat-opt-normal.js'});require("train/pages/buy/components/seat-opt-normal/seat-opt-normal.js");$gwx97_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_27 || [];
function gz$gwx97_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'passengerItem'])
Z([[2,'?:'],[[2,'>'],[[6],[[6],[[7],[3,'passenger']],[3,'selectedPassengers']],[3,'length']],[1,1]],[1,2],[1,1]])
Z([3,'index'])
Z([a,[3,'seat-list '],[[2,'?:'],[[2,'>'],[[7],[3,'passengerItem']],[1,0]],[1,'seat-list-2'],[1,'']],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'>'],[[6],[[6],[[7],[3,'passenger']],[3,'selectedPassengers']],[3,'length']],[1,1]],[[2,'==='],[[7],[3,'passengerItem']],[1,0]]],[1,'seat-list-1'],[1,'']]])
Z([[2,'?:'],[[2,'>'],[[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[3,'length']],[1,4]],[1,3],[1,2]])
Z(z[2])
Z([3,'selectSeatRowLineHandler'])
Z([3,'img'])
Z([[2,'+'],[[7],[3,'index']],[[2,'*'],[[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[3,'length']],[[7],[3,'passengerItem']]]])
Z([[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[[7],[3,'index']]])
Z([[2,'+'],[[7],[3,'passengerItem']],[1,1]])
Z([3,'seat-image'])
Z([[6],[[6],[[7],[3,'seatIndex']],[3,'seatImageUrl']],[[2,'+'],[[7],[3,'index']],[[2,'*'],[[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[3,'length']],[[7],[3,'passengerItem']]]]])
Z([[2,'?:'],[[2,'<'],[[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[3,'length']],[1,4]],[1,1],[1,2]])
Z(z[2])
Z(z[6])
Z(z[7])
Z([[2,'+'],[[2,'+'],[[7],[3,'index']],[[6],[[7],[3,'seatIndex']],[3,'addIndex']]],[[2,'*'],[[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[3,'length']],[[7],[3,'passengerItem']]]])
Z([[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[[2,'+'],[[7],[3,'index']],[[6],[[7],[3,'seatIndex']],[3,'addIndex']]]])
Z(z[10])
Z(z[11])
Z([[6],[[6],[[7],[3,'seatIndex']],[3,'seatImageUrl']],[[2,'+'],[[2,'+'],[[7],[3,'index']],[[6],[[7],[3,'seatIndex']],[3,'addIndex']]],[[2,'*'],[[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[3,'length']],[[7],[3,'passengerItem']]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_27=true;
var x=['./train/pages/buy/components/select-seat/select-seat.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_27_1()
var x3C=_v()
_(r,x3C)
var o4C=function(c6C,f5C,h7C,gg){
var c9C=_n('view')
_rz(z,c9C,'class',3,c6C,f5C,gg)
var o0C=_v()
_(c9C,o0C)
var lAD=function(tCD,aBD,eDD,gg){
var oFD=_mz(z,'view',['bindtap',6,'class',1,'data-index',2,'data-line',3,'data-row',4],[],tCD,aBD,gg)
var xGD=_mz(z,'image',['class',11,'src',1],[],tCD,aBD,gg)
_(oFD,xGD)
_(eDD,oFD)
return eDD
}
o0C.wxXCkey=4
_2z(z,4,lAD,c6C,f5C,gg,o0C,'item','index','index')
var oHD=_v()
_(c9C,oHD)
var fID=function(hKD,cJD,oLD,gg){
var oND=_mz(z,'view',['bindtap',15,'class',1,'data-index',2,'data-line',3,'data-row',4],[],hKD,cJD,gg)
var lOD=_mz(z,'image',['class',20,'src',1],[],hKD,cJD,gg)
_(oND,lOD)
_(oLD,oND)
return oLD
}
oHD.wxXCkey=4
_2z(z,13,fID,c6C,f5C,gg,oHD,'item','index','index')
_(h7C,c9C)
return h7C
}
x3C.wxXCkey=4
_2z(z,1,o4C,e,s,gg,x3C,'passengerItem','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/buy/components/select-seat/select-seat.wxml'] = [$gwx97_XC_27, './train/pages/buy/components/select-seat/select-seat.wxml'];else __wxAppCode__['train/pages/buy/components/select-seat/select-seat.wxml'] = $gwx97_XC_27( './train/pages/buy/components/select-seat/select-seat.wxml' );
	;__wxRoute = "train/pages/buy/components/select-seat/select-seat";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/buy/components/select-seat/select-seat.js";define("train/pages/buy/components/select-seat/select-seat.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({behaviors:[],properties:{selectSeatArr:{type:Array,value:[]},passenger:{type:Object,value:{}},seatIndex:{type:Object,value:{}},selectSeat:{type:Object,value:{}}},methods:{selectSeatRowLineHandler:function(e){this.triggerEvent("selectSeatRow",e)}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/buy/components/select-seat/select-seat.js'});require("train/pages/buy/components/select-seat/select-seat.js");$gwx97_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_28 || [];
function gz$gwx97_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_28=true;
var x=['./train/pages/buy/components/train-extendInfo/train-extendInfo.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_28_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/buy/components/train-extendInfo/train-extendInfo.wxml'] = [$gwx97_XC_28, './train/pages/buy/components/train-extendInfo/train-extendInfo.wxml'];else __wxAppCode__['train/pages/buy/components/train-extendInfo/train-extendInfo.wxml'] = $gwx97_XC_28( './train/pages/buy/components/train-extendInfo/train-extendInfo.wxml' );
	;__wxRoute = "train/pages/buy/components/train-extendInfo/train-extendInfo";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/buy/components/train-extendInfo/train-extendInfo.js";define("train/pages/buy/components/train-extendInfo/train-extendInfo.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=(0,require("../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../../common/lx"));Component({behaviors:[],properties:{isShowTrainDiscount:{type:Boolean,value:!1},usableDiscountList:{type:Array,value:[]},passenger:{type:Object,value:{}},selectedDiscount:{type:Object,value:{}},userSelectedDiscount:{type:Object,value:{}}},methods:{showDiscountList:function(){this.data.usableDiscountList.length>0&&(t.default.moduleClick("b_vvmo5z7r"),this.toggleTrainDiscount())},toggleTrainDiscount:function(){var t={};t=this.data.isShowTrainDiscount?{isShowTrainDiscount:!this.data.isShowTrainDiscount}:{isShowTrainDiscount:!this.data.isShowTrainDiscount,userSelectedDiscount:this.data.selectedDiscount},this.triggerEvent("refreshExtendInfo",t)},cancelDiscountSelection:function(){this.triggerEvent("refreshExtendInfo",{isShowTrainDiscount:!this.data.isShowTrainDiscount})},confirmDiscountSelection:function(){this.triggerEvent("refreshExtendInfo",{selectedDiscount:this.data.userSelectedDiscount||{},isShowTrainDiscount:!this.data.isShowTrainDiscount})},selectDiscountHandler:function(t){var e=t.currentTarget.dataset.index,i=this.data.usableDiscountList[e]||{};i.activityId===this.data.userSelectedDiscount.activityId?this.triggerEvent("refreshExtendInfo",{userSelectedDiscount:{}}):this.triggerEvent("refreshExtendInfo",{userSelectedDiscount:i})}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/buy/components/train-extendInfo/train-extendInfo.js'});require("train/pages/buy/components/train-extendInfo/train-extendInfo.js");$gwx97_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
},{isPage:false,isComponent:true,currentFile:'train/pages/buy/components/train-head/train-head.js'});require("train/pages/buy/components/train-head/train-head.js");$gwx97_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_30 || [];
function gz$gwx97_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'seatList']],[3,'length']])
Z([3,'train-seats-scroll-container'])
Z([[7],[3,'scrollLeft']])
Z([3,'true'])
Z([3,'index'])
Z([3,'seat'])
Z([[7],[3,'seatList']])
Z(z[4])
Z([3,'clickSeat'])
Z([a,[3,'train-seats-item '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'selectedSeat']],[3,'seat_type_name']],[[6],[[7],[3,'seat']],[3,'seat_type_name']]],[1,'train-seats-item-select'],[1,'']],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'seat']],[3,'seatBookable']]],[[2,'!'],[[6],[[7],[3,'seat']],[3,'canGrabTicket']]]],[1,'train-seats-disable'],[1,'']]])
Z([[2,'||'],[[6],[[7],[3,'seat']],[3,'seatBookable']],[[6],[[7],[3,'seat']],[3,'canGrabTicket']]])
Z([[7],[3,'index']])
Z([[7],[3,'seat']])
Z([[2,'==='],[[6],[[7],[3,'selectedSeat']],[3,'seat_type_name']],[[6],[[7],[3,'seat']],[3,'seat_type_name']]])
Z([3,'train-seats-item-selected-icon'])
Z([3,'https://p0.meituan.net/travelcube/79d20bc02c9dcf85234aca37cca03e18749.png@48w_48h_80q'])
Z([[2,'&&'],[[6],[[7],[3,'seat']],[3,'isSupportStudent']],[[7],[3,'isStudent']]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_30=true;
var x=['./train/pages/buy/components/train-seats/train-seats.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_30_1()
var oVD=_v()
_(r,oVD)
if(_oz(z,0,e,s,gg)){oVD.wxVkey=1
var fWD=_mz(z,'scroll-view',['class',1,'scrollLeft',1,'scrollX',2],[],e,s,gg)
var cXD=_v()
_(fWD,cXD)
var hYD=function(c1D,oZD,o2D,gg){
var a4D=_mz(z,'view',['bindtap',8,'class',1,'data-clickable',2,'data-index',3,'data-seat',4],[],c1D,oZD,gg)
var t5D=_v()
_(a4D,t5D)
if(_oz(z,13,c1D,oZD,gg)){t5D.wxVkey=1
var b7D=_mz(z,'image',['class',14,'src',1],[],c1D,oZD,gg)
_(t5D,b7D)
}
var e6D=_v()
_(a4D,e6D)
if(_oz(z,16,c1D,oZD,gg)){e6D.wxVkey=1
}
t5D.wxXCkey=1
t5D.wxXCkey=3
e6D.wxXCkey=1
_(o2D,a4D)
return o2D
}
cXD.wxXCkey=4
_2z(z,6,hYD,e,s,gg,cXD,'seat','index','index')
_(oVD,fWD)
}
oVD.wxXCkey=1
oVD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/buy/components/train-seats/train-seats.wxml'] = [$gwx97_XC_30, './train/pages/buy/components/train-seats/train-seats.wxml'];else __wxAppCode__['train/pages/buy/components/train-seats/train-seats.wxml'] = $gwx97_XC_30( './train/pages/buy/components/train-seats/train-seats.wxml' );
	;__wxRoute = "train/pages/buy/components/train-seats/train-seats";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/buy/components/train-seats/train-seats.js";define("train/pages/buy/components/train-seats/train-seats.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../../@babel/runtime/helpers/objectSpread2"),a=e(require("../../../../common/switches"));Component({behaviors:[],properties:{seats:{type:Array,value:[],observer:function(){this.formatSeatInfo()}},selectedSeat:{type:Object,value:{}},isStudent:{type:Boolean,value:!1}},data:{seatList:[],scrollLeft:0},methods:{formatSeatInfo:function(){var e=this,s=[];this.data.seats&&a.default.get().then((function(a){var i=a.qiangpiao&&a.qiangpiao.qiangpiaoStatus||!1,r=a.studentSeat,n=void 0===r?[]:r;s=e.data.seats.map((function(e){var a=1===e.seat_bookable&&e.seat_yupiao>0,s=a?e.seat_yupiao>20?"有票":"".concat(e.seat_yupiao,"张"):i?"抢票":"无",r=n.indexOf(e.seat_type_name)>-1;return t(t({},e),{},{isSupportStudent:r,seatCountText:s,seatBookable:a,canGrabTicket:i})})),e.setData({seatList:s})}))},clickSeat:function(e){var t=this,a=e.currentTarget.dataset,s=a.clickable,i=a.seat;if(a.index<4)this.setData({scrollLeft:0});else{var r=this.createSelectorQuery();r.select(".train-seats-item").boundingClientRect(),r.exec((function(e){var a=e[0].width,s=(t.data.seats.length-4)*a-a/2;t.setData({scrollLeft:s})}))}s&&this.triggerEvent("clickSeat",i)}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/buy/components/train-seats/train-seats.js'});require("train/pages/buy/components/train-seats/train-seats.js");$gwx97_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_31 || [];
function gz$gwx97_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([[7],[3,'enablePageScrollY']])
Z([[6],[[7],[3,'trainInfo']],[3,'trainInfo']])
Z([3,'selectSeatHandler'])
Z([[7],[3,'isStudent']])
Z([[6],[[7],[3,'trainInfo']],[3,'seats']])
Z([[7],[3,'currentSeat']])
Z([[7],[3,'isForce12306']])
Z([3,'handleLogin'])
Z([1,true])
Z([[7],[3,'account12306']])
Z([3,'addAdultHandler'])
Z([3,'addChildHandler'])
Z([3,'delPassengerHandler'])
Z([[7],[3,'isPassengerPullTriggered']])
Z([[7],[3,'passenger']])
Z([[7],[3,'studentDescriptionLink']])
Z([[7],[3,'isShowNormalSeatModule']])
Z([3,'addSelectSeatHandler'])
Z([3,'hangeAgreementStatuHandler'])
Z([3,'minusSelectSeatHandler'])
Z([[7],[3,'customeSeatList']])
Z([[7],[3,'normalSelectInfo']])
Z([[7],[3,'selectNormalSeatCount']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'chooseSeatsChannelSwitch']],[[7],[3,'showSeatsChosenBar']]],[[2,'!=='],[[6],[[7],[3,'seatIndex']],[3,'seat_type']],[1,'wz']]])
Z([3,'selectSeatRowLineHandler'])
Z(z[15])
Z([[7],[3,'seatIndex']])
Z([[7],[3,'selectSeat']])
Z([[7],[3,'selectSeatArr']])
Z([3,'lxPhoneHandler'])
Z([3,'buy-tel'])
Z([3,'clearPhoneHandler'])
Z([3,'clear-person-tel'])
Z([[2,'==='],[[6],[[7],[3,'phone']],[3,'length']],[1,0]])
Z([3,'https://p0.meituan.net/travelcube/83ca764bd3fc487f806f096521813b3c361.png@32w_32h_80q'])
Z([3,'getPhoneNumber'])
Z([3,'phone-btn'])
Z(z[36])
Z([3,'phone-btn-image'])
Z([3,'https://p1.meituan.net/travelcube/8a71a1904e495510399a7ec69d5aac8c1170.png@32w_32h_80q'])
Z([3,'refreshExtendInfo'])
Z([[7],[3,'isShowTrainDiscount']])
Z(z[15])
Z([[7],[3,'selectedDiscount']])
Z([[7],[3,'usableDiscountList']])
Z([[7],[3,'userSelectedDiscount']])
Z([3,'goBuyTermsHandler'])
Z([3,'question-icon'])
Z([3,'https://p0.meituan.net/travelcube/46ffa11339b8500c75406cc983ec6500448.png@26w_26h_80q'])
Z([3,'showPayDetailHandler'])
Z([3,'submitOrderHandler'])
Z([[7],[3,'orderCoupon']])
Z([[7],[3,'orderPrice']])
Z([[7],[3,'payDetail']])
Z([[7],[3,'payDetailText']])
Z([3,'fillPassengerIdNoHandler'])
Z([3,'showFillPassengerIdHandler'])
Z([[7],[3,'fillPassengerInfo']])
Z([3,'gotoSubmitOrderHandler'])
Z([3,'showPaperInfoConfirmHandler'])
Z([[7],[3,'paperInfoConfirm']])
Z([3,'zan-dialog'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_31=true;
var x=['./train/pages/buy/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_31_1()
var x9D=_mz(z,'scroll-view',['class',0,'scrollY',1],[],e,s,gg)
var hCE=_n('train-head')
_rz(z,hCE,'trainInfo',2,e,s,gg)
_(x9D,hCE)
var oDE=_mz(z,'train-seats',['bindclickSeat',3,'isStudent',1,'seats',2,'selectedSeat',3],[],e,s,gg)
_(x9D,oDE)
var o0D=_v()
_(x9D,o0D)
if(_oz(z,7,e,s,gg)){o0D.wxVkey=1
var cEE=_mz(z,'submit-12306',['bind:login',8,'isShowFreeLogin',1,'username',2],[],e,s,gg)
_(o0D,cEE)
}
var oFE=_mz(z,'passenger-selected',['bindaddAdult',11,'bindaddChild',1,'binddelPassenger',2,'isPassengerPullTriggered',3,'passenger',4,'studentDescriptionLink',5],[],e,s,gg)
_(x9D,oFE)
var fAE=_v()
_(x9D,fAE)
if(_oz(z,17,e,s,gg)){fAE.wxVkey=1
var lGE=_mz(z,'seat-opt-normal',['bindaddSelectSeat',18,'bindchangeAgreementStatus',1,'bindminusSelectSeat',2,'customeSeatList',3,'normalSeatInfo',4,'selectNormalSeatCount',5],[],e,s,gg)
_(fAE,lGE)
}
var cBE=_v()
_(x9D,cBE)
if(_oz(z,24,e,s,gg)){cBE.wxVkey=1
var aHE=_mz(z,'select-seat',['bindselectSeatRow',25,'passenger',1,'seatIndex',2,'selectSeat',3,'selectSeatArr',4],[],e,s,gg)
_(cBE,aHE)
}
var tIE=_mz(z,'view',['bindtap',30,'class',1],[],e,s,gg)
var eJE=_mz(z,'image',['bindtap',32,'class',1,'hidden',2,'src',3],[],e,s,gg)
_(tIE,eJE)
var bKE=_mz(z,'button',['bindgetphonenumber',36,'class',1,'openType',2],[],e,s,gg)
var oLE=_mz(z,'image',['class',39,'src',1],[],e,s,gg)
_(bKE,oLE)
_(tIE,bKE)
_(x9D,tIE)
var xME=_mz(z,'train-extendInfo',['bindrefreshExtendInfo',41,'isShowTrainDiscount',1,'passenger',2,'selectedDiscount',3,'usableDiscountList',4,'userSelectedDiscount',5],[],e,s,gg)
_(x9D,xME)
var oNE=_mz(z,'image',['catchtap',47,'class',1,'src',2],[],e,s,gg)
_(x9D,oNE)
var fOE=_mz(z,'pay-detail',['bindshowPayDetail',50,'bindsubmitOrder',1,'orderCoupon',2,'orderPrice',3,'payDetail',4,'payDetailText',5],[],e,s,gg)
_(x9D,fOE)
var cPE=_mz(z,'fill-passenger-id',['bindfillPassengerIdNo',56,'bindshowFillPassengerId',1,'fillPassengerInfo',2],[],e,s,gg)
_(x9D,cPE)
var hQE=_mz(z,'paper-info-confirm',['bindgotoSubmitOrder',59,'bindpaperInfoConfirm',1,'paperInfoConfirm',2],[],e,s,gg)
_(x9D,hQE)
var oRE=_n('zan-dialog')
_rz(z,oRE,'id',62,e,s,gg)
_(x9D,oRE)
o0D.wxXCkey=1
o0D.wxXCkey=3
fAE.wxXCkey=1
fAE.wxXCkey=3
cBE.wxXCkey=1
cBE.wxXCkey=3
_(r,x9D)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/buy/index.wxml'] = [$gwx97_XC_31, './train/pages/buy/index.wxml'];else __wxAppCode__['train/pages/buy/index.wxml'] = $gwx97_XC_31( './train/pages/buy/index.wxml' );
	;__wxRoute = "train/pages/buy/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/buy/index.js";define("train/pages/buy/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/objectSpread2"),a=e(require("./buy-api")),n=e(require("../../../npm/date-fns/add_days/index.js")),s=e(require("../../../npm/date-fns/format/index.js")),i=e(require("./js/passenger-selected")),r=e(require("./js/seat-opt-normal")),o=e(require("./js/train-seats")),c=e(require("./js/train-extendInfo")),l=require("./js/passenger-types"),u=e(require("../../common/utils")),d=e(require("../../common/storage")),f=e(require("../../common/watch")),p=e(require("../../npm/@hfe/utils/lib/check.js")),h=e(require("../../common/switches")),g=e(require("../../common/pay")),m=e(require("../../common/merge")),_=e(require("./js/msgConfig.js")),S=e(require("../../common/lx")),P=e(require("../../../npm/@mtfe/wx-rc-finger/dist/finger.js")),v=e(require("../../components/dialog/dialog")),T=require("../../common/request"),b=require("../../common/navigate"),I=e(require("../../utils/owlPage")),y=e(require("../../config/index")),w=e(require("./js/passenger-utils")),C=e(require("./js/select-seat-utils")),k=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),D=require("../../../npm/@mtfe/archer/dist/es6/index.js").page;(0,I.default)((0,m.default)({data:{trainInfo:{},currentSeat:{seat_type_name:""},timeTable:{isShow:!1,timeTable:[],train_code:""},book12306StartTime:6,book12306EndTime:23,tips:[],yupiaoThreshold:0,passenger:{selectedPassengers:[],passengerType:l.AGENTS,passengerConfig:{}},phone:"",payDetail:{payBtn:"提交订单",totalPrice:0,isShowPayDetal:!1,adults:[],childs:[],students:[],selectSeatFee:0,railwayTicketServiceFee:0,basePrice:0,seriveFeeList:[]},orderPrice:0,orderCoupon:{is_promotion:!1,promotion_title:"",promotion_money:0},isPageShow:!1,isHasPay:!1,orderId:"",chooseSeatsChannelSwitch:!1,showSeatsChosenBar:!1,seatImageAllUrl:{seatNoOptional:"https://p1.meituan.net/travelcube/1e8ec6c11be10abb7b5aef47254fc43a1114.png@62w_82h_80q",seatOptional:"https://p0.meituan.net/travelcube/7128fa61023da8c99d6458a6a3c8c7861174.png@62w_82h_80q",seatSelect:"https://p1.meituan.net/travelcube/84fb4b6501e7951dae7bb96037e49bbc2225.png@62w_82h_80q"},selectSeat:{seatsChosenMsg:"",paperSelectSeats:{}},selectSeatRowLine:"",selectSeatArr:[],qiangpiaoStatus:!1,isPassengerPullTriggered:!1,options:{},account12306:"",isForce12306:!1,enablePageScrollY:!0,notSupportStudentSeatWindowTitle:"",notSupportStudentSeatWindowContent:"",studentSeat:[],bottomTips:{},isStudent:!1,normalSelectInfo:{selectSeatTitle:"",selectSeatIcon:"",selectSeatDesc:"",plusIcon:"",acceptOtherTip:"",serviceModuleTitle:"",paperTicketPurchasingPrice:"0",paperTicketPurchasingDiscount:"0",purchaseFreeReasonType:-1,selectServiceBottomExplainTitle:""},customeSeatList:[],selectNormalSeatCount:0,isShowNormalSeatModule:!1,normalSeatCustomizedSwitchOn:!1,isPaper:!1,studentToPaperInterceptPop:"",agreementStatus:!1,fillPassengerInfo:{isShowFillPassengerModal:!1,passenger:{}},paperInfoConfirm:{isShowModal:!1,hasStudent:!1,defalutTitle:"",hasStudentTitle:"",trainInfoData:"",dateInfo:"",passengersInfo:""},miniPaperInfoConfig:{},isFirstTime:!0,paperInfoPurchaseList:[],displayCustomSeat:!1,needShowPaperInfoModal:!0,needShowUrgentPurchaseTimeLimit:!0,needNightPurchaseModal:!0,needCheckTripConflict:!0,fillPassengerIdNo:"",miniProgramJudgeRouteConflict:!1},onLoad:function(e){var t=(e||{}).isStudent,a=void 0===t?"":t,n=k.getStorageSync("/train/account12306")||"";this.init(e),S.default.pageView("c_u9h19omk"),this.setData({phone:k.getStorageSync("/train/buy/contact-phone")||"",account12306:n,isStudent:"true"===a})},onShow:function(){this.data.isPageShow&&(this.data.isHasPay&&(this.setData({isHasPay:!1}),this.goDetail(this.data.orderId)),this.init(this.data.options)),this.setData({isPageShow:!0})},handlePersonPhoneFocus:function(){y.default.isIOS||this.setData({enablePageScrollY:!1})},handlePersonPhoneBlur:function(){y.default.isIOS||this.setData({enablePageScrollY:!0})},goDetail:function(e){(0,b.goToPageOrderView)({orderId:e})},init:function(e){var t=this,n=a.default.getTrainInfo(),s=u.default.dateCustomFormat(n.trainInfo.start_date);k.setNavigationBarTitle({title:s.day+s.customTip});var i=n.seats&&n.seats.filter((function(e){return e.seat_yupiao})),r={};(r=this.data.currentSeat&&this.data.currentSeat.seat_type_name?this.data.currentSeat:i&&i.filter((function(e){return e.optimal}))[0])||(r=i&&i[0]||{}),this.setData({trainInfo:n,currentSeat:r,timeTable:{isShow:!1,timeTable:[],train_code:n.train_code},options:e}),"1"===e.isOneTrip&&k.showToast({title:n.trainInfo.from_station_name+"到"+n.trainInfo.to_station_name+"只有一个车次，已为您跳转至下单页"}),h.default.get().then((function(e){var a=t.getInitPassenger(),n=(e||{}).studentSeat;t.setData({book12306StartTime:e.book12306StartTime,book12306EndTime:e.book12306EndTime,yupiaoThreshold:e.yupiaoThreshold,passenger:a,qiangpiaoStatus:e.qiangpiao&&e.qiangpiao.qiangpiaoStatus||!1,reminderTip:e.reminderTip||{},studentSeat:n||t.data.studentSeat}),t.initData()})),this.getSubmitOrder()},initData:function(e){var t=this.getTips(),a=this.getPayDetail(),n={};this.data.selectSeat.seatsChosenMsg&&(n=this.getSeatNumber(e));var s=this.data,i=s.chooseSeatsChannelSwitch,r=s.showSeatsChosenBar;i&&r&&n&&"wz"!==n.seat_type&&S.default.moduleView("b_traffic_62zcjmky_mv",{train_type:"直达"});var o=this.data,c=o.customeSeatList,l=o.selectNormalSeatCount,u=C.default.getPaperFee(this.data,c,l);a=Object.assign(a,u);var d=this.getSelectSeatInfo();this.setData(Object.assign({orderPrice:a.totalPrice-this.data.orderCoupon.promotion_money},t,a,n,!1,d)),(0,f.default)(this.data.passenger,"selectedPassengers",this.getExtendInfo),(0,f.default)(this.data,"selectedDiscount",this.computedOrderPrice)},getSelectSeatInfo:function(){var e=this.data||{},t=e.normalSeatCustomizedSwitchOn,a=e.passenger,n=e.normalSelectInfo,s=e.customeSeatList,i=(a||{}).selectedPassengers,r=void 0===i?[]:i,o=C.default.isCDG(this.data),c=C.default.isSleep(this.data.currentSeat),l=!o&&t&&r&&Array.isArray(r)&&r.length>0||!1,u=C.default.isCanClickPlus(r,s)?"https://p0.meituan.net/travelcube/5e9aea8fb19fd3cee029e62f821b970a193.png":"https://p1.meituan.net/travelcube/64483b8935aefb01397633f376346f19193.png",d=Object.assign(n,{plusIcon:u});return l&&S.default.moduleView("b_traffic_flyta686_mv",{seat_type:c?"铺位":"座位"}),{agreementStatus:o,isShowNormalSeatModule:l,normalSelectInfo:d}},getSubmitOrder:function(e){var a=this,n=this.data.trainInfo&&this.data.trainInfo.trainInfo||{},s=n.train_code,i=n.to_station_telecode,r={isStudent:"0",ticket_price:"251",from_station_telecode:n.from_station_telecode,to_station_telecode:i,train_code:s,seat_type_name:this.data.currentSeat.seat_type_name,version_name:"8.0",purchase_channel_type_id_from_details_page:"1"},o=this;T.trainNetWork.post("/miniProgram/submitOrder",r,{showBusinessError:!1,extractData:!1}).then((function(n){var s=n.data||{},i=s.trainSwitchConfig&&s.trainSwitchConfig.trainAccountConfig&&s.trainSwitchConfig.trainAccountConfig.forceLogin12306ForSubmitOrderPage,r=o.data.passenger,c=a.data.normalSelectInfo,u=a.data.customeSeatList,d=a.data.selectNormalSeatCount;i&&s.account12306!==o.data.account12306&&(k.removeStorageSync("/train/passengers/agents"),r={selectedPassengers:[],allPassengers:[],checkedPassengers:[],passengerType:l.AGENTS,passengerConfig:o.getInitPassenger().passengerConfig,isShowList:!1},u=a.data.customeSeatList.map((function(e){return t(t({},e),{},{count:0})})),d=0);var f={seatsChosenMsg:s.seatsChosenMsg||"",paperSelectSeats:s.paperSelectSeats||{}},p=s||{},h=p.miniProgramSubmitOrderInfoStudentTips,g=p.miniProgramPageInfo,m=p.miniPaperInfoConfig,_=p.paperInfo,S=(h||{}).notSupportStudentSeatWindow||{},P=S.title,v=void 0===P?[]:P,T=S.content,b=void 0===T?[]:T,I=v.length>0?v[0].option.content:"",y=b.length>0?b[0].option.content:"",w=g||{},D=w.miniProgramSeatSelectInfo,x=w.switchOn,q=(D||{}).studentInterceptPop,E=void 0===q?"":q,O=(a.data.orderCoupon||{}).promotion_money;a.data.isFirstTime&&(c=a.getNormalSelectInfo(s),u=a.getCustomeSeatList(s),d=0);var F={chooseSeatsChannelSwitch:s.chooseSeatsChannelSwitch.selfAgentOpen||!1,showSeatsChosenBar:s.showSeatsChosenBar,selectSeat:f,account12306:s.account12306,passenger:r,isForce12306:i,normalSelectInfo:c,customeSeatList:u,normalSeatCustomizedSwitchOn:x,notSupportStudentSeatWindowTitle:I,notSupportStudentSeatWindowContent:y,bottomTips:s.bottomTips,studentToPaperInterceptPop:E,miniPaperInfoConfig:m,isFirstTime:!1,paperInfoPurchaseList:_.paperElectricPurchaseList,displayCustomSeat:s.displayCustomSeat,selectNormalSeatCount:d},L=C.default.getPaperFee(Object.assign(a.data,F),u,a.data.selectNormalSeatCount);o.setData(t(t({},F),{},{payDetail:L,orderPrice:L.totalPrice-O}),o.getExtendInfo),o.initData(e)})).catch((function(){}))},getNormalSelectInfo:function(e){var t=e||{},a=t.submitOrderCopyWriting,n=t.paperInfo,s=t.miniProgramPageInfo,i=void 0===s?{}:s,r=n||{},o=r.selectSeatConfig,c=r.paperEntrance,l=void 0===c?{}:c,u=r.paperTicket,d=o||{},f=d.electronicForSitImageUrl,p=d.electronicForSleeperImageUrl,h=l.title||{},g=h.titleElectronicForSit,m=h.titleElectronicForSleeper,_=a||{},S=_.electronicForSleeperExplain,P=void 0===S?[]:S,v=_.electronicForSitExplain,T=void 0===v?[]:v,b=u||{},I=b.purchasingPrice,y=b.purchasingPriceDiscount,w=void 0===y?0:y,k=b.purchaseFreeReasonType,D=void 0===k?-1:k,x=i.miniProgramSeatSelectInfo||{},q=x.acceptOtherSeatTips,E=x.acceptOtherBerthTips,O=x.title,F=x.otherSeatBottomBar,L=x.otherBerthBottomBar,M=x.functionMean,j=C.default.isSleep(this.data.currentSeat),N=j?L:F,U=j?P:T;return{selectSeatTitle:j?m:g,selectSeatIcon:j?p:f,selectSeatDesc:U.length>0?U[0].option.content:"",acceptOtherTip:j?E:q,serviceModuleTitle:O,paperTicketPurchasingPrice:I,paperTicketPurchasingDiscount:w,purchaseFreeReasonType:D,selectServiceBottomExplainTitle:N,functionMean:M}},getCustomeSeatList:function(e){var t=(this.data.currentSeat||{}).seat_type_name,a=e.paperInfo||{},n=a.seatCustomizedTips,s=a.paperElectricPurchaseList,i=n[t];return C.default.resetSeatOpt(i,s)},lxPhoneHandler:function(){S.default.moduleClick("b_nkqz4jtg")},inputPersonTelHanler:function(e){var t=e.detail.value||"";11===t.trim().length&&k.hideKeyboard(),this.setData({phone:t.trim()})},clearPhoneHandler:function(){this.setData({phone:""})},submitOrderHandler:function(){var e=this;S.default.moduleClick("b_609fo74f");var t=this.data,n=t.trainInfo.trainInfo;this.checkTicket().then((function(){return new Promise((function(e){P.default.g((function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";e(t)}))}))})).then((function(s){if(function(e){var t=!0,a=e.passenger.selectedPassengers,n=C.default.isCDG(e);return a.length<=0?(k.showToast({title:"请先添加乘车人",icon:"none"}),t=!1):a.length>5?(k.showToast({title:"每个订单最多提交可购买5张票，超过5张请分多个订单购买",icon:"none"}),t=!1):0===e.phone.trim().length?(k.showToast({title:"请输入手机号",icon:"none"}),t=!1):(0,p.default)(e.phone.trim(),"phone")?e.selectSeatArr.length>=1&&e.selectSeatArr.length!==e.passenger.selectedPassengers.length&&n&&(k.showToast({title:"选择座位未完成，还有"+(e.passenger.selectedPassengers.length-e.selectSeatArr.length)+"个座位待选择哦~",icon:"none",duration:2e3}),t=!1):(k.showToast({title:"请填写正确的联系电话",icon:"none"}),t=!1),t}(t)){var i=t.isPaper,r=t.selectNormalSeatCount,o=void 0===r?0:r,c=t.miniPaperInfoConfig,l=t.account12306,f=t.normalSelectInfo,h=void 0===f?{}:f,m=t.book12306StartTime,P=t.book12306EndTime,T=t.needShowUrgentPurchaseTimeLimit,I=t.needNightPurchaseModal,y=h||{},w=y.paperTicketPurchasingPrice,D=void 0===w?"0":w,x=y.paperTicketPurchasingDiscount,q=void 0===x?"0":x,E=y.purchaseFreeReasonType,O=void 0===E?-1:E,F=[];t.passenger.selectedPassengers.forEach((function(e){i&&o<=0&&(e.purchasing_money=D,e.purchasing_money_discount=q,e.purchaseFreeReasonType=String(O)),e.seat_type_name=t.currentSeat.seat_type_name,F.push(e)}));var L=c||{},M=L.overUrgentPurchaseTimeLowerLimitContext,j=void 0===M?"":M,N=L.betweenUrgentPurchaseTimeLimitContext,U=L.urgentPurchaseTimeLowerLimit,B=L.urgentPurchaseTimeUpperLimit,A=(n||{}).start_date_time,z=i||o>0;if(!l&&!z)return S.default.moduleView("b_traffic_blwecbnf_mv"),void(0,v.default)({title:"登录12306账号",message:"铁路局规定购买火车票必须实名制",showCancelButton:!0,selector:"#zan-dialog",buttons:[{text:"免登录购票 ",type:"cancel",tag:"+".concat(h.paperTicketPurchasingPrice||0,"元/人"),fontSize:"30rpx"},{text:"一键登录12306",color:"#F24E4C",type:"navigator",target:"self",fontSize:"30rpx"}]},e).then((function(t){var a="";"navigator"===t.type?(a="一键登录12306",(0,b.goToPageLogin12306)({account12306:l,password:"",isShowFreeLogin:!1}).then((function(t){e.setData({account12306:t&&t.data&&t.data.account12306})}))):(a="免登录购票",e.chanagePaperTicket()),S.default.setTag("traffic",{c_u9h19omk:{bid:"b_traffic_3rb6isbh_mc",button_name:a}}),S.default.moduleClick("b_traffic_3rb6isbh_mc",{button_name:a})}));if(z){if(e.checkPaperTicket(F))return}else{var H=C.default.isInXminutes(A,U),R=C.default.isInXminutes(A,B);if(H){var V={ticket_type:0};return S.default.moduleView("b_traffic_w4967h4h_mv",V),void k.showModal({content:j,showCancel:!1,confirmColor:"#ff9a14",confirmText:"更换车次",success:function(){S.default.moduleClick("b_traffic_ah8thcsc_mc",V),k.navigateBack({delta:1})}})}if(!H&&R&&T)return S.default.moduleView("b_traffic_5hl26vk1_mv",{toast_type:2}),void(0,v.default)({title:"温馨提示",message:N,showCancelButton:!0,selector:"#zan-dialog",buttons:[{text:"返回修改",type:"cancel"},{text:"继续提交",color:"#F24E4C",type:"navigator",target:"self"}]},e).then((function(t){var a={toast_type:2,button_name:"返回修改"};"navigator"===t.type&&(a.button_name="继续提交",e.setData({needShowUrgentPurchaseTimeLimit:!1}),e.submitOrderHandler()),S.default.moduleClick("b_traffic_jocxlv70_mc",a)}));var Y=parseInt(m),W=parseInt(P);if(!u.default.is12306WorkTime(Y,W)&&I)return void e.out12306ServiceTime(A)}var G=n||{},J={train_code:G.train_code,train_no:G.train_no,start_date:G.start_date,from_station_telecode:G.from_station_telecode,to_station_telecode:G.to_station_telecode,from_station_name:G.from_station_name,to_station_name:G.to_station_name,mobile_phone_number:t.phone,passengers:F,insurance_info:{},channel:0,enter_type:"adult",checkYpHybrid:"true",fromMiniProgram:!0,activeIds:[],version_name:"",select_seats:e.data.selectSeatArr.join(""),wechatFingerprint:s,paper_msg:z?e.getPaperElectricParam(z):null,miniProgramJudgeRouteConflict:e.data.miniProgramJudgeRouteConflict,noPurchaseSelectSeat:e.data.selectNormalSeatCount>0,purchase_channel_type_id:"1"};t.isForce12306&&(J.account12306=t.account12306,J.channel="1"),z&&(J.channel=0);var X=e.data.selectedDiscount.activityId;X&&J.activeIds.push(X),a.default.submitOrder(J).then((function(a){d.default.set("/train/buy/contact-phone",t.phone);var n=a.data;if(!a||a&&0!==a.status){var s=a&&a.status;return 302===s?void k.showModal({title:"提示",content:_.default[s]||a.message||"您有活动不符合要求",showCancel:!1,confirmText:"知道了",success:function(){if(n.riskCoupon&&n.riskCoupon.length>0||n.riskPandora&&n.riskPandora.length>0){var t=e.data.selectedDiscount||{};if(!t.activityId)return;var a=e.data.usableDiscountList||[],s=t.activityId||"",i=a.filter((function(e){return e.activityId!==s}));e.setData({usableDiscountList:i,userSelectedDiscount:{},selectedDiscount:{}})}}}):void(510===a.status?(S.default.moduleView("b_traffic_l19mts02_mv"),(0,v.default)({title:"提示",message:a.message,showCancelButton:!0,selector:"#zan-dialog",buttons:[{text:"取消订单",type:"cancel"},{text:"继续购票",color:"#F24E4C",type:"navigator",target:"self"}]},e).then((function(t){var a="b_traffic_zu48rt98_mc";"navigator"===t.type&&(a="b_traffic_h5xhbd2j_mc",e.setData({miniProgramJudgeRouteConflict:!0}),e.submitOrderHandler()),S.default.moduleClick(a)}))):k.showModal({title:"提示",content:_.default[s]||a.message||a.msg,showCancel:!1,confirmText:510===a.status?"查看订单":"知道了",success:function(){510===a.status&&e.goDetail(a.data)}}))}if(n.fail_code)e.submitError(n);else{var i=n.order_id;S.default.order("b_8xmjvzf2",i,{order_id:i}),(0,g.default)(n.order_id).catch((function(){})).finally((function(){return e.goDetail(n.order_id)}))}})).catch((function(){}))}}))},checkTicket:function(){var e=this,t=this.data.passenger,a=this.data.currentSeat,n=this.data.yupiaoThreshold;return new Promise((function(s,i){var r=a.seat_yupiao-t.selectedPassengers.length;if(r<0){if(!e.data.qiangpiaoStatus)return void k.showToast({title:"您所选的座席当前余票不足，请选择其他座席",icon:"none",duration:3e3});S.default.moduleView("b_qqhv3747"),(0,v.default)({title:"提示",message:"该座席余票不足，建议您选择其他座席，或进行抢票",showCancelButton:!0,selector:"#zan-dialog",buttons:[{text:"取消",type:"cancel"},{text:"去抢票",color:"#F24E4C",type:"navigator",target:"self"}]},e).then((function(t){"navigator"===t.type&&e.goGrabTicketPageIndex()})),i()}else r<=n&&r>=0?k.showModal({title:"提示",content:"您所选的座席当前余票过少，为保证出票成功，建议您选择其他座席",confirmText:"继续提交",cancelText:"切换座席",success:function(e){e.confirm?s():e.cancel&&i()}}):s()}))},getTips:function(){var e,t=this.data.currentSeat||{},a=this.data.passenger,n=function(e,t){var a=["上中下铺随机出票，暂收下铺价格，出票后根据实际票价退还差额","儿童票暂收成人票价，出票后退还差额"];return a.unshift(t+"-"+e+"期间预订，系统将在"+e+"后出票"),a}(this.data.book12306StartTime,this.data.book12306EndTime),s=!1,i=(new Date).getHours(),r=[];(i<parseInt(this.data.book12306StartTime)||parseInt(i>=this.data.book12306EndTime))&&(s=!0),e=-1!==(t.seat_type_name||"").indexOf("卧"),s&&r.push(n[0]),e&&r.push(n[1]);var o=(this.data.passenger||{}).selectedPassengers,c=void 0===o?[]:o,u=(this.data.bottomTips||{}).studentBottomTips,d=void 0===u?"":u;return c.some((function(e){return e.passenger_type===l.CHILD_TYPE}))&&r.push(n[2]),a.selectedPassengers.some((function(e){return e.passenger_type===l.STUDENT_TYPE}))&&r.push(d),{tips:r}},getPayDetail:function(){var e=this.data,t=e.passenger,a=e.currentSeat,n=e.payDetail,s=(t||{}).selectedPassengers,i=void 0===s?[]:s,r=w.default.getPayDetail(i,a,n);return Object.assign(n,r)},getSeatNumber:function(e){var t,a=this,n="",s=this.data.currentSeat.seat_type_name,i=this.data.selectSeatArr,r=[],o=[];switch(s){case"二等座":n="edz";break;case"一等座":n="ydz";break;case"特等座":n="edz";break;case"商务座":n="swz";break;default:n="wz"}if("wz"===n)return null;var c=(t=this.data.selectSeat.paperSelectSeats[n]).length>4?3:2;this.data.seatIndex?(r=this.data.seatIndex.seatImageUrl,o=this.data.seatIndex.seatImageType):(r=new Array(2*t.length).fill("https://p0.meituan.net/travelcube/7128fa61023da8c99d6458a6a3c8c7861174.png@62w_82h_80q"),o=new Array(2*t.length).fill("1"));var l={seat_number:t,seat_type:n,addIndex:c,seatImageUrl:r,seatImageType:o};return this.data.passenger.selectedPassengers.length<i.length||e?(l.seatImageUrl=new Array(2*l.seat_number.length).fill("https://p0.meituan.net/travelcube/7128fa61023da8c99d6458a6a3c8c7861174.png@62w_82h_80q"),l.seatImageType=new Array(2*l.seat_number.length).fill("1"),i=[],this.setData({selectSeatArr:i})):this.data.passenger.selectedPassengers.length>i.length?l.seatImageType.forEach((function(e,t){"3"!==e&&(l.seatImageUrl[t]=a.data.seatImageAllUrl.seatOptional,l.seatImageType[t]="1")})):this.data.passenger.selectedPassengers.length===i.length&&l.seatImageType.forEach((function(e,t){"3"!==e&&(l.seatImageUrl[t]=a.data.seatImageAllUrl.seatNoOptional,l.seatImageType[t]="2")})),{seatIndex:l}},goBuyTermsHandler:function(){S.default.moduleClick("b_wh33tmtw"),(0,b.goToPageBuyTerms)()},selectSeatRowLineHandler:function(e){var t=this,a=e.detail,n=a.currentTarget.dataset.row+a.currentTarget.dataset.line,s=a.currentTarget.dataset.index,i=this.data.seatIndex,r=this.data.selectSeatArr;this.data.passenger.selectedPassengers.length<1?k.showToast({title:"请先添加乘客",icon:"none"}):("3"===i.seatImageType[s]?(r.forEach((function(e,a){e===n&&(r.splice(a,1),i.seatImageUrl[s]=t.data.seatImageAllUrl.seatOptional,i.seatImageType[s]="1")})),i.seatImageType.forEach((function(e,a){"3"!==e&&(i.seatImageUrl[a]=t.data.seatImageAllUrl.seatOptional,i.seatImageType[a]="1")}))):(S.default.moduleClick("b_traffic_62zcjmky_mc",{train_type:"直达",seat_num:a.currentTarget.dataset.line}),1===this.data.passenger.selectedPassengers.length?(r=n.split(","),i.seatImageUrl.forEach((function(e,a){a===s?(i.seatImageUrl[a]=t.data.seatImageAllUrl.seatSelect,i.seatImageType[a]="3"):(i.seatImageUrl[a]=t.data.seatImageAllUrl.seatOptional,i.seatImageType[a]="1")}))):this.data.passenger.selectedPassengers.length>r.length&&(-1===r.indexOf(n)&&r.push(n),i.seatImageUrl[s]=this.data.seatImageAllUrl.seatSelect,i.seatImageType[s]="3",this.data.passenger.selectedPassengers.length===r.length&&i.seatImageType.forEach((function(e,a){"1"===e&&(i.seatImageUrl[a]=t.data.seatImageAllUrl.seatNoOptional,i.seatImageType[a]="2")})))),this.setData({selectSeatRowLine:n,seatIndex:{seat_number:this.data.seatIndex.seat_number,seat_type:this.data.seatIndex.seat_type,addIndex:this.data.seatIndex.addIndex,seatImageUrl:i.seatImageUrl,seatImageType:i.seatImageType},selectSeatArr:r}))},out12306ServiceTime:function(e){var t=this,a=this.data,i=a.miniPaperInfoConfig,r=a.book12306StartTime,o=i||{},c=o.unNightPurchasePop,l=o.unNightPurchaseTips,d=o.nightPrePurchasePop,f=(new Date).getTime(),p=(0,s.default)((0,n.default)(f,1),"YYYY-MM-DD");1===u.default.compareTime("".concat(p," ").concat(r),e)?(S.default.moduleView("b_traffic_orzxyj6p_mv"),(0,v.default)({title:"温馨提示",message:"".concat(c," \n ").concat(l),showCancelButton:!0,selector:"#zan-dialog",buttons:[{text:"更换车次",type:"cancel"},{text:"夜间优先出票",color:"#F24E4C",type:"navigator",target:"self"}]},this).then((function(e){var a="";"navigator"===e.type?(a="夜间优先出票",t.chanagePaperTicket()):(a="更换车次",k.navigateBack({delta:1})),S.default.moduleClick("b_traffic_0xc8zq0e_mc",{button_name:a})}))):(S.default.moduleView("b_traffic_kcry0dqb_mv"),(0,v.default)({title:"温馨提示",message:d,showCancelButton:!0,selector:"#zan-dialog",buttons:[{text:"夜间优先出票",type:"cancel"},{text:"预约购票",color:"#F24E4C",type:"navigator",target:"self"}]},this).then((function(e){var a="";"navigator"===e.type?(a="预约购票",t.setData({needNightPurchaseModal:!1}),t.submitOrderHandler()):(a="夜间优先出票",t.chanagePaperTicket()),S.default.moduleClick("b_traffic_h0kkvobj_mc",{button_name:a})})))},checkPaperTicket:function(e){var t=this.data,a=t.trainInfo,n=void 0===a?{}:a,s=t.paperInfoConfirm,i=t.miniPaperInfoConfig,r=t.needShowPaperInfoModal,o=i||{},c=o.overUrgentPurchaseTimeLowerLimitInterceptPop,d=void 0===c?"":c,f=o.unSupportStudentPurchaseContext,p=void 0===f?"":f,h=o.unSupportReturnChangeOnlineContext,g=void 0===h?"":h,m=o.urgentPurchaseSwitch,_=o.urgentPurchaseTimeLowerLimit,P=void 0===_?10:_,v=n.trainInfo||{},T=v.from_station_name,b=v.to_station_name,I=v.train_code,y=v.start_date,w=v.start_time,D=v.start_date_time,x=C.default.isContainStar(e),q=!1,E=[];e.forEach((function(e){e.passenger_type===l.STUDENT_TYPE&&(q=!0);var t="".concat(e.passenger_name,"(").concat(e.passenger_type_name,")");E.push(t)}));var O=u.default.dateCustomFormat(y)||{},F=O.day,L=O.customTip;if(C.default.isInXminutes(D,P)&&m){var M={ticket_type:1};return S.default.moduleView("b_traffic_w4967h4h_mv",M),k.showModal({content:d,showCancel:!1,confirmColor:"#ff9a14",confirmText:"更换车次",success:function(){S.default.moduleClick("b_traffic_ah8thcsc_mc",M),k.navigateBack({delta:1})}}),!0}if(x.length>0)return S.default.moduleView("b_traffic_roo2pznm_mv"),this.setData({fillPassengerInfo:{isShowFillPassengerModal:!0,passenger:x[0]}}),!0;if(r||q){var j=q?"b_traffic_hvq85gkx_mv":"b_traffic_013n3jhi_mv";S.default.moduleView(j);var N={isShowModal:!0,hasStudent:q,trainInfoData:"".concat(T," - ").concat(b," ").concat(I),dateInfo:"".concat(F," ").concat(L," ").concat(w," 发车"),passengersInfo:"乘车人：".concat(E.join("；")),title:q?p:g};return this.setData({paperInfoConfirm:Object.assign(s,N)}),!0}return!1},chanagePaperTicket:function(){var e=this.data,a=e.customeSeatList,n=e.selectNormalSeatCount,s=e.payDetail,i=(e.orderCoupon||{}).promotion_money,r=void 0===i?0:i,o=C.default.getPaperFee(t(t({},this.data),{},{isPaper:!0}),a,n);this.setData({isPaper:!0,payDetail:Object.assign(s,o),orderPrice:s.totalPrice-r}),this.submitOrderHandler()},submitError:function(e){var t=this,a=this;if(e.fail_code)if(410===e.fail_code){var n=e.seats;if(n&&n.length>0){for(var s=0,i=0;i<n.length;i++)s+=n[i].seat_yupiao;if(0===s)return this.data.qiangpiaoStatus?(S.default.moduleView("b_qqhv3747"),void(0,v.default)({title:"提示",message:"该座席余票不足，建议您选择其他座席，或进行抢票",showCancelButton:!0,selector:"#zan-dialog",buttons:[{text:"切换座席",type:"cancel"},{text:"去抢票",color:"#F24E4C",type:"navigator",target:"self"}]},this).then((function(e){var n=e.type;"navigator"===n?(S.default.moduleClick("b_66j1st3q"),setTimeout((function(){k.navigateBack({delta:1}),t.goGrabTicketPageIndex()}),300)):"cancel"===n&&a.setData({isShowTrainSeats:!0})}))):void k.showModal({title:"提示",content:"该车次已无票，请选择其他车次",showCancel:!1,confirmColor:"#ff9a14",confirmText:"知道了",success:function(){k.navigateBack({delta:1})}})}k.showToast({title:"该座席无票或余票不足，您可选择其它座席",icon:"none"})}else if(499===e.fail_code){var r=e.fail_message||"离发车时间较近，无法提交订单";k.showToast({title:r,success:function(){k.navigateBack({delta:1})}})}else k.showToast({title:e.fail_message,icon:"none"})},getPhoneNumber:function(e){var t=this;k.login({success:function(n){a.default.decryptWxPhoneNumber({encryptedData:e.detail.encryptedData,iv:e.detail.iv,code:n.code}).then((function(e){t.setData({phone:e.phoneNumber||""})})).catch((function(){}))}})},showPayDetailHandler:function(){var e=this.data.payDetail;e.isShowPayDetal||S.default.moduleClick("b_midyvq3l"),e.isShowPayDetal=!e.isShowPayDetal,this.setData({payDetail:e})},showFillPassengerIdHandler:function(){var e=this.data.fillPassengerInfo;S.default.moduleClick("b_traffic_t8tt3p0l_mc"),this.setData({fillPassengerInfo:{isShowFillPassengerModal:!e.isShowFillPassengerModal}})},showPaperInfoHandler:function(){var e=this.data.fillPassengerInfo;this.setData({fillPassengerInfo:{isShowFillPassengerModal:!e.isShowFillPassengerModal}})},showPaperInfoConfirmHandler:function(){var e=this.data.paperInfoConfirm;this.setData({paperInfoConfirm:{isShowModal:!e.isShowModal}})},gotoSubmitOrderHandler:function(){var e=this.data,a=e.currentSeat,n=e.payDetail,s=(e.passenger||{}).selectedPassengers,i=void 0===s?[]:s;this.setData({needShowPaperInfoModal:!1,paperInfoConfirm:t(t({},this.data.paperInfoConfirm),{},{isShowModal:!1})});var r=i.some((function(e){return e.passenger_type===l.STUDENT_TYPE})),o=r?"b_traffic_sf4d7nws_mc":"b_traffic_xucfcj0d_mc",c=r?{button_name:"购买成人票"}:null;if(S.default.moduleClick(o,c),r){var u=w.default.isStudentToAdultFunc(a,this.data),d=u.passenger&&u.passenger.selectedPassengers,f=w.default.getPayDetail(d,a,n);this.setData(t(t({},u),{},{payDetail:Object.assign(n,f),isShowTrainSeats:!1}))}this.submitOrderHandler()},getPaperElectricParam:function(e){var a=this.data,n=a.agreementStatus,s=a.customeSeatList,i=C.default.getSeatSelectResultString(this.data),r=C.default.getSeatCnt(s);e&&1!==C.default.getSeatOptType(t(t({},this.data),{},{isPaperStatus:e}))&&(r=0);var o=C.default.isCDG(this.data)&&this.data.isPaper;return{is_paper:!0,isPaperElectric:!0,paper_backup:!0,customSelectSeats:i,allow_other_seats:n,paper_low_seat:"".concat(r||"0"),paperElectricCostList:o?null:C.default.getPaperElectricCostList(this.data)}},fillPassengerIdNoHandler:function(e){var a=this;if(e.detail){var n=this.data,s=n.fillPassengerInfo,i=n.passenger,r=(i||{}).selectedPassengers,o=s,c=(void 0===r?[]:r).map((function(a){var n=s&&s.passenger&&s.passenger.passenger_name;if(a.passenger_name===n){var i=t(t({},a),{},{passenger_id_no:e.detail});return o=i,i}return a})),l={account12306:this.data.account12306,isFillPassengerIdNo:!0,passengerRequestList:[o]};T.trainNetWork.post("/passenger/batchUpdatePassenger",l,{showBusinessError:!1,extractData:!1,query:l}).then((function(e){e&&0!==e.status?k.showToast({title:e.message||"更新失败",icon:"none"}):(a.setData({passenger:t(t({},i),{},{selectedPassengers:c}),fillPassengerInfo:{isShowFillPassengerModal:!1,passenger:{}}}),a.submitOrderHandler())}))}},handleLogin:function(e){var t=e.detail,a=t.isSelectedFreeLogin,n=t.account12306,s={isPaper:a};n&&(s.account12306=n),this.setData(s)}},o.default,i.default,c.default,r.default),D);
},{isPage:true,isComponent:true,currentFile:'train/pages/buy/index.js'});require("train/pages/buy/index.js");$gwx97_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_32 || [];
function gz$gwx97_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onTapPage'])
Z([3,'onTouchMovePage'])
Z([[7],[3,'tips']])
Z([3,'index'])
Z([3,'month'])
Z([[7],[3,'dates']])
Z(z[3])
Z([3,'cal-month-days'])
Z([3,'ix'])
Z([3,'it'])
Z([[7],[3,'month']])
Z(z[8])
Z([3,'clickDate'])
Z([a,[3,'cal-date '],[[2,'?:'],[[2,'||'],[[2,'||'],[[2,'||'],[[6],[[7],[3,'grabDates']],[[6],[[7],[3,'it']],[3,'date']]],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'chosenStart']],[[7],[3,'chosenEnd']]],[[2,'>='],[[6],[[7],[3,'it']],[3,'date']],[[7],[3,'chosenStart']]]],[[2,'<='],[[6],[[7],[3,'it']],[3,'date']],[[7],[3,'chosenEnd']]]]],[[2,'&&'],[[7],[3,'chosenStart']],[[2,'==='],[[6],[[7],[3,'it']],[3,'date']],[[7],[3,'chosenStart']]]]],[[2,'&&'],[[7],[3,'date']],[[2,'==='],[[6],[[7],[3,'it']],[3,'date']],[[7],[3,'date']]]]],[1,'cal-colored'],[1,'']]])
Z([[6],[[7],[3,'it']],[3,'date']])
Z([[6],[[7],[3,'it']],[3,'price']])
Z([[6],[[7],[3,'it']],[3,'text']])
Z([[6],[[7],[3,'it']],[3,'desc']])
Z([[2,'&&'],[[6],[[7],[3,'it']],[3,'date']],[[6],[[7],[3,'it']],[3,'price']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'options']],[3,'channel']],[1,'train']],[[6],[[7],[3,'it']],[3,'lunarDate']]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'options']],[3,'channel']],[1,'hotel']],[[2,'!'],[[2,'&&'],[[2,'==='],[[7],[3,'state']],[1,1]],[[7],[3,'chosenEnd']]]]])
Z([[7],[3,'isShowGrabBtn']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_32=true;
var x=['./train/pages/calendar/calendar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_32_1()
var oTE=_mz(z,'view',['bindtap',0,'bindtouchmove',1],[],e,s,gg)
var lUE=_v()
_(oTE,lUE)
if(_oz(z,2,e,s,gg)){lUE.wxVkey=1
}
var tWE=_v()
_(oTE,tWE)
var eXE=function(oZE,bYE,x1E,gg){
var f3E=_n('view')
_rz(z,f3E,'class',7,oZE,bYE,gg)
var h5E=_v()
_(f3E,h5E)
var o6E=function(o8E,c7E,l9E,gg){
var tAF=_mz(z,'view',['bindtap',12,'class',1,'data-date',2,'data-price',3,'data-text',4],[],o8E,c7E,gg)
var eBF=_v()
_(tAF,eBF)
if(_oz(z,17,o8E,c7E,gg)){eBF.wxVkey=1
}
var bCF=_v()
_(tAF,bCF)
if(_oz(z,18,o8E,c7E,gg)){bCF.wxVkey=1
}
var oDF=_v()
_(tAF,oDF)
if(_oz(z,19,o8E,c7E,gg)){oDF.wxVkey=1
}
eBF.wxXCkey=1
bCF.wxXCkey=1
oDF.wxXCkey=1
_(l9E,tAF)
return l9E
}
h5E.wxXCkey=2
_2z(z,10,o6E,oZE,bYE,gg,h5E,'it','ix','ix')
var c4E=_v()
_(f3E,c4E)
if(_oz(z,20,oZE,bYE,gg)){c4E.wxVkey=1
}
c4E.wxXCkey=1
_(x1E,f3E)
return x1E
}
tWE.wxXCkey=2
_2z(z,5,eXE,e,s,gg,tWE,'month','index','index')
var aVE=_v()
_(oTE,aVE)
if(_oz(z,21,e,s,gg)){aVE.wxVkey=1
}
lUE.wxXCkey=1
aVE.wxXCkey=1
_(r,oTE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/calendar/calendar.wxml'] = [$gwx97_XC_32, './train/pages/calendar/calendar.wxml'];else __wxAppCode__['train/pages/calendar/calendar.wxml'] = $gwx97_XC_32( './train/pages/calendar/calendar.wxml' );
	;__wxRoute = "train/pages/calendar/calendar";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/calendar/calendar.js";define("train/pages/calendar/calendar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/objectSpread2"),a=e(require("../../../npm/date-fns/format/index.js")),n=e(require("../../../npm/@mtfe/wxapp-rohr/dist/rohr.js")),r=e(require("../../common/storage")),i=e(require("./date-format")),s=e(require("../../common/lx")),o=require("../../common/request"),c=e(require("./lunarUtil")),d=e(require("../../utils/owlPage")),l=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),u=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,h=864e5;(0,d.default)({data:{date:"",dates:[],grabDates:{},isShowGrabBtn:!1,ranges:{start:"",end:"",range:0},options:{},datePrice:{},state:1,tips:"",yushouDay:0,holidys:[],paddingTopOfContent:0},onLoad:function(e){var t,a=e.channel,n=e.date,r=e.checkInTime,o=e.checkOutTime,c=e.start,d=void 0===c?new Date:c,u=e.end,g=e.range,f=void 0===g?60:g,D=e.grabDates,y=void 0===D?"":D,p=l.getStorageSync("/train/switches")||{};d=(0,i.default)(new Date(d),"yyyy-mm-dd"),t=(0,i.default)(new Date(d).getTime()+h*f,"yyyy-mm-dd"),n=new Date(n).getTime();var m=p.calendar?p.calendar.yuShouDay+p.calendar.calendarDay+1:0,v="";if("train-grabticket"===a){v="支持选多个日期，可大幅度提升成功率！",m>0&&(v="建议开启预约抢票，开售自动抢\n"+v);var b=y?y.split(","):[],w={};b.forEach((function(e){var t=new Date(e).getTime();w[t]=!0})),this.setData({grabDates:w,isShowGrabBtn:b.length>0})}else v=p.calendar&&p.calendar.calendarInfo&&p.calendar.calendarInfo.tips&&p.calendar.calendarInfo.tips.tips||"";this.setData({date:n,options:e,ranges:{start:d,end:t,range:f},chosenStart:Number(r),chosenEnd:Number(o),tips:v,yushouDay:m}),this.setStyle(),this.getPrice(e),s.default.pageView("c_rkis3mqq")},scrollToSelectedMonth:function(){var e=this.data.date,t=(new Date).getMonth()+1,a=new Date(e).getMonth()+1,n=12*(new Date(e).getFullYear()-(new Date).getFullYear())+a-t;if(n){var r=l.createSelectorQuery();r.selectAll(".cal-month").boundingClientRect(),r.exec((function(e){if(e&&e[0]){for(var t=0,a=0;a<n;)t+=e[0][a]&&e[0][a].height||0,a++;l.pageScrollTo({scrollTop:t,duration:300})}}))}},setStyle:function(){var e=this,t=l.createSelectorQuery();t.select(".fixed-container").boundingClientRect(),t.exec((function(t){t&&t[0]&&e.setData({paddingTopOfContent:t[0]&&t[0].height||0})}))},getPrice:function(e){this.getHoliday(e)},getHoliday:function(e){var t=this;o.trainNetWork.get("/holiday").then((function(a){t.setData({holidys:a.dateList||[]}),t.initialize(e)})).catch((function(){}))},initialize:function(e){var a=this,n=[];function r(){return n[n.length-1]}function s(e,t,a){var n=arguments.length>3&&void 0!==arguments[3]&&arguments[3],i=arguments.length>4&&void 0!==arguments[4]&&arguments[4],o=r(),c=n||i?t-1:t;if(n){var d=new Date(a.getTime()-h*c);s(e,d.getDay())}for(var l=c;--l>=0;)if(a&&(n||i)){var u=new Date(a.getTime()-h*(l+1));o.push({text:u.getDate(),date:1,lunarDate:e?e.getLunarDay(u,"D"):null,pricedata:{},disabled:!0})}else o.push({text:"",date:1,pricedata:{}})}l.getStorageSync("train_show_chiness");new Promise((function(e){e(c.default)})).then((function(o){for(var c=a.data,d=c.datePrice,l=c.ranges,u=l.start,g=l.range,f=c.yushouDay,D=c.holidys,y=new Date(u),p=y.getTime(),m="train"===e.channel||"train-grabticket"===e.channel,v=m?f:g,b=function(a){var c=new Date(p+h*a);c-p==0?(n.push([]),s(o,c.getDate(),c,!0)):1===c.getDate()&&(n.push([]),s(o,c.getDay(),c,!1));var l=r(),u=m&&a>=g?"预约":"",f=0===a?"今天":1===a?"明天":c.getDate(),y={text:f,date:Number(c)};if("flight"===e.channel){var b=d[(0,i.default)(c,"yyyy-mm-dd")]||{},S=b.holiday,T=b.icon,k=b.price,q=void 0===k?"":k,x=b.isLowest;y=t(t({},y),{},{price:q,desc:S||T||"",isLowest:x})}else{var M=D.filter((function(e){return e.date===(0,i.default)(c,"yyyy-mm-dd")}))[0],j=M&&M.holiday||"",O=M&&M.icon||"",Y=M&&M.style||"";y=t(t({},y),{},{text:j||f,isReserve:a>=g,lunarDate:o?o.getLunarDay(c,"D"):null,desc:O||u||"",holidayStyle:Y,isWeekend:0===c.getDay()||6===c.getDay()})}if(l.push(y),a===v-1){var P=new Date(c.getFullYear(),c.getMonth()+1,0).getDate()-c.getDate()+1;s(o,P,new Date(c.getTime()+h*P),!1,!0)}w=a+=1},w=0;w<v;)b(w);a.setData({firstMonth:y.getMonth(),firstYear:y.getFullYear(),currentMonth:y.getMonth(),currentYear:y.getFullYear(),dates:n}),a.scrollToSelectedMonth()}))},clickDate:function(e){var t=this.data.options.channel,a=e.currentTarget.dataset||{},n=a.date,s=a.price,o=a.text;if(1!==n&&o){var c={};if("hotel"===t){var d=!1,u=this.data,h=u.state,g=u.chosenStart;if(1===h||g>=n?Object.assign(c,{chosenStart:n,chosenEnd:0,state:2}):(Object.assign(c,{chosenEnd:n,state:1}),d=!0),this.setData(c),!d)return;var f=this.data.chosenStart,D=this.data.chosenEnd,y=getApp().globalData;Object.assign(y,{checkInTime:f,checkOutTime:D})}else{if("train-grabticket"===t){var p=this.data.grabDates;return!p[n]&&Object.keys(p).filter((function(e){return p[e]})).length>=5?void l.showToast({title:"所选日期不能超过5个",icon:"none"}):(p[n]=!p[n],void this.setData({grabDates:p,isShowGrabBtn:0!==Object.keys(p).filter((function(e){return p[e]})).length}))}Object.assign(c,{date:n}),this.setData(c);var m=(0,i.default)(n,"yyyy-mm-dd");r.default.set("date.".concat(t),{chosenStart:{date:n,dateStr:m,price:s}})}setTimeout((function(){l.navigateBack()}),300)}},onTapPage:function(e){n.default.t(e)},onTouchMovePage:function(e){n.default.m(e)},setGrabDates:function(){var e=this.data.grabDates,t=Object.keys(e).filter((function(t){return e[t]})).map((function(e){return(0,a.default)(new Date(parseInt(e)),"YYYY-MM-DD")})).sort((function(e,t){return e.replace(/-/g,"")-t.replace(/-/g,"")}));r.default.set("/train/selectDates",t),l.navigateBack()}},u);
},{isPage:true,isComponent:true,currentFile:'train/pages/calendar/calendar.js'});require("train/pages/calendar/calendar.js");$gwx97_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_33 || [];
function gz$gwx97_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'needSuggests']])
Z([3,'search flex'])
Z([3,'scaleToFill'])
Z([3,'https://p0.meituan.net/travelcube/9162a153e9a801a6929a2f22788660c4399.png'])
Z([[7],[3,'inputValue']])
Z([3,'clear'])
Z([3,'close-icon'])
Z(z[2])
Z([3,'https://p1.meituan.net/travelcube/df697c40dfe218771c4ff50cd5a8ddec508.png'])
Z([[7],[3,'showSuggests']])
Z([3,'page suggests'])
Z([3,'city-body'])
Z([3,'true'])
Z([[7],[3,'resultcontent']])
Z([3,'index'])
Z([[2,'?:'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'tag']]],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'childList']],[3,'length']],[1,0]]],[1,'padding-list-content'],[1,'list-content']])
Z([3,'pickSuggest'])
Z([3,'result-item'])
Z([[7],[3,'item']])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'tag']],[3,'style']],[3,'fontColor']])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'childList']],[3,'length']],[1,0]])
Z([3,'idx'])
Z([3,'childListItem'])
Z([[6],[[7],[3,'item']],[3,'childList']])
Z(z[21])
Z(z[16])
Z([3,'child-list-item'])
Z([[7],[3,'childListItem']])
Z([3,'icon-zhuanzhe'])
Z([3,'https://p0.meituan.net/travelcube/97cde4615e159afc97e9e3cfea197840281.png'])
Z([[6],[[6],[[7],[3,'childListItem']],[3,'display']],[1,0]])
Z([[2,'!'],[[6],[[7],[3,'resultcontent']],[3,'length']]])
Z(z[11])
Z(z[12])
Z([3,'100%'])
Z([3,'400'])
Z([[7],[3,'toView']])
Z([[7],[3,'scrollTop']])
Z(z[12])
Z([[6],[[7],[3,'recentList']],[3,'length']])
Z([3,'city'])
Z([[7],[3,'recentList']])
Z([3,'id'])
Z([3,'pickCity'])
Z([3,'city-hot-item'])
Z([[6],[[7],[3,'city']],[3,'code']])
Z([[6],[[7],[3,'city']],[3,'id']])
Z([[6],[[7],[3,'city']],[3,'keyword']])
Z([[6],[[7],[3,'city']],[3,'name']])
Z([[6],[[7],[3,'cityTypeEnum']],[3,'history']])
Z([[6],[[7],[3,'city']],[3,'isLocal']])
Z([3,'local-icon'])
Z([3,'scallToFill'])
Z([3,'https://p0.meituan.net/travelcube/6f7ab9f95400406ed07bdacbeaccbb7f391.png'])
Z([[6],[[7],[3,'historyList']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_33=true;
var x=['./train/pages/city/city.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_33_1()
var oFF=_v()
_(r,oFF)
if(_oz(z,0,e,s,gg)){oFF.wxVkey=1
var cHF=_n('view')
_rz(z,cHF,'class',1,e,s,gg)
var oJF=_mz(z,'image',['mode',2,'src',1],[],e,s,gg)
_(cHF,oJF)
var hIF=_v()
_(cHF,hIF)
if(_oz(z,4,e,s,gg)){hIF.wxVkey=1
var cKF=_mz(z,'view',['catchtap',5,'class',1],[],e,s,gg)
var oLF=_mz(z,'image',['mode',7,'src',1],[],e,s,gg)
_(cKF,oLF)
_(hIF,cKF)
}
hIF.wxXCkey=1
hIF.wxXCkey=3
_(oFF,cHF)
}
var fGF=_v()
_(r,fGF)
if(_oz(z,9,e,s,gg)){fGF.wxVkey=1
var lMF=_n('view')
_rz(z,lMF,'class',10,e,s,gg)
var tOF=_mz(z,'scroll-view',['class',11,'scrollY',1],[],e,s,gg)
var ePF=_v()
_(tOF,ePF)
var bQF=function(xSF,oRF,oTF,gg){
var cVF=_n('view')
_rz(z,cVF,'class',15,xSF,oRF,gg)
var oXF=_mz(z,'view',['catchtap',16,'class',1,'data-city',2],[],xSF,oRF,gg)
var cYF=_v()
_(oXF,cYF)
if(_oz(z,19,xSF,oRF,gg)){cYF.wxVkey=1
}
cYF.wxXCkey=1
_(cVF,oXF)
var hWF=_v()
_(cVF,hWF)
if(_oz(z,20,xSF,oRF,gg)){hWF.wxVkey=1
var oZF=_v()
_(hWF,oZF)
var l1F=function(t3F,a2F,e4F,gg){
var o6F=_mz(z,'view',['catchtap',25,'class',1,'data-city',2],[],t3F,a2F,gg)
var o8F=_mz(z,'image',['class',28,'src',1],[],t3F,a2F,gg)
_(o6F,o8F)
var x7F=_v()
_(o6F,x7F)
if(_oz(z,30,t3F,a2F,gg)){x7F.wxVkey=1
}
x7F.wxXCkey=1
_(e4F,o6F)
return e4F
}
oZF.wxXCkey=4
_2z(z,23,l1F,xSF,oRF,gg,oZF,'childListItem','idx','idx')
}
hWF.wxXCkey=1
hWF.wxXCkey=3
_(oTF,cVF)
return oTF
}
ePF.wxXCkey=4
_2z(z,13,bQF,e,s,gg,ePF,'item','index','index')
_(lMF,tOF)
var aNF=_v()
_(lMF,aNF)
if(_oz(z,31,e,s,gg)){aNF.wxVkey=1
}
aNF.wxXCkey=1
_(fGF,lMF)
}
var f9F=_mz(z,'scroll-view',['class',32,'enableBackToTop',1,'height',2,'lowerThreshold',3,'scrollIntoView',4,'scrollTop',5,'scrollY',6],[],e,s,gg)
var c0F=_v()
_(f9F,c0F)
if(_oz(z,39,e,s,gg)){c0F.wxVkey=1
var oBG=_v()
_(c0F,oBG)
var cCG=function(lEG,oDG,aFG,gg){
var eHG=_mz(z,'view',['catchtap',43,'class',1,'data-code',2,'data-id',3,'data-keyword',4,'data-name',5,'data-type',6],[],lEG,oDG,gg)
var bIG=_v()
_(eHG,bIG)
if(_oz(z,50,lEG,oDG,gg)){bIG.wxVkey=1
var oJG=_mz(z,'image',['class',51,'model',1,'src',2],[],lEG,oDG,gg)
_(bIG,oJG)
}
bIG.wxXCkey=1
bIG.wxXCkey=3
_(aFG,eHG)
return aFG
}
oBG.wxXCkey=4
_2z(z,41,cCG,e,s,gg,oBG,'city','index','id')
}
var hAG=_v()
_(f9F,hAG)
if(_oz(z,54,e,s,gg)){hAG.wxVkey=1
}
c0F.wxXCkey=1
c0F.wxXCkey=3
hAG.wxXCkey=1
_(r,f9F)
oFF.wxXCkey=1
oFF.wxXCkey=3
fGF.wxXCkey=1
fGF.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/city/city.wxml'] = [$gwx97_XC_33, './train/pages/city/city.wxml'];else __wxAppCode__['train/pages/city/city.wxml'] = $gwx97_XC_33( './train/pages/city/city.wxml' );
	;__wxRoute = "train/pages/city/city";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/city/city.js";define("train/pages/city/city.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,e=t(require("./api")),i=t(require("../../common/storage")),a=t(require("./lxstat")),s=t(require("../../utils/owlPage")),n=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),r=require("../../../npm/@mtfe/archer/dist/es6/index.js").page;(0,s.default)({data:{searchInputHolderStyle:"color: #b2b2b2;",cityList:[],cityKeys:[],recentList:[],hotList:[],suggests:[],needSuggests:!0,showSuggests:!1,locate:null,searchTime:Date.now(),toView:"",scrollTop:0,inputValue:"",options:{},historyList:[],cityTypeEnum:{search:"search",history:"recent",hot:"hot",other:"other"}},onLoad:function(t){n.hideShareMenu(),this.setData({options:t,needSuggests:!0}),this.getCitys(t),a.default.pv()},clear:function(){this.setData({inputValue:"",showSuggests:!1})},pickCity:function(t){var e=t.currentTarget.dataset,i=e.id,s=void 0===i?"":i,n=e.keyword,r=void 0===n?"":n,c=e.name,o=void 0===c?"":c,u=e.code,d=void 0===u?"":u,h=e.type;this.savePick({id:s,name:o,code:d,keyword:r}),h===this.data.cityTypeEnum.history?a.default.historyCityClick(o):h===this.data.cityTypeEnum.hot?a.default.hotCityClick(o):a.default.otherCityClick(o)},pickSuggest:function(t){var e=t.currentTarget.dataset.city,i=this.data.inputValue,a=e.id,s=e.name,n=e.code;n&&this.savePick({id:a,name:s,code:n,keyword:i})},pickRoute:function(t){var e=t.currentTarget.dataset.route;i.default.set("city.home.train",e),i.default.set("city.train",e),n.navigateBack()},savePick:function(t){var e=this.data,a=e.recentList,s=e.options.type;t.id=String(t.id),a[0]&&a[0].isLocal&&a.shift(),a=this.addRecentCity(a,t);var r=i.default.get("city.home.train","Object")||{};r[s]=t,i.default.set("city.home.train",r),i.default.set("city.train",r),i.default.set("rencentCity.train",a),n.navigateBack()},addRecentCity:function(t,e){var i=e.id,a=e.code;if(!i&&!a)return t;var s=[e];return t.forEach((function(t){(i&&i!==t.id||a&&a!==t.code)&&s.push(t)})),s},getCitys:function(t){var a=this,s=t.id,n=void 0===s?"":s,r=t.keyword,c=void 0===r?"":r,o=t.name,u=void 0===o?"":o,d=getApp().$locate||{};e.default.getCities().then((function(t){var e=t.cityList,s=void 0===e?[]:e,r=t.hotcity,o=void 0===r?[]:r,h=[];s.forEach((function(t){h.push(t.group),t.values.forEach((function(t){t.code&&t.name===d.name&&(d.code=t.code)}))}));var l=[],g=[];try{l=i.default.get("rencentCity.train","Object")||[],l=(l=a.addRecentCity(l,{id:d.id,name:d.name,code:d.code,isLocal:!0})).slice(0,6),g=(i.default.get("train/historyRoutes","Object")||[]).slice(0,6)}catch(t){}a.setData({id:n,name:u,inputValue:c,cityList:s,cityKeys:h,locate:d,recentList:l,hotList:o,historyList:g})}))},search:function(t){var i=this,a=i.data.searchTime,s=t.detail.value||"",n=Date.now();return n-a<300?s:s?(i.setData({searchTime:n,inputValue:s}),void e.default.suggests({keyword:s}).then((function(t){var e=t.map((function(t){return Object.assign({},t,{display:i.highLight(t.display,t.highlight||{start:0,length:0}),childList:(t.childList||[]).map((function(t){return t.display=i.highLight(t.display,t.highlight||{start:0,length:0}),t}))})}));i.setData({suggests:t,resultcontent:e,showSuggests:!0})})).catch((function(){}))):s},highLight:function(t,e){var i=t.substring(e.start,e.start+e.length);return[t.substring(0,e.start),t.substring(e.start,e.start+e.length),t.substring(e.start+e.length,t.length)].map((function(t){return{text:t,highlight:t===i}})).filter((function(t){return t.text}))},scrollToMe:function(t){var e=t.currentTarget.dataset.group;this.setData({toView:e})},handleInputfocus:function(){a.default.searchInputClick()}},r);
},{isPage:true,isComponent:true,currentFile:'train/pages/city/city.js'});require("train/pages/city/city.js");$gwx97_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_34 || [];
function gz$gwx97_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_34=true;
var x=['./train/pages/free-order-sharing/components/activity-description/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_34_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/free-order-sharing/components/activity-description/index.wxml'] = [$gwx97_XC_34, './train/pages/free-order-sharing/components/activity-description/index.wxml'];else __wxAppCode__['train/pages/free-order-sharing/components/activity-description/index.wxml'] = $gwx97_XC_34( './train/pages/free-order-sharing/components/activity-description/index.wxml' );
	;__wxRoute = "train/pages/free-order-sharing/components/activity-description/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/free-order-sharing/components/activity-description/index.js";define("train/pages/free-order-sharing/components/activity-description/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({data:{descriptions:[{title:"参与须知",ps:["1. 购买火车票时，加购1元抽奖（产品），或火车票订单支付成功后在3天内邀请4位好友助力，均可参与此活动具备抽奖资格。","2. 每日20:00进行抽奖，中奖概率100%，奖品为火车票免单、2个抢票加速包、1元优惠券中的一种。","3. 每日20:00抽奖结束后，若抽中优惠券或抢票加速包，系统会自动发放至用户的美团账户中，可在购票时抵用等额票款，或抵用等额抢票加速服务。","4. 每日20:00抽奖结束后，若抽中免单，系统将在用户乘车出行次日通知用户并发起退款，可注意App通知或前往火车票订单详情页面查看中奖信息，出行前退票则默认放弃兑奖资格。","5. 参与抽奖活动的订单，若在当期抽奖前主动申请退票，则所获得的奖品只能为获得优惠券或抢票加速包，不包括免单。","6. 参与抽奖活动的订单，若在开奖前出票失败，1元抽奖（产品）退款，不参与本期抽奖。","7. 其他情况均不退1元抽奖（产品），以订单实际支付车票金额参与当期抽奖。","8. 参与活动的用户若存在任何不正当行为（包括但不限于恶意套现、机器作弊等），美团火车票有权取消其抽奖资格、或兑现获得的奖励。","9. 在法律允许的范围内，美团火车票有权对活动的规则及条款作出适当修改与调整。"]},{title:"特别说明",ps:["1. 抽中免单的订单车票必须被实际消费（即发车后真实出行），发车次日将全额退还该笔订单的实际支付票款，最高封顶500元（不含服务费、保险、优惠券、免单产品等增值服务费用）。","2. 抽中等额优惠券或抢票加速包的用户，可在美团app或小程序购买火车票时享受优惠，每张订单限用1张优惠券且不可与其它优惠券同享。"]}]}});
},{isPage:false,isComponent:true,currentFile:'train/pages/free-order-sharing/components/activity-description/index.js'});require("train/pages/free-order-sharing/components/activity-description/index.js");$gwx97_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_35 || [];
function gz$gwx97_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'container '],[[2,'?:'],[[2,'||'],[[2,'||'],[[2,'||'],[[7],[3,'isInvitee']],[[2,'>'],[[7],[3,'currentInviteeNum']],[1,0]]],[[2,'<'],[[7],[3,'lotteryTime']],[[7],[3,'currentTime']]]],[[2,'==='],[[7],[3,'inviteStatus']],[[6],[[7],[3,'INVITE_STATUS']],[3,'LOCKING']]]],[1,'has-invitee'],[1,'']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'lotteryType']],[[6],[[7],[3,'LOTTERY_TYPE']],[3,'FREE_ORDER']]],[[2,'!'],[[7],[3,'welfareInfo']]]])
Z([[2,'!'],[[7],[3,'networkErrorMessage']]])
Z([[7],[3,'welfareInfo']])
Z([3,'reward'])
Z([[2,'==='],[[6],[[7],[3,'welfareInfo']],[3,'userAwardTypeCode']],[[6],[[7],[3,'USER_AWARD_TYPE']],[3,'NEW_CUSTOMER']]])
Z([[6],[[7],[3,'welfareInfo']],[3,'expireTimeMD']])
Z([[7],[3,'formattedUserList']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'avatarUrl']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'__isInvitee']]],[[6],[[7],[3,'item']],[3,'levelDesc']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isInvitee']]],[[6],[[7],[3,'item']],[3,'levelDesc']]])
Z([[7],[3,'isInvitee']])
Z([[7],[3,'networkErrorMessage']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'welfareInfo']]],[[2,'!=='],[[7],[3,'inviteStatus']],[[6],[[7],[3,'INVITE_STATUS']],[3,'MAX_HELP']]]])
Z([[2,'||'],[[2,'||'],[[7],[3,'welfareInfo']],[[2,'!=='],[[7],[3,'inviteStatus']],[[6],[[7],[3,'INVITE_STATUS']],[3,'LOCKING']]]],[[2,'==='],[[7],[3,'lotteryType']],[[6],[[7],[3,'LOTTERY_TYPE']],[3,'FREE_ORDER']]]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'welfareInfo']],[[6],[[7],[3,'welfareInfo']],[3,'couponRuleList']]],[[6],[[6],[[7],[3,'welfareInfo']],[3,'couponRuleList']],[3,'length']]])
Z([[7],[3,'isShowWelfareDescModal']])
Z([3,'使用规则'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_35=true;
var x=['./train/pages/free-order-sharing/components/operation-area/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_35_1()
var fMG=_n('view')
_rz(z,fMG,'class',0,e,s,gg)
var cNG=_v()
_(fMG,cNG)
if(_oz(z,1,e,s,gg)){cNG.wxVkey=1
}
var hOG=_v()
_(fMG,hOG)
if(_oz(z,2,e,s,gg)){hOG.wxVkey=1
}
var oPG=_v()
_(fMG,oPG)
if(_oz(z,3,e,s,gg)){oPG.wxVkey=1
var lSG=_n('view')
_rz(z,lSG,'class',4,e,s,gg)
var aTG=_v()
_(lSG,aTG)
if(_oz(z,5,e,s,gg)){aTG.wxVkey=1
}
var tUG=_v()
_(lSG,tUG)
if(_oz(z,6,e,s,gg)){tUG.wxVkey=1
}
aTG.wxXCkey=1
tUG.wxXCkey=1
_(oPG,lSG)
}
else{oPG.wxVkey=2
var eVG=_v()
_(oPG,eVG)
var bWG=function(xYG,oXG,oZG,gg){
var c2G=_v()
_(oZG,c2G)
if(_oz(z,9,xYG,oXG,gg)){c2G.wxVkey=1
var h3G=_v()
_(c2G,h3G)
if(_oz(z,10,xYG,oXG,gg)){h3G.wxVkey=1
}
h3G.wxXCkey=1
}
else{c2G.wxVkey=2
var o4G=_v()
_(c2G,o4G)
if(_oz(z,11,xYG,oXG,gg)){o4G.wxVkey=1
}
o4G.wxXCkey=1
}
c2G.wxXCkey=1
return oZG
}
eVG.wxXCkey=2
_2z(z,7,bWG,e,s,gg,eVG,'item','index','index')
}
var cQG=_v()
_(fMG,cQG)
if(_oz(z,12,e,s,gg)){cQG.wxVkey=1
var c5G=_v()
_(cQG,c5G)
if(_oz(z,13,e,s,gg)){c5G.wxVkey=1
}
else{c5G.wxVkey=2
var o6G=_v()
_(c5G,o6G)
if(_oz(z,14,e,s,gg)){o6G.wxVkey=1
}
var l7G=_v()
_(c5G,l7G)
if(_oz(z,15,e,s,gg)){l7G.wxVkey=1
}
o6G.wxXCkey=1
l7G.wxXCkey=1
}
c5G.wxXCkey=1
}
else{cQG.wxVkey=2
}
var oRG=_v()
_(fMG,oRG)
if(_oz(z,16,e,s,gg)){oRG.wxVkey=1
var a8G=_mz(z,'half-modal',['show',17,'title',1],[],e,s,gg)
_(oRG,a8G)
}
cNG.wxXCkey=1
hOG.wxXCkey=1
oPG.wxXCkey=1
cQG.wxXCkey=1
oRG.wxXCkey=1
oRG.wxXCkey=3
_(r,fMG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/free-order-sharing/components/operation-area/index.wxml'] = [$gwx97_XC_35, './train/pages/free-order-sharing/components/operation-area/index.wxml'];else __wxAppCode__['train/pages/free-order-sharing/components/operation-area/index.wxml'] = $gwx97_XC_35( './train/pages/free-order-sharing/components/operation-area/index.wxml' );
	;__wxRoute = "train/pages/free-order-sharing/components/operation-area/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/free-order-sharing/components/operation-area/index.js";define("train/pages/free-order-sharing/components/operation-area/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../../common/navigate"),n=require("../../constant"),r=e(require("../../eventTrack")),l=require("../../utils"),o=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0});Component({properties:{networkErrorMessage:{type:String,value:""},isInvitee:{type:Boolean,value:!0},currentInviteeNum:{type:Number,value:0},activityPayed:{type:Boolean,value:!1},giveLevelList:{type:Array,value:[]},inviteUserList:{type:Array,value:[]},currentTime:{type:Number,value:Date.now()},lotteryTime:{type:Number,value:0},freeAmount:{type:Number,value:0},welfareInfo:{type:Object,value:null},lotteryType:{type:Number,value:-1},inviteStatus:{type:Number,value:-1},countdownTime:{type:Object,value:{hh:"00",mm:"00",ss:"00"}},initiatorDrawMultiple:{type:Number,value:0},initiatorNextLevel:{type:Object,value:{}},topLevelDesc:{type:String,value:""},isAbleToShowCountdown:{type:Boolean,value:!0},subtitle:{type:String,value:""},formattedUserList:{type:Array,value:[]},initiatorInviteTag:{type:String,value:""}},data:{maxInviteeNum:n.MAX_INVITEE_NUM,isShowWelfareDescModal:!1,LOTTERY_TYPE:n.LOTTERY_TYPE,INVITE_STATUS:n.INVITE_STATUS,USER_AWARD_TYPE:n.USER_AWARD_TYPE,ACTIVITY_AWARD_TYPE:n.ACTIVITY_AWARD_TYPE},methods:{handleOpenAppFail:function(){(0,i.goToPageTrafficHomeIndex)()},handleHelpAgain:function(){r.default.onButtonClick("再次助力",(0,l.getTitle)(this.data),!0),this.triggerEvent("reload")},handleGoToBuyTicket:function(){r.default.onButtonClick("去订火车票，我也要抽免单",(0,l.getTitle)(this.data),this.data.isInvitee),this.handleOpenAppFail()},handleInviteeReceiveAward:function(){r.default.onButtonClick(this.data.inviteStatus===n.INVITE_STATUS.PROCESSING?"立即领取奖励":"领取我的专属奖励",(0,l.getTitle)(this.data),!0),this.triggerEvent("invitee-award")},handleSharePoster:function(){var e=this;return a(t().mark((function a(){var i,n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r.default.onButtonClick("生成海报炫耀一下",(0,l.getTitle)(e.data),!1),o.showLoading({mask:!0}),t.prev=2,t.next=5,new Promise((function(e,t){o.downloadFile({url:"https://p0.meituan.net/travelcube/f1023f6a203497dd9399e396ca494e98533730.jpg",success:e,fail:t})}));case 5:i=t.sent,n=i.tempFilePath,o.showShareImageMenu({path:n,success:console.log,fail:console.log}),o.hideLoading(),t.next=16;break;case 11:t.prev=11,t.t0=t.catch(2),console.log(t.t0),o.hideLoading(),o.showToast({title:"海报生成失败",icon:"none"});case 16:case"end":return t.stop()}}),a,null,[[2,11]])})))()},handleGoToBuyReturn:function(){r.default.onButtonClick("预定返程车票",(0,l.getTitle)(this.data),!1),this.handleOpenAppFail()},hideWelfareDescModal:function(){this.setData({isShowWelfareDescModal:!1})},showWelfareDescModal:function(){this.setData({isShowWelfareDescModal:!0})},handleShareButtonClick:function(){r.default.onButtonClick(this.data.activityPayed?"猛戳分享，提高免单率":"继续邀请好友助力",(0,l.getTitle)(this.data),!1)}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/free-order-sharing/components/operation-area/index.js'});require("train/pages/free-order-sharing/components/operation-area/index.js");$gwx97_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_36 || [];
function gz$gwx97_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'list']])
Z([3,'url'])
Z([[2,'>'],[[7],[3,'index']],[1,0]])
Z([3,'participation-guide-icon'])
Z([[6],[[7],[3,'item']],[3,'url']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_36=true;
var x=['./train/pages/free-order-sharing/components/participation-guide/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_36_1()
var e0G=_v()
_(r,e0G)
var bAH=function(xCH,oBH,oDH,gg){
var cFH=_v()
_(oDH,cFH)
if(_oz(z,2,xCH,oBH,gg)){cFH.wxVkey=1
}
var hGH=_mz(z,'image',['class',3,'src',1],[],xCH,oBH,gg)
_(oDH,hGH)
cFH.wxXCkey=1
return oDH
}
e0G.wxXCkey=4
_2z(z,0,bAH,e,s,gg,e0G,'item','index','url')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/free-order-sharing/components/participation-guide/index.wxml'] = [$gwx97_XC_36, './train/pages/free-order-sharing/components/participation-guide/index.wxml'];else __wxAppCode__['train/pages/free-order-sharing/components/participation-guide/index.wxml'] = $gwx97_XC_36( './train/pages/free-order-sharing/components/participation-guide/index.wxml' );
	;__wxRoute = "train/pages/free-order-sharing/components/participation-guide/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/free-order-sharing/components/participation-guide/index.js";define("train/pages/free-order-sharing/components/participation-guide/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({data:{list:[{text:"购买火车票",url:"https://p0.meituan.net/travelcube/ea1dbb28b6d1bcac1449b381239391c31976.png"},{text:"分享好友",url:"https://p0.meituan.net/travelcube/6158a852dc1ab79086c3c567185ca1342564.png"},{text:"进入奖池",url:"https://p0.meituan.net/travelcube/c01a2066d2c93353e3a6e05bfdfb81931914.png"},{text:"等待开奖",url:"https://p0.meituan.net/travelcube/7f8b944c4d6d0500a962294ae0ab88991366.png"}]}});
},{isPage:false,isComponent:true,currentFile:'train/pages/free-order-sharing/components/participation-guide/index.js'});require("train/pages/free-order-sharing/components/participation-guide/index.js");$gwx97_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_37 || [];
function gz$gwx97_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'freeAmount']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_37=true;
var x=['./train/pages/free-order-sharing/components/ticket-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_37_1()
var cIH=_v()
_(r,cIH)
if(_oz(z,0,e,s,gg)){cIH.wxVkey=1
}
cIH.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/free-order-sharing/components/ticket-info/index.wxml'] = [$gwx97_XC_37, './train/pages/free-order-sharing/components/ticket-info/index.wxml'];else __wxAppCode__['train/pages/free-order-sharing/components/ticket-info/index.wxml'] = $gwx97_XC_37( './train/pages/free-order-sharing/components/ticket-info/index.wxml' );
	;__wxRoute = "train/pages/free-order-sharing/components/ticket-info/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/free-order-sharing/components/ticket-info/index.js";define("train/pages/free-order-sharing/components/ticket-info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../eventTrack"));Component({properties:{buttonText:{type:String,value:"邀请好友助力"},hideButton:{type:Boolean,value:!1},ticketInfo:{type:Object,value:{fromStationName:"--",toStationName:"--",trainCode:"---",seatTypeName:"---"}},orderAmountAfterFree:{type:Number,value:0},freeAmount:{type:Number,value:0}},data:{},methods:{handleInviteButtonClick:function(){e.default.onMainInviteButtonClick(this.data.buttonText)}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/free-order-sharing/components/ticket-info/index.js'});require("train/pages/free-order-sharing/components/ticket-info/index.js");$gwx97_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_38 || [];
function gz$gwx97_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'list']],[[6],[[7],[3,'list']],[3,'length']]])
Z([3,'container'])
Z([[7],[3,'list']])
Z([3,'index'])
Z([3,'avatar-wrapper'])
Z([3,'avatar'])
Z([[6],[[7],[3,'item']],[3,'avatarImage']])
Z([[6],[[7],[3,'item']],[3,'userSelf']])
Z([[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,4]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_38=true;
var x=['./train/pages/free-order-sharing/components/winning-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_38_1()
var lKH=_v()
_(r,lKH)
if(_oz(z,0,e,s,gg)){lKH.wxVkey=1
var aLH=_n('view')
_rz(z,aLH,'class',1,e,s,gg)
var eNH=_v()
_(aLH,eNH)
var bOH=function(xQH,oPH,oRH,gg){
var cTH=_n('view')
_rz(z,cTH,'class',4,xQH,oPH,gg)
var oVH=_mz(z,'image',['class',5,'src',1],[],xQH,oPH,gg)
_(cTH,oVH)
var hUH=_v()
_(cTH,hUH)
if(_oz(z,7,xQH,oPH,gg)){hUH.wxVkey=1
}
hUH.wxXCkey=1
_(oRH,cTH)
return oRH
}
eNH.wxXCkey=4
_2z(z,2,bOH,e,s,gg,eNH,'item','index','index')
var tMH=_v()
_(aLH,tMH)
if(_oz(z,8,e,s,gg)){tMH.wxVkey=1
}
tMH.wxXCkey=1
_(lKH,aLH)
}
lKH.wxXCkey=1
lKH.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/free-order-sharing/components/winning-list/index.wxml'] = [$gwx97_XC_38, './train/pages/free-order-sharing/components/winning-list/index.wxml'];else __wxAppCode__['train/pages/free-order-sharing/components/winning-list/index.wxml'] = $gwx97_XC_38( './train/pages/free-order-sharing/components/winning-list/index.wxml' );
	;__wxRoute = "train/pages/free-order-sharing/components/winning-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/free-order-sharing/components/winning-list/index.js";define("train/pages/free-order-sharing/components/winning-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{list:{type:Array,value:[]},lotteryTimeYMD:{type:String,value:""}},data:{isExpandAll:!1},methods:{handleExpandChange:function(){this.setData({isExpandAll:!this.data.isExpandAll})}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/free-order-sharing/components/winning-list/index.js'});require("train/pages/free-order-sharing/components/winning-list/index.js");$gwx97_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_39 || [];
function gz$gwx97_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'free-bill-sharing-page'])
Z([[2,'?:'],[[7],[3,'activityPayed']],[1,'猛戳分享，提高免单率'],[1,'邀请好友助力']])
Z([[7],[3,'freeAmount']])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[7],[3,'isInvitee']],[[2,'>'],[[7],[3,'currentInviteeNum']],[1,0]]],[[2,'<'],[[7],[3,'lotteryTime']],[[7],[3,'currentTime']]]],[[2,'==='],[[7],[3,'inviteStatus']],[[6],[[7],[3,'INVITE_STATUS']],[3,'LOCKING']]]])
Z([[7],[3,'orderAmountAfterFree']])
Z([[7],[3,'ticketInfo']])
Z([3,'page-container'])
Z([[7],[3,'activityPayed']])
Z([3,'handleInviteeReceiveAward'])
Z([3,'handlePageReload'])
Z([[7],[3,'countdownTime']])
Z([[7],[3,'currentInviteeNum']])
Z([[7],[3,'currentTime']])
Z([[7],[3,'formattedUserList']])
Z(z[2])
Z([[7],[3,'giveLevelList']])
Z([[7],[3,'initiatorDrawMultiple']])
Z([[7],[3,'initiatorInviteTag']])
Z([[7],[3,'initiatorNextLevel']])
Z([[7],[3,'inviteStatus']])
Z([[7],[3,'inviteUserList']])
Z([[7],[3,'isAbleToShowCountdown']])
Z([[7],[3,'isInvitee']])
Z([[7],[3,'lotteryTime']])
Z([[7],[3,'lotteryType']])
Z([[7],[3,'networkErrorMessage']])
Z([[7],[3,'subtitle']])
Z([[7],[3,'topLevelDesc']])
Z([[7],[3,'welfareInfo']])
Z([[7],[3,'previousWinningList']])
Z([[7],[3,'lotteryTimeYMD']])
Z([3,'meituan-train-image'])
Z([3,'https://p0.meituan.net/travelcube/50140db1e365497096f45b62d2aaa9e916189.png'])
Z([3,'modal-mask'])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isShowRedEnvelopeModal']]],[[2,'!'],[[7],[3,'isShowAwardModal']]]],[[2,'!'],[[7],[3,'isShowFreeOrderModal']]]])
Z([3,'handleOpenRedEnvelope'])
Z([3,'modal-image'])
Z([3,'https://p0.meituan.net/travelcube/01cb2fbffe0df67e03701d7e81f8b054610935.png'])
Z([3,'modal-content'])
Z([[2,'!'],[[7],[3,'isShowAwardModal']]])
Z(z[28])
Z([[6],[[7],[3,'welfareInfo']],[3,'expireTimeYMD']])
Z(z[36])
Z([[2,'||'],[[2,'!'],[[7],[3,'welfareInfo']]],[[2,'!=='],[[6],[[7],[3,'welfareInfo']],[3,'userAwardTypeCode']],[[6],[[7],[3,'USER_AWARD_TYPE']],[3,'NEW_CUSTOMER']]]])
Z([3,'https://p0.meituan.net/travelcube/63d08a66dd82c14110cbb1f4205b4753683625.png'])
Z(z[36])
Z([[2,'||'],[[2,'!'],[[7],[3,'welfareInfo']]],[[2,'!=='],[[6],[[7],[3,'welfareInfo']],[3,'userAwardTypeCode']],[[6],[[7],[3,'USER_AWARD_TYPE']],[3,'OLD_CUSTOMER']]]])
Z([3,'https://p0.meituan.net/travelcube/1a27131f65f16d206af89171f76ebfc3344031.png'])
Z(z[36])
Z([3,'https://p0.meituan.net/travelcube/bd5051c6f044e0158b3fc074ddfea463698390.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_39=true;
var x=['./train/pages/free-order-sharing/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_39_1()
var oXH=_n('view')
_rz(z,oXH,'class',0,e,s,gg)
var lYH=_mz(z,'ticket-info',['buttonText',1,'freeAmount',1,'hideButton',2,'orderAmountAfterFree',3,'ticketInfo',4],[],e,s,gg)
_(oXH,lYH)
var aZH=_n('view')
_rz(z,aZH,'class',6,e,s,gg)
var t1H=_mz(z,'operation-area',['activityPayed',7,'bind:invitee-award',1,'bind:reload',2,'countdownTime',3,'currentInviteeNum',4,'currentTime',5,'formattedUserList',6,'freeAmount',7,'giveLevelList',8,'initiatorDrawMultiple',9,'initiatorInviteTag',10,'initiatorNextLevel',11,'inviteStatus',12,'inviteUserList',13,'isAbleToShowCountdown',14,'isInvitee',15,'lotteryTime',16,'lotteryType',17,'networkErrorMessage',18,'subtitle',19,'topLevelDesc',20,'welfareInfo',21],[],e,s,gg)
_(aZH,t1H)
var e2H=_mz(z,'winning-list',['list',29,'lotteryTimeYMD',1],[],e,s,gg)
_(aZH,e2H)
var b3H=_n('participation-guide')
_(aZH,b3H)
var o4H=_n('activity-description')
_(aZH,o4H)
_(oXH,aZH)
var x5H=_mz(z,'image',['class',31,'src',1],[],e,s,gg)
_(oXH,x5H)
var o6H=_mz(z,'view',['class',33,'hidden',1],[],e,s,gg)
var f7H=_mz(z,'image',['bind:tap',35,'class',1,'src',2],[],e,s,gg)
_(o6H,f7H)
var c8H=_mz(z,'view',['class',38,'hidden',1],[],e,s,gg)
var h9H=_v()
_(c8H,h9H)
if(_oz(z,40,e,s,gg)){h9H.wxVkey=1
var o0H=_v()
_(h9H,o0H)
if(_oz(z,41,e,s,gg)){o0H.wxVkey=1
}
o0H.wxXCkey=1
}
var cAI=_mz(z,'image',['class',42,'hidden',1,'src',2],[],e,s,gg)
_(c8H,cAI)
var oBI=_mz(z,'image',['class',45,'hidden',1,'src',2],[],e,s,gg)
_(c8H,oBI)
h9H.wxXCkey=1
_(o6H,c8H)
var lCI=_mz(z,'image',['class',48,'src',1],[],e,s,gg)
_(o6H,lCI)
_(oXH,o6H)
_(r,oXH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/free-order-sharing/index.wxml'] = [$gwx97_XC_39, './train/pages/free-order-sharing/index.wxml'];else __wxAppCode__['train/pages/free-order-sharing/index.wxml'] = $gwx97_XC_39( './train/pages/free-order-sharing/index.wxml' );
	;__wxRoute = "train/pages/free-order-sharing/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/free-order-sharing/index.js";define("train/pages/free-order-sharing/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/slicedToArray"),i=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("./api"),o=e(require("../../../npm/date-fns/format/index.js")),s=require("./utils"),d=require("./constant"),u=e(require("./eventTrack")),l=e(require("../../utils/owlPage")),c=e(require("../../common/storage")),v=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),T=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,m=getApp();(0,l.default)(Object.assign({data:{USER_AWARD_TYPE:d.USER_AWARD_TYPE,INVITE_STATUS:d.INVITE_STATUS,ACTIVITY_AWARD_TYPE:d.ACTIVITY_AWARD_TYPE,LOTTERY_TYPE:d.LOTTERY_TYPE,orderId:-1,initiatorUserId:-1,isInvitee:!0,networkErrorMessage:"",orderAmount:0,freeAmount:0,orderAmountAfterFree:0,currentTime:0,lotteryTime:0,lotteryTimeYMD:"",ticketInfo:{fromStationName:"出发地",toStationName:"到达地",trainCode:"车次号",seatTypeName:"坐席"},inviteAvatarUrl:"",inviteNickname:"",currentInviteeNum:1,activityPayed:!1,giveLevelList:[],previousWinningList:[],welfareInfo:null,lotteryType:-1,inviteUserList:[],inviteStatus:-1,isShowRedEnvelopeModal:!1,isShowAwardModal:!1,isShowFreeOrderModal:!1,countdownTime:{hh:"00",mm:"00",ss:"00"},initiatorDrawMultiple:0,initiatorNextLevel:{deltaGiveUserNum:"",levelDesc:""},topLevelDesc:"",isAbleToShowCountdown:!0,subtitle:"",formattedUserList:[],initiatorInviteTag:""},initPageInfo:function(){var e=this;return a(i().mark((function t(){var a,l,T,f,I,h,p,w,g,S,A,E,R,L,N,y,D,M,U,_,b,P,O,x,C,Y,k,V,q,W,F,G,j,X,H,K,z,B,J,Q,Z,$,ee,te,ie,re,ae,ne,oe,se,de,ue,le,ce,ve,Te;return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,m.getAuthInfo();case 2:if(t.t0=t.sent,t.t0){t.next=5;break}t.t0={};case 5:return a=t.t0,l=a.userId,T=void 0===l?0:l,f=a.openId,I=void 0===f?"":f,h=T!==e.data.initiatorUserId,e.setData({isInvitee:h}),p=Date.now(),t.next=15,h?(0,n.getInviteeInfo)({openId:I,inviterUserOrderId:e.data.orderId,inviterUserId:e.data.initiatorUserId,guestUserId:T,currentTimeStamp:p,curAuth:m.md5(p+"freeOrder")}):(0,n.getInitiatorInfo)(e.data.orderId);case 15:w=t.sent,g=w.orderAmount,S=void 0===g?0:g,A=w.freeAmount,E=void 0===A?0:A,R=w.currentTimeStamp,L=void 0===R?Date.now():R,N=w.dailyDrawingTimeStamp,y=void 0===N?0:N,D=w.fromStationName,M=void 0===D?"出发地":D,U=w.toStationName,_=void 0===U?"到达地":U,b=w.trainCode,P=void 0===b?"车次号":b,O=w.seatTypeName,x=void 0===O?"坐席":O,C=w.currentGiveUserNum,Y=void 0===C?0:C,k=w.inviteAvatarUrl,V=void 0===k?"":k,q=w.inviteNickname,W=void 0===q?"":q,F=w.inviteUserList,G=void 0===F?[]:F,j=w.activityPayed,X=void 0!==j&&j,H=w.giveLevelList,K=void 0===H?[]:H,z=w.previousWinningList,B=void 0===z?[]:z,J=w.welfareInfo,Q=void 0===J?null:J,Z=w.lotteryType,$=void 0===Z?-1:Z,ee=w.inviteStatus,te=void 0===ee?-1:ee,G.splice(d.MAX_INVITEE_NUM,1/0),ie=h&&!Q&&te===d.INVITE_STATUS.PROCESSING,re=Math.max(0,S-E),(ae=!h&&$===d.LOTTERY_TYPE.FREE_ORDER)&&((Number(v.getStorageSync(d.STORAGE_FREE_ORDER_ID))||0)===e.data.orderId?ae=!1:c.default.set(d.STORAGE_FREE_ORDER_ID,e.data.orderId)),Q&&Object.assign(Q,(0,s.formatWelfareInfo)(Q)),ne=Date.now(),oe={isInvitee:h,orderAmount:S,freeAmount:E,orderAmountAfterFree:re,currentTime:ne,lotteryTime:ne+y-L,lotteryTimeYMD:(0,o.default)(y,"YYYY年MM月DD日 HH:mm:ss"),ticketInfo:{fromStationName:M,toStationName:_,trainCode:P,seatTypeName:x},currentInviteeNum:Y,inviteAvatarUrl:V,inviteNickname:W,inviteUserList:G,activityPayed:X,giveLevelList:K,previousWinningList:(0,s.formatWinningList)(B),welfareInfo:h||$!==d.LOTTERY_TYPE.FREE_ORDER?Q:null,lotteryType:$,inviteStatus:te,isShowRedEnvelopeModal:ie,isShowFreeOrderModal:ae},se=(0,s.getInitiatorDrawMultiple)(K,Y),de=(0,s.getInitiatorNextLevel)(K,Y),ue=(0,s.getTopLevelDesc)(K),le=(0,s.getIsAbleToShowCountdown)(oe),ce=(0,s.getSubtitle)(oe),ve=(0,s.getFormattedUserList)(oe),Te=(0,s.getInitiatorInviteTag)(oe),e.setData(r(r({},oe),{},{initiatorDrawMultiple:se,initiatorNextLevel:de,topLevelDesc:ue,isAbleToShowCountdown:le,subtitle:ce,formattedUserList:ve,initiatorInviteTag:Te}),(function(){return e.data.isShowRedEnvelopeModal&&u.default.onRedEnvelopeModalShow()}));case 33:case"end":return t.stop()}}),t)})))()},countdownTimer:null,initCountdownTimer:function(e){var i=this;if(this.data.inviteStatus!==d.INVITE_STATUS.MAX_HELP){if((e=e||this.data.lotteryTime||0)<=this.data.currentTime||this.data.inviteStatus===d.INVITE_STATUS.LOCKING)return this.clearTimer(),void this.setData({countdownTime:{hh:"00",mm:"00",ss:"00"}});if(!this.countdownTimer){var a=function(){var e=Date.now(),a=i.data.lotteryTime-e;if(a<=0){i.clearTimer();var n=i.data,o=n.isInvitee,u=n.activityPayed,l=n.currentInviteeNum,c=n.inviteStatus,v=n.welfareInfo,T=null;(u||l>=d.MAX_INVITEE_NUM)&&(T=d.INVITE_STATUS.LOCKING),o&&c===d.INVITE_STATUS.PROCESSING&&!v&&(T=null),T&&i.setData({inviteStatus:T,subtitle:(0,s.getSubtitle)(r(r({},i.data),{},{inviteStatus:T}))}),a=0,i.handlePageReload()}var m=Math.ceil(a/1e3),f=[Math.floor(m/3600),Math.floor((m%=3600)/60),m%60].map((function(e){return"".concat(e<10?"0"+e:e)})),I=t(f,3),h=I[0],p=I[1],w=I[2];i.setData({currentTime:e,countdownTime:{hh:h,mm:p,ss:w}})};a(),this.countdownTimer=setInterval(a,1e3)}}},clearTimer:function(){this.countdownTimer&&clearInterval(this.countdownTimer),this.countdownTimer=null},handlePageReload:function(){var e=this;return a(i().mark((function t(){var r,a,n,o,u;return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,v.showLoading({mask:!0}),e.isLoadingReceiveAward=!1,e.hasEnteredLoginPage&&(e.hasEnteredLoginPage=!1,v.showToast({title:"成功绑定美团账号后可以领取奖励哦",icon:"none"})),v.hideShareMenu(),t.next=7,e.initPageInfo();case 7:e.initCountdownTimer(),r=e.data,a=r.inviteStatus,n=r.lotteryTime,o=r.currentTime,n>o&&a!==d.INVITE_STATUS.EXPIRED&&v.showShareMenu(),v.hideLoading(),t.next=21;break;case 13:t.prev=13,t.t0=t.catch(0),v.hideLoading(),u=t.t0&&t.t0.message||"网络开小差了，请求失败",v.showToast({title:u,icon:"none"}),e.setData({networkErrorMessage:u,formattedUserList:(0,s.getFormattedUserList)({})}),console.log("++++++++++++++ 出现异常了 ++++++++++++++"),console.log(t.t0);case 21:case"end":return t.stop()}}),t,null,[[0,13]])})))()},hasEnteredLoginPage:!1,isLoadingReceiveAward:!1,handleOpenRedEnvelope:function(){u.default.onRedEnvelopeOpen(),this.handleInviteeReceiveAward()},handleInviteeReceiveAward:function(){var e=this;return a(i().mark((function t(){var r,a,o;return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.isLoadingReceiveAward){t.next=2;break}return t.abrupt("return");case 2:return e.isLoadingReceiveAward=!0,t.prev=3,t.next=6,m.getAuthInfo();case 6:if(r=t.sent,r.userId){t.next=16;break}return e.hasEnteredLoginPage=!0,t.next=12,m.accountSDK.login();case 12:if(a=t.sent,a.userId){t.next=16;break}return t.abrupt("return");case 16:return t.next=18,(0,n.receiveAward)();case 18:o=t.sent,e.setData({welfareInfo:(0,s.formatWelfareInfo)(o),isShowRedEnvelopeModal:!1,isShowAwardModal:!0},(function(){return u.default.onWelfareModalShow(o.activityAwardTypeCode===d.ACTIVITY_AWARD_TYPE.COUPON?"代金券":"加速包")})),t.next=25;break;case 22:t.prev=22,t.t0=t.catch(3),v.showToast({title:t.t0.message||"网络请求失败",icon:"none"});case 25:return t.prev=25,e.isLoadingReceiveAward=!1,t.finish(25);case 28:case"end":return t.stop()}}),t,null,[[3,22,25,28]])})))()},handleCloseModal:function(){if(this.data.isShowRedEnvelopeModal&&u.default.onRedEnvelopeModalClose(),this.data.isShowAwardModal){var e="加速包";this.data.welfareInfo&&this.data.welfareInfo.activityAwardTypeCode&&this.data.welfareInfo.activityAwardTypeCode===d.ACTIVITY_AWARD_TYPE.COUPON&&(e="代金券"),u.default.onWelfareModalClose(e)}this.setData({isShowAwardModal:!1,isShowRedEnvelopeModal:!1,isShowFreeOrderModal:!1})},onLoad:function(e){var t=e.orderId,i=void 0===t?-1:t,r=e.userId,a=void 0===r?-1:r;this.setData({orderId:Number(i)||-1,initiatorUserId:Number(a)||-1})},onShow:function(){var e=this;return a(i().mark((function t(){var r,a,n,o,d;return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.handlePageReload();case 2:r=e.data,a=r.lotteryType,n=r.activityPayed,o=r.isInvitee,u.default.onPageView({status:{1:"中代金券",2:"中加速包",5:"中免单"}[a]||"",type:o?void 0:n?"1元参与":"0元参与"}),d=(0,s.getTitle)(e.data),u.default.onOperationAreaView(d,o);case 6:case"end":return t.stop()}}),t)})))()},onUnload:function(){this.clearTimer()},onShareAppMessage:function(){return{title:"美团火车票 1亿人出行的选择",path:"/train/pages/free-order-sharing/index?orderId=".concat(this.data.orderId,"&userId=").concat(this.data.initiatorUserId),imageUrl:"https://p0.meituan.net/travelcube/232aee5b0900205717019bf8b9dc4420432044.png"}}},{}),T);
},{isPage:true,isComponent:true,currentFile:'train/pages/free-order-sharing/index.js'});require("train/pages/free-order-sharing/index.js");$gwx97_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_40 || [];
function gz$gwx97_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_40=true;
var x=['./train/pages/grab-index/components/item-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_40_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-index/components/item-card/index.wxml'] = [$gwx97_XC_40, './train/pages/grab-index/components/item-card/index.wxml'];else __wxAppCode__['train/pages/grab-index/components/item-card/index.wxml'] = $gwx97_XC_40( './train/pages/grab-index/components/item-card/index.wxml' );
	;__wxRoute = "train/pages/grab-index/components/item-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/grab-index/components/item-card/index.js";define("train/pages/grab-index/components/item-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{label:{type:String,value:""},list:{type:Array,value:[]},studentList:{type:Array,value:[]}},data:{},methods:{clickItem:function(){this.triggerEvent("selectItemHandler")}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/grab-index/components/item-card/index.js'});require("train/pages/grab-index/components/item-card/index.js");$gwx97_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_41 || [];
function gz$gwx97_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_41=true;
var x=['./train/pages/grab-index/components/select-station/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_41_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-index/components/select-station/index.wxml'] = [$gwx97_XC_41, './train/pages/grab-index/components/select-station/index.wxml'];else __wxAppCode__['train/pages/grab-index/components/select-station/index.wxml'] = $gwx97_XC_41( './train/pages/grab-index/components/select-station/index.wxml' );
	;__wxRoute = "train/pages/grab-index/components/select-station/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/grab-index/components/select-station/index.js";define("train/pages/grab-index/components/select-station/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{stations:{type:Object,value:{}}},data:{isSwaping:!1},methods:{selectFromStation:function(){this.triggerEvent("selectStationHandler",{type:"from"})},exchangeStation:function(){var t=this;this.setData({isSwaping:!0}),setTimeout((function(){t.triggerEvent("exchangeStationHandler"),t.setData({isSwaping:!1})}),200)},selectToStation:function(){this.triggerEvent("selectStationHandler",{type:"to"})}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/grab-index/components/select-station/index.js'});require("train/pages/grab-index/components/select-station/index.js");$gwx97_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_42 || [];
function gz$gwx97_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([3,'banner'])
Z([3,'https://p0.meituan.net/travelcube/8df419cfa3dea37cfe1874552226383a48748.png'])
Z([3,'info-card'])
Z([3,'exchangeStationHandler'])
Z([3,'selectStationHandler'])
Z([[7],[3,'stations']])
Z([3,'selectDateHandler'])
Z([3,'出发日期'])
Z([[6],[[7],[3,'setOutDate']],[3,'day']])
Z([3,'selectTrainHandler'])
Z([3,'抢票车次'])
Z([[7],[3,'selectedTrainCodes']])
Z([3,'selectSeatHandler'])
Z([3,'抢票坐席'])
Z([[7],[3,'adultSeatsSelected']])
Z([[7],[3,'studentSeatsSelected']])
Z([[2,'||'],[[7],[3,'grabTicketSuccessRate']],[[7],[3,'endTime']]])
Z([3,'grabticket-info'])
Z([[2,'&&'],[[7],[3,'grabTicketSuccessRate']],[[2,'>'],[[6],[[7],[3,'seatsSelected']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[7],[3,'endTime']],[[2,'>'],[[6],[[7],[3,'selectedTrainCodes']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_42=true;
var x=['./train/pages/grab-index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_42_1()
var bGI=_n('view')
_rz(z,bGI,'class',0,e,s,gg)
var oHI=_mz(z,'image',['class',1,'src',1],[],e,s,gg)
_(bGI,oHI)
var xII=_n('view')
_rz(z,xII,'class',3,e,s,gg)
var fKI=_mz(z,'select-station',['bind:exchangeStationHandler',4,'bind:selectStationHandler',1,'stations',2],[],e,s,gg)
_(xII,fKI)
var cLI=_mz(z,'item-card',['bind:selectItemHandler',7,'label',1,'list',2],[],e,s,gg)
_(xII,cLI)
var hMI=_mz(z,'item-card',['bind:selectItemHandler',10,'label',1,'list',2],[],e,s,gg)
_(xII,hMI)
var oNI=_mz(z,'item-card',['bind:selectItemHandler',13,'label',1,'list',2,'studentList',3],[],e,s,gg)
_(xII,oNI)
var oJI=_v()
_(xII,oJI)
if(_oz(z,17,e,s,gg)){oJI.wxVkey=1
var cOI=_n('view')
_rz(z,cOI,'class',18,e,s,gg)
var oPI=_v()
_(cOI,oPI)
if(_oz(z,19,e,s,gg)){oPI.wxVkey=1
}
var lQI=_v()
_(cOI,lQI)
if(_oz(z,20,e,s,gg)){lQI.wxVkey=1
}
oPI.wxXCkey=1
lQI.wxXCkey=1
_(oJI,cOI)
}
oJI.wxXCkey=1
_(bGI,xII)
_(r,bGI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-index/index.wxml'] = [$gwx97_XC_42, './train/pages/grab-index/index.wxml'];else __wxAppCode__['train/pages/grab-index/index.wxml'] = $gwx97_XC_42( './train/pages/grab-index/index.wxml' );
	;__wxRoute = "train/pages/grab-index/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/grab-index/index.js";define("train/pages/grab-index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../common/request"),a=t(require("../../common/storage")),n=t(require("../../common/switches")),s=(require("../../config/ads"),require("./ad"),t(require("../../common/lx"))),i=t(require("../../../npm/date-fns/format/index.js")),o=require("../../common/types"),r=t(require("../../../npm/date-fns/difference_in_calendar_days/index.js")),d=require("../../common/navigate"),S=t(require("../../utils/owlPage")),E=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),c=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,u=getApp();(0,S.default)({data:{stations:{from:{},to:{}},setOutDate:{day:[],selectDates:[]},selectedTrains:[],selectedTrainCodes:[],seatsSelected:[],studentSeatsSelected:[],adultSeatsSelected:[],grabTicketSuccessRate:0,endTime:"",calendar:{},traceId:"",tracePopData:{},studentSeat:[],isStudent:!1},onLoad:function(t){var s=this,i=t.fromName,r=t.fromStationTelecode,d=t.toName,S=t.toStationTelecode,E=t.trainCode,c=void 0===E?"":E,u=t.seatType,l=void 0===u?"":u,T=t.startDates,f=void 0===T?"":T,D=t.traceId,_=void 0===D?"":D,g=t.isStudent,h=void 0===g?"":g,m=void 0;if(i&&d){var I=f?f.split(","):[],N={from:{name:i,code:r},to:{name:d,code:S}};m=N,a.default.set(o.INDEX_STORE.CITY_TRAIN,N),a.default.set(o.INDEX_STORE.OLD_CITY,N),a.default.set(o.INDEX_STORE.SELECTED_DATES,I),a.default.set(o.INDEX_STORE.OLD_SELECTED_DATES,I),a.default.remove(o.INDEX_STORE.ALL_SELECT_TYPES),a.default.remove(o.INDEX_STORE.SELECTED_TRAIN_LIST)}else if(a.default.get(o.INDEX_STORE.HOME_CITY_TRAIN)){var p=a.default.get(o.INDEX_STORE.HOME_CITY_TRAIN),R={name:p.fromCity&&p.fromCity.cityName,code:p.fromCity&&p.fromCity.cityCode},C={name:p.toCity&&p.toCity.cityName,code:p.toCity&&p.toCity.cityCode};m={from:R,to:C},a.default.set(o.INDEX_STORE.CITY_TRAIN,{from:R,to:C})}this.setData(Object.assign({traceId:_,isStudent:"true"===h},m?{stations:m}:{}));var O=f&&f.replace(/-/g,"")||"";e.trainNetWork.post("/qiangpiao/trainMessageV2",{start_dates:O,from_station_telecode:r||"",to_station_telecode:S||""}).then((function(t){t.tracePopData&&s.setData({tracePopData:t.tracePopData})})).catch((function(){})),a.default.set(o.INDEX_STORE.SELECTED_TRAIN_LIST,""),a.default.set(o.INDEX_STORE.SELECTED_SEATS,""),this.clearTrainSelected(),n.default.get().then((function(t){var e=t.calendar,n=s.getDate(e),i=t.studentSeat||[];console.log("switches-studentSeat",i,t),s.setData({studentSeat:i}),c&&s.getTrain(n).then((function(t){if(t){var n=t.trainList.find((function(t){return t.fromStationTelecode===r&&t.trainCode===c&&t.toStationTelecode===S}));if(n){var d=[n],E=l.split(",")||[],u=n.seats.filter((function(t){return E.find((function(e){return e===t.seatTypeName}))})).map((function(t){return-1!==i.indexOf(t.seatTypeName)?t.supportStudent=!0:t.supportStudent=!1,t}));a.default.set(o.INDEX_STORE.SELECTED_TRAIN_LIST,d),a.default.set(o.INDEX_STORE.OLD_SELECTED_TRAIN_LIST,d),a.default.set(o.INDEX_STORE.SELECTED_SEATS,u),a.default.set(o.INDEX_STORE.OLD_SELECTED_SEATS,u),s.setData({selectedTrains:d,selectedTrainCodes:Array.from(new Set(d.map((function(t){return t.trainCode}))).values()),seatsSelected:s.getSeatsString(u),studentSeatsSelected:s.getStudentSeatsString(u),adultSeatsSelected:s.getAdultSeatsString(u),endTime:s.updateTerminationTime(d)}),s.getSuccessRate(d,u,e)}}}))}))},onShow:function(){var t=this;s.default.pageView("c_s4vy98ar",{},{category:"traffic"});var e=a.default.get(o.INDEX_STORE.CITY_TRAIN);e&&this.setData({stations:Object.assign(this.data.stations,e.from&&e.from.name?{from:e.from}:{},e.to&&e.to.name?{to:e.to}:{})}),n.default.get().then((function(e){var n=e.studentSeat||[],s=a.default.get(o.INDEX_STORE.SELECTED_TRAIN_LIST)||[];t.getDate(e.calendar),t.setData({calendar:e.calendar,selectedTrains:s,selectedTrainCodes:Array.from(new Set(s.map((function(t){return t.trainCode}))).values()),seatsSelected:t.getSeatsString(a.default.get(o.INDEX_STORE.SELECTED_SEATS)),studentSeatsSelected:t.getStudentSeatsString(a.default.get(o.INDEX_STORE.SELECTED_SEATS)),adultSeatsSelected:t.getAdultSeatsString(a.default.get(o.INDEX_STORE.SELECTED_SEATS)),studentSeat:n}),t.diffData(o.INDEX_STORE.OLD_CITY,o.INDEX_STORE.CITY_TRAIN),t.diffData(o.INDEX_STORE.OLD_SELECTED_DATES,o.INDEX_STORE.SELECTED_DATES),t.diffData(o.INDEX_STORE.OLD_SELECTED_TRAIN_LIST,o.INDEX_STORE.SELECTED_TRAIN_LIST),t.diffData(o.INDEX_STORE.OLD_SELECTED_SEATS,o.INDEX_STORE.SELECTED_SEATS)}))},diffData:function(t,e){var n=a.default.get(t),s=a.default.get(e);if(!n||JSON.stringify(n)!==JSON.stringify(s))if(a.default.set(t,s),e===o.INDEX_STORE.SELECTED_SEATS){var i=a.default.get(o.INDEX_STORE.SELECTED_TRAIN_LIST)||[],r=a.default.get(o.INDEX_STORE.SELECTED_SEATS);this.getSuccessRate(i,r,this.data.calendar)}else e===o.INDEX_STORE.SELECTED_TRAIN_LIST?(this.clearSeatsSelected(),this.setData({endTime:this.updateTerminationTime(a.default.get(o.INDEX_STORE.SELECTED_TRAIN_LIST)||[])})):e!==o.INDEX_STORE.CITY_TRAIN&&e!==o.INDEX_STORE.SELECTED_DATES||this.clearTrainSelected()},clearTrainSelected:function(){this.setData({selectedTrains:[],selectedTrainCodes:[],endTime:""}),a.default.set(o.INDEX_STORE.SELECTED_TRAIN_LIST,""),this.clearSeatsSelected()},clearSeatsSelected:function(){this.setData({seatsSelected:[],studentSeatsSelected:[],adultSeatsSelected:[]}),a.default.set(o.INDEX_STORE.SELECTED_SEATS,"")},getDate:function(t){var e=this.getSelectDates(t);return this.setData({calendar:t,setOutDate:{day:this.getDateString(e),selectDates:e}}),e},getSelectDates:function(t){var e=a.default.get(o.INDEX_STORE.SELECTED_DATES),n=t.calendarDay,s=t.yuShouDay,d=void 0===s?0:s;if(e){var S=(0,i.default)(new Date,"YYYY-MM-DD"),E=[];e.forEach((function(t){var e=(0,r.default)(t,S);e>=0&&e<=n+d&&E.push(t)})),e=E}return e&&0!==e.length||(e=[(0,i.default)(new Date,"YYYY-MM-DD")]),a.default.set(o.INDEX_STORE.SELECTED_DATES,e),e},getDateString:function(t){return t&&t.length>0?t.map((function(t){var e=t.split("-");return e[1]+"月"+e[2]+"日"})):[]},getTrain:function(t){var a=[];return(t&&t.length?t:[(0,i.default)(new Date,"YYYY-MM-DD")]).forEach((function(t){a.push(t.replace(/-/g,""))})),e.trainNetWork.post("/qiangpiao/show/trainMsg",{from_station_telecode:this.data.stations.from.code,to_station_telecode:this.data.stations.to.code,start_dates:JSON.stringify(a.splice(a.length-1,1)),optionalDates:JSON.stringify(a),isStudent:this.data.isStudent},{showBusinessError:!1}).catch((function(){}))},getSeatsString:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];return t&&t.length>0?t.map((function(t){return t.seatTypeName})):[]},getStudentSeatsString:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],e=[];return this.data.isStudent&&t&&t.length>0&&t.forEach((function(t){t.supportStudent&&e.push(t.seatTypeName)})),e},getAdultSeatsString:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],a=[];return e&&e.length>0&&e.forEach((function(e){t.data.isStudent&&e.supportStudent||a.push(e.seatTypeName)})),a},getSuccessRate:function(t,a,n){var s=this,i=[],o=[],r=[];a&&t&&a.length>0&&t.length>0&&(this.getSelectDates(n).forEach((function(t){i.push(t.replace(/-/g,""))})),r=t.map((function(t){return t.trainCode})),o=a.map((function(t){return t.seatTypeName})),e.trainNetWork.post("/qiangpiao/getSuccessRate",{start_dates:i,seatTypes:o,optionalDates:[],from_station_telecode:this.data.stations.from.code,to_station_telecode:this.data.stations.to.code,trainCodes:r}).then((function(t){return s.setData({grabTicketSuccessRate:t.successRate||0})})).catch((function(){})))},updateTerminationTime:function(t){var e=a.default.get(o.INDEX_STORE.SELECTED_DATES);if(t&&t.length>0){var n=t[t.length-1].startTime,s=e[e.length-1].split("-"),i=Number(n.split(":")[0]),r=Number(n.split(":")[1]),d=new Date(s[0],s[1]-1,s[2],i,r-25);return this.toDouble(d.getMonth()+1)+"月"+this.toDouble(d.getDate())+"日 "+this.toDouble(d.getHours())+":"+this.toDouble(d.getMinutes())}return""},toDouble:function(t){return t<10?"0"+t:t},stationsValidate:function(t){var e=!1,a=t.from,n=t.to;return a.code?n.code?"三亚"!==a.name&&"海口东"!==a.name&&a.code===n.code?E.showToast({title:"出发和到达城市不能相同",icon:"none"}):this.data.setOutDate.selectDates&&0!==this.data.setOutDate.selectDates.length?e=!0:E.showToast({title:"请选择出发日期",icon:"none"}):E.showToast({title:"请选择到达城市",icon:"none"}):E.showToast({title:"请选择出发城市",icon:"none"}),e},trainCodeValidate:function(){var t=!1;return this.data.selectedTrainCodes.length?t=!0:E.showToast({title:"请选择车次",icon:"none"}),t},selectStationHandler:function(t){a.default.set(o.INDEX_STORE.CITY_TRAIN,this.data.stations||{from:{},to:{}});var e=t.detail.type;(0,d.goToPageTrafficCity)({channel:"train",type:e})},exchangeStationHandler:function(){var t={from:this.data.stations.to,to:this.data.stations.from};this.setData({stations:t}),a.default.set(o.INDEX_STORE.CITY_TRAIN,t),this.clearTrainSelected(),this.diffData(o.INDEX_STORE.OLD_CITY,o.INDEX_STORE.CITY_TRAIN)},selectDateHandler:function(){var t=this.data.calendar.calendarDay||60;(0,d.goToPageCalendar)({channel:"train-grabticket",range:t+1,grabDates:(this.data.setOutDate.selectDates||[]).join(",")})},onShareAppMessage:function(){return{title:"美团抢票",path:"/train/pages/grab-index/index?pagesource=sharePageIndex",imageUrl:"https://img.meituan.net/codeman/19665fcea340096c286f769f50aa566252810.png"}},selectTrainHandler:function(){if(this.stationsValidate(this.data.stations)){s.default.moduleClick("b_rwvn1r3z");var t=a.default.get(o.INDEX_STORE.CITY_TRAIN),e=t&&t.from||"",n=t&&t.to||"",r=[],S=a.default.get(o.INDEX_STORE.SELECTED_DATES);S&&Array.isArray(S)&&(S||[]).forEach((function(t){r.push(t.replace(/-/g,""))}));var E=r.splice(r.length-1,1),c=E&&E.length?JSON.stringify(E):JSON.stringify([(0,i.default)(new Date,"YYYY-MM-DD")]);(0,d.goToPageGrabSelectTrain)({fromStationTelecode:e?e.code:"",toStationTelecode:n?n.code:"",startDates:c,optionalDates:JSON.stringify(r),selectedTrains:JSON.stringify(this.data.selectedTrains),isStudent:this.data.isStudent})}},selectSeatHandler:function(){var t=this;if(this.trainCodeValidate()){s.default.moduleClick("b_ko9cxt4e");var e=a.default.get(o.INDEX_STORE.SELECTED_TRAIN_LIST)||[],n={};e.forEach((function(t){t.seats.forEach((function(t){var e=t.seatPrice,a=t.seatTypeName;e&&a&&((!n[a]||e>n[a].seatPrice)&&(n[a]=t),t.isChecked=!1)}))}));var i=Object.keys(n).map((function(t){return n[t]})).sort((function(t,e){return t.seatPrice-e.seatPrice}));i.map((function(e){return-1!==t.data.studentSeat.indexOf(e.seatTypeName)?e.supportStudent=!0:e.supportStudent=!1,e})),a.default.set(o.INDEX_STORE.ALL_SELECT_TYPES,i),(0,d.goToPageGrabSelectSeat)({seats:this.data.seatsSelected,isStudent:this.data.isStudent})}},seatsValidate:function(){var t=!1;return this.data.seatsSelected.length?t=!0:E.showToast({title:"请选择坐席",icon:"none"}),t},next:function(){var t=this;if(this.stationsValidate(this.data.stations)&&this.trainCodeValidate()&&this.seatsValidate()){var e=a.default.get(o.INDEX_STORE.SELECTED_DATES);u.accountSDK.silentLogin().then((function(n){var i={fromStationName:t.data.stations.from.name,fromStationTelecode:t.data.stations.from.code,toStationName:t.data.stations.to.name,toStationTelecode:t.data.stations.to.code,startDates:e.splice(e.length-1,1),optionalDates:e,seatType:a.default.get(o.INDEX_STORE.SELECTED_SEATS),trainCodes:a.default.get(o.INDEX_STORE.SELECTED_TRAIN_LIST)||[],traceId:t.data.traceId||"",isStudent:t.data.isStudent};n&&(s.default.moduleClick("b_n1xb8rkq"),(0,d.goToPageGrabSubmit)({q:JSON.stringify(i)}))}))}}},c);
},{isPage:true,isComponent:true,currentFile:'train/pages/grab-index/index.js'});require("train/pages/grab-index/index.js");$gwx97_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_43 || [];
function gz$gwx97_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bottom-warper'])
Z([[2,'!'],[[7],[3,'toPayText']]])
Z([[2,'!'],[[2,'!'],[[7],[3,'toPayText']]]])
Z([3,'pay'])
Z([[7],[3,'show']])
Z([3,'index'])
Z([3,'item'])
Z([[2,'||'],[[7],[3,'list']],[[4],[[5]]]])
Z(z[5])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'label']],[[6],[[7],[3,'item']],[3,'text']]])
Z([3,'handleShowOrderDetail'])
Z([3,'t-l_auto t-l-h_lr t-l-v_c pay-left'])
Z([[7],[3,'label']])
Z([[7],[3,'hasDetail']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_43=true;
var x=['./train/pages/grab-order-status/components/bottom-warper/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_43_1()
var tSI=_n('view')
_rz(z,tSI,'class',0,e,s,gg)
var eTI=_v()
_(tSI,eTI)
if(_oz(z,1,e,s,gg)){eTI.wxVkey=1
}
var bUI=_v()
_(tSI,bUI)
if(_oz(z,2,e,s,gg)){bUI.wxVkey=1
var oVI=_n('view')
_rz(z,oVI,'class',3,e,s,gg)
var xWI=_v()
_(oVI,xWI)
if(_oz(z,4,e,s,gg)){xWI.wxVkey=1
var oXI=_v()
_(xWI,oXI)
var fYI=function(h1I,cZI,o2I,gg){
var o4I=_v()
_(o2I,o4I)
if(_oz(z,9,h1I,cZI,gg)){o4I.wxVkey=1
}
o4I.wxXCkey=1
return o2I
}
oXI.wxXCkey=2
_2z(z,7,fYI,e,s,gg,oXI,'item','index','index')
}
var l5I=_mz(z,'view',['bindtap',10,'class',1],[],e,s,gg)
var a6I=_v()
_(l5I,a6I)
if(_oz(z,12,e,s,gg)){a6I.wxVkey=1
}
var t7I=_v()
_(l5I,t7I)
if(_oz(z,13,e,s,gg)){t7I.wxVkey=1
}
a6I.wxXCkey=1
t7I.wxXCkey=1
_(oVI,l5I)
xWI.wxXCkey=1
_(bUI,oVI)
}
eTI.wxXCkey=1
bUI.wxXCkey=1
_(r,tSI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-order-status/components/bottom-warper/index.wxml'] = [$gwx97_XC_43, './train/pages/grab-order-status/components/bottom-warper/index.wxml'];else __wxAppCode__['train/pages/grab-order-status/components/bottom-warper/index.wxml'] = $gwx97_XC_43( './train/pages/grab-order-status/components/bottom-warper/index.wxml' );
	;__wxRoute = "train/pages/grab-order-status/components/bottom-warper/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/grab-order-status/components/bottom-warper/index.js";define("train/pages/grab-order-status/components/bottom-warper/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../../common/pay")),t=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0});Component({properties:{speedUpData:{type:Object,default:{}},isShowSnappingupPackage:{type:Boolean,default:!1},activebarRate:{type:Number,default:0},continueText:{type:Boolean,default:!1},snapOrWait:{type:Boolean,default:!1},orderId:{type:String,default:""},changeId:{type:String,default:""},changeType:{type:Number,default:0},payPrice:{type:Number,default:0},list:{type:Array,default:[]},hasDetail:{type:Boolean,default:!1},toPayText:{type:Boolean,default:!1},data:{type:Object,default:{}},label:{type:String,default:""},safeAreaHeight:{type:Number,default:20},btnText:{type:String,default:"去支付"},fun:{type:Function},canFriendSpeedUp:{type:Boolean,default:!1}},data:{show:!1,buttonDisabled:!1},methods:{goToInvite:function(){this.triggerEvent("goToInvite","b_s9degm42")},addTrain:function(){t.showModal({title:"温馨提示",content:"添加备选车次功能还在升级中，你可取消订单重新提交，添加更多车次、座席，或尝试联系美团客服协助。",showCancel:!1,confirmText:"知道了",confirmColor:"#FF8D3C"})},handleShowOrderDetail:function(){this.data.hasDetail&&this.setData({show:!this.data.show})},formSubmit:function(){var e={};this.data.buttonDisabled||this.data.orderId&&(e.orderId=this.data.orderId,this.payment(e))},payment:function(t){var a=this;(t.orderId||t.changeId)&&(0,e.default)(t.orderId).then((function(e){"requestPayment:ok"==e.errMsg&&a.triggerEvent("paySuccess")})).catch((function(e){console.error(e)}))}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/grab-order-status/components/bottom-warper/index.js'});require("train/pages/grab-order-status/components/bottom-warper/index.js");$gwx97_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_44 || [];
function gz$gwx97_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'btn-container'])
Z([[7],[3,'continueText']])
Z([[7],[3,'snapOrWait']])
Z([[7],[3,'cancelText']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_44=true;
var x=['./train/pages/grab-order-status/components/button-warper/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_44_1()
var b9I=_n('view')
_rz(z,b9I,'class',0,e,s,gg)
var o0I=_v()
_(b9I,o0I)
if(_oz(z,1,e,s,gg)){o0I.wxVkey=1
}
var xAJ=_v()
_(b9I,xAJ)
if(_oz(z,2,e,s,gg)){xAJ.wxVkey=1
}
var oBJ=_v()
_(b9I,oBJ)
if(_oz(z,3,e,s,gg)){oBJ.wxVkey=1
}
o0I.wxXCkey=1
xAJ.wxXCkey=1
oBJ.wxXCkey=1
_(r,b9I)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-order-status/components/button-warper/index.wxml'] = [$gwx97_XC_44, './train/pages/grab-order-status/components/button-warper/index.wxml'];else __wxAppCode__['train/pages/grab-order-status/components/button-warper/index.wxml'] = $gwx97_XC_44( './train/pages/grab-order-status/components/button-warper/index.wxml' );
	;__wxRoute = "train/pages/grab-order-status/components/button-warper/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/grab-order-status/components/button-warper/index.js";define("train/pages/grab-order-status/components/button-warper/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{speedUpData:{type:Object,default:{}},isShowSnappingupPackage:{type:Boolean,default:!1},activebarRate:{type:Number,default:0},continueText:{type:Boolean,default:!1},snapOrWait:{type:Boolean,default:!1},cancelText:{type:String,default:""}},data:{},methods:{buyBack:function(){this.triggerEvent("buyBack")},cancelOrder:function(){this.triggerEvent("cancelOrder")},continueOrder:function(){this.triggerEvent("continueOrder")}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/grab-order-status/components/button-warper/index.js'});require("train/pages/grab-order-status/components/button-warper/index.js");$gwx97_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_45 || [];
function gz$gwx97_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'openOrderStatus']])
Z([3,'candidate-container'])
Z([[2,'!'],[[7],[3,'candidateInfo']]])
Z([[7],[3,'candidateInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_45=true;
var x=['./train/pages/grab-order-status/components/candidate-warper/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_45_1()
var cDJ=_v()
_(r,cDJ)
if(_oz(z,0,e,s,gg)){cDJ.wxVkey=1
var hEJ=_n('view')
_rz(z,hEJ,'class',1,e,s,gg)
var oFJ=_v()
_(hEJ,oFJ)
if(_oz(z,2,e,s,gg)){oFJ.wxVkey=1
}
var cGJ=_v()
_(hEJ,cGJ)
if(_oz(z,3,e,s,gg)){cGJ.wxVkey=1
}
oFJ.wxXCkey=1
cGJ.wxXCkey=1
_(cDJ,hEJ)
}
cDJ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-order-status/components/candidate-warper/index.wxml'] = [$gwx97_XC_45, './train/pages/grab-order-status/components/candidate-warper/index.wxml'];else __wxAppCode__['train/pages/grab-order-status/components/candidate-warper/index.wxml'] = $gwx97_XC_45( './train/pages/grab-order-status/components/candidate-warper/index.wxml' );
	;__wxRoute = "train/pages/grab-order-status/components/candidate-warper/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/grab-order-status/components/candidate-warper/index.js";define("train/pages/grab-order-status/components/candidate-warper/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0});Component({properties:{openOrderStatus:{type:Boolean,default:!1},candidateInfo:{type:Boolean,default:!1}},data:{},methods:{handleClick:function(){e.showModal({title:"温馨提示",content:"铁道部规定开启候补需实名核验，美团小程序暂不支持实名核验无法支持候补，请尝试联系美团客服协助。",showCancel:!1,confirmText:"知道了",confirmColor:"#FF8D3C"})}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/grab-order-status/components/candidate-warper/index.js'});require("train/pages/grab-order-status/components/candidate-warper/index.js");$gwx97_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_46 || [];
function gz$gwx97_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onShowModal'])
Z([3,'订单明细'])
Z([3,'scroll-box order-details'])
Z([[7],[3,'orderId']])
Z([[7],[3,'content']])
Z([1,false])
Z([[7],[3,'qorderId']])
Z([[7],[3,'qcontent']])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_46=true;
var x=['./train/pages/grab-order-status/components/detail-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_46_1()
var lIJ=_mz(z,'preview-modal',['bind:onShowModal',0,'title',1],[],e,s,gg)
var aJJ=_n('view')
_rz(z,aJJ,'class',2,e,s,gg)
var tKJ=_v()
_(aJJ,tKJ)
if(_oz(z,3,e,s,gg)){tKJ.wxVkey=1
var bMJ=_mz(z,'table-card',['content',4,'withSeparator',1],[],e,s,gg)
_(tKJ,bMJ)
}
var eLJ=_v()
_(aJJ,eLJ)
if(_oz(z,6,e,s,gg)){eLJ.wxVkey=1
var oNJ=_mz(z,'table-card',['content',7,'withSeparator',1],[],e,s,gg)
_(eLJ,oNJ)
}
tKJ.wxXCkey=1
tKJ.wxXCkey=3
eLJ.wxXCkey=1
eLJ.wxXCkey=3
_(lIJ,aJJ)
_(r,lIJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-order-status/components/detail-modal/index.wxml'] = [$gwx97_XC_46, './train/pages/grab-order-status/components/detail-modal/index.wxml'];else __wxAppCode__['train/pages/grab-order-status/components/detail-modal/index.wxml'] = $gwx97_XC_46( './train/pages/grab-order-status/components/detail-modal/index.wxml' );
	;__wxRoute = "train/pages/grab-order-status/components/detail-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/grab-order-status/components/detail-modal/index.js";define("train/pages/grab-order-status/components/detail-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{orderId:{type:String,default:""},qorderId:{type:String,default:""},content:{type:Object,default:{}},qcontent:{type:Object,default:{}}},data:{},methods:{onShowModal:function(){this.triggerEvent("onShowDetail")}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/grab-order-status/components/detail-modal/index.js'});require("train/pages/grab-order-status/components/detail-modal/index.js");$gwx97_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_47 || [];
function gz$gwx97_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'selectInfo']],[3,'refundTotalMoney']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_47=true;
var x=['./train/pages/grab-order-status/components/order-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_47_1()
var oPJ=_v()
_(r,oPJ)
if(_oz(z,0,e,s,gg)){oPJ.wxVkey=1
}
oPJ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-order-status/components/order-info/index.wxml'] = [$gwx97_XC_47, './train/pages/grab-order-status/components/order-info/index.wxml'];else __wxAppCode__['train/pages/grab-order-status/components/order-info/index.wxml'] = $gwx97_XC_47( './train/pages/grab-order-status/components/order-info/index.wxml' );
	;__wxRoute = "train/pages/grab-order-status/components/order-info/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/grab-order-status/components/order-info/index.js";define("train/pages/grab-order-status/components/order-info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../common/navigate");Component({properties:{selectInfo:{type:Object,default:{}},isShowSnappingupPackage:{type:Boolean,default:!1}},data:{},methods:{handleClick:function(){(0,e.goToPageRefund)({order_id:this.data.selectInfo.orderId})}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/grab-order-status/components/order-info/index.js'});require("train/pages/grab-order-status/components/order-info/index.js");$gwx97_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_48 || [];
function gz$gwx97_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'preview-container'])
Z([[7],[3,'title']])
Z([3,'onShowModal'])
Z([3,'order-detail-close'])
Z([3,'https://p0.meituan.net/travelcube/aa75ebb48c34e33f94a3e006a892b815507.png@46w_46h_80q'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_48=true;
var x=['./train/pages/grab-order-status/components/preview-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_48_1()
var cRJ=_n('view')
_rz(z,cRJ,'class',0,e,s,gg)
var hSJ=_v()
_(cRJ,hSJ)
if(_oz(z,1,e,s,gg)){hSJ.wxVkey=1
}
var oTJ=_n('slot')
_(cRJ,oTJ)
var cUJ=_mz(z,'image',['bindtap',2,'class',1,'src',2],[],e,s,gg)
_(cRJ,cUJ)
hSJ.wxXCkey=1
_(r,cRJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-order-status/components/preview-modal/index.wxml'] = [$gwx97_XC_48, './train/pages/grab-order-status/components/preview-modal/index.wxml'];else __wxAppCode__['train/pages/grab-order-status/components/preview-modal/index.wxml'] = $gwx97_XC_48( './train/pages/grab-order-status/components/preview-modal/index.wxml' );
	;__wxRoute = "train/pages/grab-order-status/components/preview-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/grab-order-status/components/preview-modal/index.js";define("train/pages/grab-order-status/components/preview-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{title:{type:String,default:""}},data:{},methods:{onShowModal:function(){this.triggerEvent("onShowModal")}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/grab-order-status/components/preview-modal/index.js'});require("train/pages/grab-order-status/components/preview-modal/index.js");$gwx97_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_49 || [];
function gz$gwx97_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShowSnappingupPackage']])
Z([[2,'>'],[[7],[3,'activebarRate']],[1,8]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_49=true;
var x=['./train/pages/grab-order-status/components/speed-warper/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_49_1()
var lWJ=_v()
_(r,lWJ)
if(_oz(z,0,e,s,gg)){lWJ.wxVkey=1
var aXJ=_v()
_(lWJ,aXJ)
if(_oz(z,1,e,s,gg)){aXJ.wxVkey=1
}
aXJ.wxXCkey=1
}
lWJ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-order-status/components/speed-warper/index.wxml'] = [$gwx97_XC_49, './train/pages/grab-order-status/components/speed-warper/index.wxml'];else __wxAppCode__['train/pages/grab-order-status/components/speed-warper/index.wxml'] = $gwx97_XC_49( './train/pages/grab-order-status/components/speed-warper/index.wxml' );
	;__wxRoute = "train/pages/grab-order-status/components/speed-warper/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/grab-order-status/components/speed-warper/index.js";define("train/pages/grab-order-status/components/speed-warper/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{speedUpData:{type:Object,default:{}},isShowSnappingupPackage:{type:Boolean,default:!1},activebarRate:{type:Number,default:0},nextLevel:{type:Object,default:{}},canFriendSpeedUp:{type:Boolean,default:!1}},data:{},methods:{goToInvite:function(){this.triggerEvent("goToInvite","b_0zco6110")}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/grab-order-status/components/speed-warper/index.js'});require("train/pages/grab-order-status/components/speed-warper/index.js");$gwx97_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_50 || [];
function gz$gwx97_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'detail-header'])
Z([[2,'==='],[[7],[3,'type']],[1,1]])
Z([[7],[3,'isFromOrder']])
Z([[2,'==='],[[7],[3,'type']],[1,2]])
Z([[6],[[7],[3,'lastTime']],[3,'s']])
Z([[2,'==='],[[7],[3,'codeType']],[1,'topay']])
Z([[7],[3,'lastPayLimitTime']])
Z([[2,'==='],[[7],[3,'codeType']],[1,'outDate']])
Z([[2,'==='],[[7],[3,'qorderStatusCode']],[1,50]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_50=true;
var x=['./train/pages/grab-order-status/components/status-header/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_50_1()
var eZJ=_n('view')
_rz(z,eZJ,'class',0,e,s,gg)
var b1J=_v()
_(eZJ,b1J)
if(_oz(z,1,e,s,gg)){b1J.wxVkey=1
var o2J=_v()
_(b1J,o2J)
if(_oz(z,2,e,s,gg)){o2J.wxVkey=1
}
o2J.wxXCkey=1
}
else if(_oz(z,3,e,s,gg)){b1J.wxVkey=2
var x3J=_v()
_(b1J,x3J)
if(_oz(z,4,e,s,gg)){x3J.wxVkey=1
}
x3J.wxXCkey=1
}
else if(_oz(z,5,e,s,gg)){b1J.wxVkey=3
var o4J=_v()
_(b1J,o4J)
if(_oz(z,6,e,s,gg)){o4J.wxVkey=1
}
o4J.wxXCkey=1
}
else if(_oz(z,7,e,s,gg)){b1J.wxVkey=4
}
else if(_oz(z,8,e,s,gg)){b1J.wxVkey=5
}
else{b1J.wxVkey=6
}
b1J.wxXCkey=1
_(r,eZJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-order-status/components/status-header/index.wxml'] = [$gwx97_XC_50, './train/pages/grab-order-status/components/status-header/index.wxml'];else __wxAppCode__['train/pages/grab-order-status/components/status-header/index.wxml'] = $gwx97_XC_50( './train/pages/grab-order-status/components/status-header/index.wxml' );
	;__wxRoute = "train/pages/grab-order-status/components/status-header/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/grab-order-status/components/status-header/index.js";define("train/pages/grab-order-status/components/status-header/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{lastPayLimitTime:{type:String,default:""},lastTime:{type:Object,default:{}},statusMessage:{type:Object,default:{}},codeType:{type:String,default:""},qDeadline:{type:String,default:""},qorderStatusCode:{type:Number,default:-1},countFontSize:{type:Number,default:24},count:{type:Number,default:0},type:{type:Number,default:0},payFirst:{type:Boolean,default:!1},isFromOrder:{type:Boolean,default:!1},isNight:{type:Boolean,default:!1},startQTicket:{type:String,default:""},deadlineTime:{type:String,default:""}},data:{lastTimes:{s:50,d:2,h:3,m:4},dateMap:{d:"天",h:"时",m:"分",s:"秒"}},methods:{}});
},{isPage:false,isComponent:true,currentFile:'train/pages/grab-order-status/components/status-header/index.js'});require("train/pages/grab-order-status/components/status-header/index.js");$gwx97_XC_51=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_51 || [];
function gz$gwx97_XC_51_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_51_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_51_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_51_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'order-detail'])
Z([[6],[[6],[[7],[3,'content']],[3,'header']],[3,'list']])
Z([[2,'&&'],[[6],[[7],[3,'content']],[3,'list']],[[6],[[6],[[7],[3,'content']],[3,'list']],[3,'length']]])
Z([3,'i'])
Z([3,'v'])
Z([[6],[[7],[3,'content']],[3,'list']])
Z(z[3])
Z([[2,'&&'],[[6],[[7],[3,'v']],[3,'text']],[[2,'>'],[[6],[[6],[[7],[3,'v']],[3,'text']],[3,'length']],[1,0]]])
Z([3,'detail-item'])
Z([[2,'==='],[[6],[[7],[3,'v']],[3,'type']],[1,'string']])
Z([[2,'!=='],[[6],[[7],[3,'v']],[3,'type']],[1,'string']])
Z([[2,'&&'],[[6],[[7],[3,'content']],[3,'footer']],[[6],[[6],[[7],[3,'content']],[3,'footer']],[3,'label']]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_51_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_51_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_51=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_51=true;
var x=['./train/pages/grab-order-status/components/table-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_51_1()
var c6J=_n('view')
_rz(z,c6J,'class',0,e,s,gg)
var h7J=_v()
_(c6J,h7J)
if(_oz(z,1,e,s,gg)){h7J.wxVkey=1
}
var o8J=_v()
_(c6J,o8J)
if(_oz(z,2,e,s,gg)){o8J.wxVkey=1
var o0J=_v()
_(o8J,o0J)
var lAK=function(tCK,aBK,eDK,gg){
var oFK=_v()
_(eDK,oFK)
if(_oz(z,7,tCK,aBK,gg)){oFK.wxVkey=1
var xGK=_n('view')
_rz(z,xGK,'class',8,tCK,aBK,gg)
var oHK=_v()
_(xGK,oHK)
if(_oz(z,9,tCK,aBK,gg)){oHK.wxVkey=1
}
var fIK=_v()
_(xGK,fIK)
if(_oz(z,10,tCK,aBK,gg)){fIK.wxVkey=1
}
oHK.wxXCkey=1
fIK.wxXCkey=1
_(oFK,xGK)
}
oFK.wxXCkey=1
return eDK
}
o0J.wxXCkey=2
_2z(z,5,lAK,e,s,gg,o0J,'v','i','i')
}
var c9J=_v()
_(c6J,c9J)
if(_oz(z,11,e,s,gg)){c9J.wxVkey=1
}
h7J.wxXCkey=1
o8J.wxXCkey=1
c9J.wxXCkey=1
_(r,c6J)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_51";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_51();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-order-status/components/table-card/index.wxml'] = [$gwx97_XC_51, './train/pages/grab-order-status/components/table-card/index.wxml'];else __wxAppCode__['train/pages/grab-order-status/components/table-card/index.wxml'] = $gwx97_XC_51( './train/pages/grab-order-status/components/table-card/index.wxml' );
	;__wxRoute = "train/pages/grab-order-status/components/table-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/grab-order-status/components/table-card/index.js";define("train/pages/grab-order-status/components/table-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{content:{type:Object,default:{}},withSeparator:{type:Boolean,default:!1}},data:{},methods:{}});
},{isPage:false,isComponent:true,currentFile:'train/pages/grab-order-status/components/table-card/index.js'});require("train/pages/grab-order-status/components/table-card/index.js");$gwx97_XC_52=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_52 || [];
function gz$gwx97_XC_52_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_52_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_52_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_52_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'showEmptyPage']]])
Z([3,'page'])
Z([[7],[3,'codeType']])
Z([[7],[3,'count']])
Z([[7],[3,'countFontSize']])
Z([[7],[3,'currentTime']])
Z([[7],[3,'qDeadline']])
Z([[7],[3,'isFromOrder']])
Z([[7],[3,'lastPayLimitTime']])
Z([[7],[3,'lastTime']])
Z([[7],[3,'isPayFirst']])
Z([[7],[3,'payTimeOut']])
Z(z[6])
Z([[7],[3,'qorderStatusCode']])
Z([[7],[3,'qticketStartTime']])
Z([[7],[3,'refreshStatus']])
Z([[7],[3,'startQTicket']])
Z([[7],[3,'statusMessage']])
Z([[7],[3,'showPage']])
Z([[2,'&&'],[[7],[3,'speedTraceInfo']],[[7],[3,'currentLevel']]])
Z([3,'main'])
Z([[7],[3,'isShowSnappingupPackage']])
Z([[7],[3,'activebarRate']])
Z([3,'goToInvite'])
Z([[7],[3,'canFriendSpeedUp']])
Z(z[10])
Z(z[21])
Z([[7],[3,'nextLevel']])
Z([[7],[3,'qorderId']])
Z([[7],[3,'speedTraceInfo']])
Z([[7],[3,'speedUpData']])
Z(z[18])
Z([[7],[3,'candidateInfo']])
Z([[7],[3,'openOrderStatus']])
Z(z[21])
Z([[7],[3,'selectInfo']])
Z([3,'buyBack'])
Z([3,'cancelOrder'])
Z([3,'continueOrder'])
Z([[7],[3,'cancelText']])
Z([[7],[3,'continueText']])
Z([[7],[3,'snapOrWait']])
Z([3,'orderInfo.orderId'])
Z([[2,'||'],[[7],[3,'snapOrWait']],[[2,'!'],[[2,'!'],[[7],[3,'toPayText']]]]])
Z(z[23])
Z([3,'payStart'])
Z([3,'paySuccess'])
Z([[7],[3,'btnDetail']])
Z(z[24])
Z([[7],[3,'hasDetail']])
Z([[7],[3,'list']])
Z([[7],[3,'orderId']])
Z([[7],[3,'payPrice']])
Z([[7],[3,'safeAreaHeight']])
Z([[7],[3,'toPayText']])
Z([[7],[3,'showDetail']])
Z([3,'onShowDetail'])
Z([[7],[3,'content']])
Z(z[51])
Z([[7],[3,'qcontent']])
Z(z[28])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_52_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_52_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_52=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_52=true;
var x=['./train/pages/grab-order-status/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_52_1()
var hKK=_v()
_(r,hKK)
if(_oz(z,0,e,s,gg)){hKK.wxVkey=1
var oLK=_n('view')
_rz(z,oLK,'class',1,e,s,gg)
var aPK=_mz(z,'status-header',['codeType',2,'count',1,'countFontSize',2,'currentTime',3,'deadlineTime',4,'isFromOrder',5,'lastPayLimitTime',6,'lastTime',7,'payFirst',8,'payTimeOut',9,'qDeadline',10,'qorderStatusCode',11,'qticketStartTime',12,'refreshStatus',13,'startQTicket',14,'statusMessage',15,'type',16],[],e,s,gg)
_(oLK,aPK)
var cMK=_v()
_(oLK,cMK)
if(_oz(z,19,e,s,gg)){cMK.wxVkey=1
}
var tQK=_n('view')
_rz(z,tQK,'class',20,e,s,gg)
var eRK=_v()
_(tQK,eRK)
if(_oz(z,21,e,s,gg)){eRK.wxVkey=1
var oTK=_mz(z,'speed-warper',['activebarRate',22,'bind:goToInvite',1,'canFriendSpeedUp',2,'isPayFirst',3,'isShowSnappingupPackage',4,'nextLevel',5,'qorderId',6,'speedTraceInfo',7,'speedUpData',8,'type',9],[],e,s,gg)
_(eRK,oTK)
}
var xUK=_mz(z,'candidate-warper',['candidateInfo',32,'openOrderStatus',1],[],e,s,gg)
_(tQK,xUK)
var oVK=_mz(z,'order-info',['isShowSnappingupPackage',34,'selectInfo',1],[],e,s,gg)
_(tQK,oVK)
var fWK=_mz(z,'button-warper',['bind:buyBack',36,'bind:cancelOrder',1,'bind:continueOrder',2,'cancelText',3,'continueText',4,'snapOrWait',5],[],e,s,gg)
_(tQK,fWK)
var bSK=_v()
_(tQK,bSK)
if(_oz(z,42,e,s,gg)){bSK.wxVkey=1
}
eRK.wxXCkey=1
eRK.wxXCkey=3
bSK.wxXCkey=1
_(oLK,tQK)
var oNK=_v()
_(oLK,oNK)
if(_oz(z,43,e,s,gg)){oNK.wxVkey=1
var cXK=_mz(z,'bottom-warper',['bind:goToInvite',44,'bind:payStart',1,'bind:paySuccess',2,'btnDetail',3,'canFriendSpeedUp',4,'hasDetail',5,'list',6,'orderId',7,'payPrice',8,'safeAreaHeight',9,'toPayText',10],[],e,s,gg)
_(oNK,cXK)
}
var lOK=_v()
_(oLK,lOK)
if(_oz(z,55,e,s,gg)){lOK.wxVkey=1
var hYK=_mz(z,'detail-modal',['bind:onShowDetail',56,'content',1,'orderId',2,'qcontent',3,'qorderId',4],[],e,s,gg)
_(lOK,hYK)
}
cMK.wxXCkey=1
oNK.wxXCkey=1
oNK.wxXCkey=3
lOK.wxXCkey=1
lOK.wxXCkey=3
_(hKK,oLK)
}
hKK.wxXCkey=1
hKK.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_52";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_52();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-order-status/index.wxml'] = [$gwx97_XC_52, './train/pages/grab-order-status/index.wxml'];else __wxAppCode__['train/pages/grab-order-status/index.wxml'] = $gwx97_XC_52( './train/pages/grab-order-status/index.wxml' );
	;__wxRoute = "train/pages/grab-order-status/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/grab-order-status/index.js";define("train/pages/grab-order-status/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/defineProperty"),a=require("../../../@babel/runtime/helpers/objectSpread2"),o=e(require("../../../npm/date-fns/format/index.js")),r=e(require("./order-api")),n=require("../../common/navigate"),i=e(require("../../common/lx")),s=require("./constants"),d=require("./utils"),c=e(require("../../utils/owlPage")),l=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),u=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,p=null;(0,c.default)(Object.assign({data:a({},s.initalData),getOptionSearchData:function(){},onLoad:function(e){l.setNavigationBarColor({frontColor:"#000000",backgroundColor:"#ffd420",animation:{duration:400,timingFunc:"easeIn"}}),this.setData({urlOptions:a({},e)})},onShow:function(){i.default.pageView("c_qeud6lof",{},{category:"traffic"}),l.hideShareMenu();var e={isPageShow:!0};try{var t=l.getSystemInfoSync(),o=t.screenHeight,r=t.safeArea.bottom;e.safeAreaHeight=o-r||20}catch(e){console.error(e)}this.setData(a({},e)),l.stopPullDownRefresh(),this.reloadList(!0)},onUnload:function(){var e={custom:{order_st:this.data.qorderStatusCode,order_type:this.data.isPayFirst}};i.default.moduleClick("b_tqvjg3z7",e),this.data.requestInterval&&clearInterval(this.data.requestInterval),p&&clearInterval(p)},onHide:function(){this.data.requestInterval&&clearInterval(this.data.requestInterval),p&&clearInterval(p)},initData:function(e){var t=this;(this.data.showEmptyPage||this.data.isInit)&&l.showLoading(),r.default.getData(e).then((function(e){var r=e.qoderMoney&&e.qoderMoney.ticketTotalPrice||0,i={fromTo:e.fromStationName+"-"+e.toStationName,stationInfo:{toCode:e.toStationCode,fromCode:e.fromStationCode,toName:e.toStationName,fromName:e.fromStationName},trainNo:e.trainCodes&&Array.from(new Set(e.trainCodes.split(",")).values())||[],seats:e.seatType&&e.seatType.split(","),qDeadline:(0,d.formatterDate)(e.qorderEndTime),qorderId:e.qorderId,passengersData:t.getPassengerName(e.grabTicketPassengers),money:r,orderId:e.orderId||"",refundTotalMoney:e.totalRefundMoney||0},c=[];e.optionalDates.forEach((function(e){c.push(e)})),i.DatesArr=e.startDates.split(",").concat(c).sort((function(e,t){return e-t})),i.startDates=[],i.DatesArr.forEach((function(e){i.startDates.push((0,d.getDateString)(e))}));var u={statusMessage:{}};u.qoderMoney=e.qoderMoney,u.qticketNumber=e.qticketNumber,u.qorderId=String(e.qorderId||""),u.orderId=String(e.orderId||""),u.passengersData=e.grabTicketPassengers,u.speedUpData=a(a({},e.speedUpPackMsg||{}),{},{speedUpLimit:e.speedUpLimit,canFriendSpeedUp:e.canFriendSpeedUp,levels:e.speedUpPackMsg&&e.speedUpPackMsg.levels.map((function(t){var o=a({},t);return-1!==o.end?o.len=o.end-o.begin+1:o.len=0,o.isNowLevel=e.speedUpPackMsg.nowLevel.name===o.name&&e.speedUpPackMsg.speedUpPackNumber,o}))}),u.canFriendSpeedUp=e.canFriendSpeedUp,u.isPayFirst=e.payFirst,u.showPage=e.showPage,u.count=e.queryTimeCount,u.qticketStartTime=e.qticketStartTime,u.startQTicket=(0,o.default)(e.qticketStartTime,"MM月DD日HH:mm"),u.currentTime=e.serverCurrentTime,u.payTimeOut=e.payTimeOut,u.qorderStatusCode=e.qorderStatusCode,u.statusMessage.message=e.message,u.statusMessage.orderDescription=e.orderDescription,u.selectInfo=i,u.qDeadline=(0,d.formatterDate)(e.qorderEndTime),u.fromStationName=e.fromStationName,u.fromStationCode=e.fromStationCode,u.toStationName=e.toStationName,u.toStationCode=e.toStationCode,u.orderInfo={orderId:e.orderId,qorderId:e.qorderId,payTotalMoney:e.qoderMoney&&e.qoderMoney.payTotalMoney||0,ticketTotalPrice:r,promotionMoney:e.qoderMoney&&e.qoderMoney.promotionMoney||0,insuranceMoney:e.qoderMoney&&e.qoderMoney.insuranceMoney||0,backInsurancePrice:e.qoderMoney&&e.qoderMoney.payOutMoney||0,passengersData:e.grabTicketPassengers,packageId:e.qoderMoney&&e.qoderMoney.packageId||0},u.speedTraceInfo=e.speedTraceInfo,u.candidateInfo=e.allowCandidate||!1,u.isShowSnappingupPackage=u.speedUpData&&(1===e.showPage||2===e.showPage);var p=e.speedUpPackMsg?e.speedUpPackMsg.speedUpPackNumber:0,m=e.speedUpPackMsg?e.speedUpPackMsg.levels[e.speedUpPackMsg.levels.length-1].begin:0;u.activebarRate=p>=m?100:100*p/m,u.openOrderStatus=["snaping","waiting"].indexOf(s.qorderStatusCodeExtraClass[e.qorderStatusCode])>-1,u.continueText=t.culContinueText(e.qorderStatusCode),u.codeType=s.qorderStatusCodeExtraClass[e.qorderStatusCode],2===u.showPage&&u.qticketStartTime>0&&t.computeTime(u.qticketStartTime,"lastTime",!1,t.refreshStatus,u.currentTime),u.isNight=(0,d.isNight)(u.currentTime),u.snapOrWait="snaping"===u.codeType||"waiting"===u.codeType,u.cancelText=u.snapOrWait||"topay"===s.qorderStatusCodeExtraClass[e.qorderStatusCode]?"取消订单":"删除订单",u.nextLevel={nextPackageNum:e.speedUpPackMsg&&e.speedUpPackMsg.upgradeNeedPackNumber,nextLevelName:u.speedUpData&&u.speedUpData.nextLevel&&u.speedUpData.nextLevel.name||null},u.currentLevel={currentLevelName:e.speedUpPackMsg&&e.speedUpPackMsg.nowLevel&&e.speedUpPackMsg.nowLevel.name,currentLevelNum:e.speedUpPackMsg&&e.speedUpPackMsg.nowLevel&&e.speedUpPackMsg.nowLevel.levelId},u.countFontSize=t.changeFontSize(u.count),"snaping"===u.codeType&&t.data.isInit?u.requestInterval=setInterval((function(){t.refreshStatus()}),5e3):"snaping"!==u.codeType&&clearInterval(t.data.requestInterval),u.content={header:{title:"订单明细",list:[{label:"订单号",text:e.orderId},{label:"下单时间",text:(0,o.default)(e.createTime,"YYYY-MM-DD HH:mm")}]},list:[{label:"最高票面价",text:"¥ "+e.qoderMoney.ticketTotalPrice/e.qticketNumber+"×"+e.qticketNumber+"张"},{label:"加速礼包",text:e.qoderMoney.speedUpPackMoney?"¥ "+e.qoderMoney.speedUpPackMoney:""},{label:"优惠金额",text:e.qoderMoney.promotionMoney?"- ¥ "+e.qoderMoney.promotionMoney:""}],footer:{label:"总价",text:"¥ "+(e.qoderMoney.ticketTotalPrice+e.qoderMoney.speedUpPackMoney-e.qoderMoney.promotionMoney)}},u.qcontent={header:{title:"抢票信息",list:[{label:"抢票号",text:e.qorderId}]},list:[{label:"出发日期",text:u.selectInfo.startDates},{label:"选择车次",text:e.trainCodes&&e.trainCodes.split(",")},{label:"选择座席",text:e.seatType&&e.seatType.split(",")}]},u.passengerNum=u.orderInfo.passengersData&&u.orderInfo.passengersData.length||0,u.ticketsPrice=u.orderInfo&&u.orderInfo.ticketTotalPrice&&u.passengerNum?"￥".concat(u.orderInfo.ticketTotalPrice/u.passengerNum,"×").concat(u.passengerNum,"份"):"",u.promotionMoneyText=e.qoderMoney&&e.qoderMoney.promotionMoney?"-¥ "+e.qoderMoney.promotionMoney:"",u.speedUpPackMoneyText=e.qoderMoney&&e.qoderMoney.speedUpPackMoney?"¥ "+e.qoderMoney.speedUpPackMoney:"",u.btnDetail=t.btnDetail(e.qoderMoney,u.ticketsPrice,u.speedUpPackMoneyText,u.promotionMoneyText),u.payPrice=u.btnDetail.payPrice,u.list=u.btnDetail.list,u.hasDetail=u.btnDetail&&u.btnDetail.payPrice>0&&(u.btnDetail.list||[]).length>0,u.toPayText="topay"===s.qorderStatusCodeExtraClass[e.qorderStatusCode],"topay"===u.codeType&&u.payTimeOut&&(new Date(u.payTimeOut.replace(/-/g,"/")).getTime()-u.currentTime>0?t.computeTime(new Date(u.payTimeOut.replace(/-/g,"/")),"lastPayLimitTime",!0,t.refreshStatus,u.currentTime):(u.codeType="timeout",u.statusMessage={message:"支付超时",orderDescription:""},u.continueText="继续抢票",u.toPayText=!1,u.snapOrWait=!1,u.cancelText="删除订单")),"zhanzuo"===s.qorderStatusCodeExtraClass[e.qorderStatusCode]&&e.orderId&&(0,n.goToPageOrderView)({orderId:e.orderId},!0),t.setData(a(a({},u),{},{isInit:!1,showEmptyPage:!1}),(function(){l.hideLoading()}))})).catch((function(){}))},getPassengerName:function(e){return e.map((function(e){return e.passengerName}))},refreshStatus:function(){this.initData(this.data.urlOptions)},changeFontSize:function(e){var t=(e||"0").toString();if(t&&t.length){var a=t.length,o=s.countFontSizeMap[a];return o||(o=a>8?.7:2.4),o}},culContinueText:function(e){return"outDate"===s.qorderStatusCodeExtraClass[e]||"timeout"===s.qorderStatusCodeExtraClass[e]||"failed"===s.qorderStatusCodeExtraClass[e]},computePayLimitTime:function(){return this.data.toPayCode&&this.data.payTimeOut&&this.computeTime(new Date(this.data.payTimeOut.replace(/-/g,"/")),"lastPayLimitTime",!0,this.refreshStatus),""},btnDetail:function(e,t,a,o){var r,n,i=e?e.ticketTotalPrice+e.speedUpPackMoney-e.promotionMoney:0;return r=i,n=Math.pow(10,1),{payPrice:i=(i=parseInt(r*n,10)/n)>0?i:0,list:[{label:"最高票价",text:t},{label:"加速礼包",text:a},{label:"抵用券",text:o}]}},computeTime:function(e,a,o,r,n){var i=this,s=e-n,c="lastTime"===a?(0,d.formatterTimeWithUnit)(s):(0,d.formatterTime)(s);this.setData(t({},a,o?Object.keys(c).map((function(e){return c[e]})).join(":"):c));var l=function(){clearInterval(p),r&&r(),o&&i.setData(t({},a,""))};s<=0?l():(p&&clearInterval(p),p=setInterval((function(){(s-=1e3)<=0?l():(c="lastTime"===a?(0,d.formatterTimeWithUnit)(s):(0,d.formatterTime)(s),i.setData(t({},a,o?Object.keys(c).map((function(e){return c[e]})).join(":"):c)))}),1e3))},onShowDetail:function(){i.default.moduleClick("b_z9ji5j6h"),this.setData({showDetail:!this.data.showDetail})},onPullDownRefresh:function(){l.stopPullDownRefresh(),this.reloadList()},reloadList:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]&&arguments[0];this.data.requestInterval&&clearInterval(this.data.requestInterval),p&&clearInterval(p),this.setData({isInit:!0,showEmptyPage:t},(function(){e.refreshStatus()}))},goToInvite:function(e){var t=this,a={custom:{order_type:this.data.isPayFirst}};i.default.moduleClick(e,a),(0,n.goToPageInviteSpeedUp)({qOrderId:this.data.qorderId,speedUpPackNumber:this.data.speedUpData.speedUpPackNumber,nextLevelNum:this.data.nextLevel.nextPackageNum,nextLevelName:this.data.nextLevel.nextLevelName,canFriendSpeedUp:this.data.speedUpData.canFriendSpeedUp,currentLevelName:this.data.currentLevel.currentLevelName,currentLevelNum:this.data.currentLevel.currentLevelNum,speedUpLimit:JSON.stringify(this.data.speedUpData.speedUpLimit),sharePackNumber:this.data.speedUpData.sharePackNumber}).then((function(){var e=t.data.requestInterval;e&&clearInterval(e)}))},buyBack:function(){var e={custom:{order_st:this.data.qorderStatusCode,order_type:this.data.isPayFirst}};i.default.moduleClick("b_fv0hhh48",e),(0,n.goToPageGrabIndex)({fromName:this.data.fromStationName,fromStationTelecode:this.data.fromStationCode,toName:this.data.toStationName,toStationTelecode:this.data.toStationCode,stponeDay:0},!0)},cancelOrder:function(){var e=this,t={custom:{order_st:this.data.qorderStatusCode,order_type:this.data.isPayFirst}};"取消订单"===this.data.cancelText?(i.default.moduleClick("b_8md5onme",t),l.showModal({content:"美团大数据显示，列车发车前3天放票概率高，建议耐心等待，还要取消吗？",cancelText:"继续抢票",confirmText:"确认取消",confirmColor:"#ff7710",success:function(t){t.confirm&&(e.data.orderId?r.default.cancalOrder({order_id:e.data.orderId,qOrderId:e.data.qorderId},{},{showLoading:!0}).then((function(){e.reloadList()})).catch((function(){})):r.default.deleteOrder({qorder_id:e.data.qorderId}).then((function(){e.reloadList(),l.showToast({title:"删除成功",icon:"none"})})).catch((function(){})))}})):(i.default.moduleClick("b_ist1641v",t),l.showModal({content:"订单删除后将无法恢复，确认要删除吗？",cancelText:"取消",confirmText:"确定",confirmColor:"#ff7710",success:function(t){t.confirm&&r.default.deleteOrder({qorder_id:e.data.qorderId}).then((function(){l.showToast({title:"删除成功",icon:"none"}),e.reloadList()})).catch((function(){}))}}))},continueOrder:function(){var e={custom:{order_st:this.data.qorderStatusCode,order_type:this.data.isPayFirst}};i.default.moduleClick("b_8l2u0jsg",e),(0,n.goToPageGrabIndex)({fromName:this.data.fromStationName,fromStationTelecode:this.data.fromStationCode,toName:this.data.toStationName,toStationTelecode:this.data.toStationCode,stponeDay:0})},paySuccess:function(){this.reloadList()}}),u);
},{isPage:true,isComponent:true,currentFile:'train/pages/grab-order-status/index.js'});require("train/pages/grab-order-status/index.js");$gwx97_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_53 || [];
function gz$gwx97_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'allSeats']])
Z([3,'index'])
Z([3,'selectSeat'])
Z([3,'seat-item'])
Z([[7],[3,'index']])
Z([[2,'&&'],[[7],[3,'isStudent']],[[6],[[7],[3,'item']],[3,'supportStudent']]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_53=true;
var x=['./train/pages/grab-select-seat/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_53_1()
var c1K=_v()
_(r,c1K)
var o2K=function(a4K,l3K,t5K,gg){
var b7K=_mz(z,'view',['bindtap',2,'class',1,'data-index',2],[],a4K,l3K,gg)
var o8K=_v()
_(b7K,o8K)
if(_oz(z,5,a4K,l3K,gg)){o8K.wxVkey=1
}
o8K.wxXCkey=1
_(t5K,b7K)
return t5K
}
c1K.wxXCkey=2
_2z(z,0,o2K,e,s,gg,c1K,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-select-seat/index.wxml'] = [$gwx97_XC_53, './train/pages/grab-select-seat/index.wxml'];else __wxAppCode__['train/pages/grab-select-seat/index.wxml'] = $gwx97_XC_53( './train/pages/grab-select-seat/index.wxml' );
	;__wxRoute = "train/pages/grab-select-seat/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/grab-select-seat/index.js";define("train/pages/grab-select-seat/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../common/storage")),a=e(require("../../utils/owlPage")),s=require("../../common/types"),i=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),n=require("../../../npm/@mtfe/archer/dist/es6/index.js").page;(0,a.default)({data:{allSeats:[],canReset:!1},onLoad:function(e){var a=e.seats?e.seats:[],i="true"===e.isStudent,n=t.default.get(s.INDEX_STORE.ALL_SELECT_TYPES)||[];a.length>0&&n.forEach((function(e){-1!==a.indexOf(e.seatTypeName)&&(e.isChecked=!0)})),this.setData({allSeats:n,canReset:n.filter((function(e){return e.isChecked})).length>0,isStudent:i})},selectSeat:function(e){var t=e.currentTarget.dataset.index,a=this.data.allSeats;a[t].isChecked=!a[t].isChecked,this.setData({allSeats:a,canReset:a.filter((function(e){return e.isChecked})).length>0})},reset:function(){if(this.data.canReset){var e=this.data.allSeats;e.forEach((function(e){e.isChecked=!1})),this.setData({allSeats:e,canReset:!1})}},confirm:function(){t.default.set("/train/seatsSelected",this.data.allSeats.filter((function(e){return e.isChecked}))),i.navigateBack()}},n);
},{isPage:true,isComponent:true,currentFile:'train/pages/grab-select-seat/index.js'});require("train/pages/grab-select-seat/index.js");$gwx97_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_54 || [];
function gz$gwx97_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'selectTrain'])
Z([3,'train-item'])
Z([[6],[[7],[3,'train']],[3,'diffDay']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_54=true;
var x=['./train/pages/grab-select-train/components/train-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_54_1()
var o0K=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var fAL=_v()
_(o0K,fAL)
if(_oz(z,2,e,s,gg)){fAL.wxVkey=1
}
fAL.wxXCkey=1
_(r,o0K)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-select-train/components/train-item/index.wxml'] = [$gwx97_XC_54, './train/pages/grab-select-train/components/train-item/index.wxml'];else __wxAppCode__['train/pages/grab-select-train/components/train-item/index.wxml'] = $gwx97_XC_54( './train/pages/grab-select-train/components/train-item/index.wxml' );
	;__wxRoute = "train/pages/grab-select-train/components/train-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/grab-select-train/components/train-item/index.js";define("train/pages/grab-select-train/components/train-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{train:{type:Object,value:{}}},data:{},methods:{selectTrain:function(){this.triggerEvent("selectTrainHandler",this.data.train)}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/grab-select-train/components/train-item/index.js'});require("train/pages/grab-select-train/components/train-item/index.js");$gwx97_XC_55=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_55 || [];
function gz$gwx97_XC_55_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_55_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_55_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_55_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'train-list-page'])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'filterTrain']],[3,'length']]]])
Z([[7],[3,'filterTrain']])
Z([3,'index'])
Z([3,'selectTrainHandler'])
Z([[7],[3,'item']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_55_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_55_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_55=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_55=true;
var x=['./train/pages/grab-select-train/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_55_1()
var hCL=_n('view')
_rz(z,hCL,'class',0,e,s,gg)
var oDL=_v()
_(hCL,oDL)
if(_oz(z,1,e,s,gg)){oDL.wxVkey=1
var cEL=_v()
_(oDL,cEL)
var oFL=function(aHL,lGL,tIL,gg){
var bKL=_mz(z,'train-item',['bind:selectTrainHandler',4,'train',1],[],aHL,lGL,gg)
_(tIL,bKL)
return tIL
}
cEL.wxXCkey=4
_2z(z,2,oFL,e,s,gg,cEL,'item','index','index')
}
else{oDL.wxVkey=2
}
oDL.wxXCkey=1
oDL.wxXCkey=3
_(r,hCL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_55";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_55();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-select-train/index.wxml'] = [$gwx97_XC_55, './train/pages/grab-select-train/index.wxml'];else __wxAppCode__['train/pages/grab-select-train/index.wxml'] = $gwx97_XC_55( './train/pages/grab-select-train/index.wxml' );
	;__wxRoute = "train/pages/grab-select-train/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/grab-select-train/index.js";define("train/pages/grab-select-train/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../common/request"),i=t(require("../../common/storage")),a=require("../../common/types"),r=t(require("../../common/lx")),n=t(require("../../utils/owlPage")),o=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),s=require("../../../npm/@mtfe/archer/dist/es6/index.js").page;(0,n.default)({data:{filterSortEarly:!0,gcdSelected:!1,trainDataList:[],filterTrain:[]},onLoad:function(t){var i=this,a=[];if("string"==typeof t.selectedTrains)try{a=JSON.parse(t.selectedTrains)}catch(t){return}var r="true"===t.isStudent;this.setData({trainDataList:[],filterSortEarly:!0,gcdSelected:!1}),e.trainNetWork.post("/qiangpiao/show/trainMsg",{from_station_telecode:t.fromStationTelecode,to_station_telecode:t.toStationTelecode,start_dates:t.startDates,optionalDates:t.optionalDates,isStudent:r},{showBusinessError:!1}).then((function(t){var e=t.trainList.map((function(t){return{arriveTime:t.arriveTime,diffDay:t.diffDay,fromStationName:t.fromStationName,fromStationTelecode:t.fromStationTelecode,minTicketPrice:t.minTicketPrice,runTime:i.formatterRuntime(t.runTime),startTime:t.startTime,toStationName:t.toStationName,toStationTelecode:t.toStationTelecode,trainCode:t.trainCode,seats:t.seats,controlDay:t.controlDay,saleTime:t.saleTime}}));e.forEach((function(t){i.isTrainListIncludeTrain(a,t)&&(t.isChecked=!0)}));var r=e.filter((function(t){return i.isTrainListIncludeTrain(a,t)})),n=e.filter((function(t){return!i.isTrainListIncludeTrain(a,t)}));i.setData({trainDataList:e,filterTrain:i.sortTrainListByTime(r,i.data.filterSortEarly).concat(i.sortTrainListByTime(n,i.data.filterSortEarly)).filter((function(t){return!i.data.gcdSelected||["G","C","D"].indexOf(t.trainCode[0])>-1}))})})).catch((function(){return i.setData({trainDataList:[]})}))},onShow:function(){r.default.pageView("c_xh2zril0",{},{category:"traffic"})},onUnload:function(){r.default.moduleClick("b_ot891a1y")},saveSelectTrain:function(){var t=this.data.trainDataList.filter((function(t){return t.isChecked}));i.default.set(a.INDEX_STORE.SELECTED_TRAIN_LIST,t),o.navigateBack()},changeEarlyFilter:function(){var t=!this.data.filterSortEarly;this.setData({filterSortEarly:t,filterTrain:this.getFilterTrain(t,this.data.gcdSelected)})},changeGcdFilter:function(){var t=!this.data.gcdSelected;this.setData({gcdSelected:t,filterTrain:this.getFilterTrain(this.data.filterSortEarly,t)})},getFilterTrain:function(t,e){var i=this.sortTrainListByTime(this.data.trainDataList,t);return e?i.filter((function(t){return["G","C","D"].indexOf(t.trainCode[0])>-1})):i},selectTrainHandler:function(t){var e=this,i=t.detail,a=(this.data.trainDataList||[]).map((function(t){return e.isTrainSame(t,i)&&(t.isChecked=!t.isChecked),t}));this.setData({trainDataList:a,filterTrain:this.data.filterTrain})},formatterRuntime:function(t){if(t){var e=t.split(":");if(e&&2===e.length)return e[0]<=0?"".concat(e[1],"分"):"".concat(e[0],"时").concat(e[1],"分")}return""},isTrainSame:function(t,e){return t.fromStationTelecode===e.fromStationTelecode&&t.trainCode===e.trainCode&&t.toStationTelecode===e.toStationTelecode},isTrainListIncludeTrain:function(t,e){var i=this;return t.some((function(t){return i.isTrainSame(t,e)}))},sortTrainListByTime:function(t,e){return t.sort((function(t,i){return e?t.startTime.replace(":",".")-i.startTime.replace(":","."):i.startTime.replace(":",".")-t.startTime.replace(":",".")}))}},s);
},{isPage:true,isComponent:true,currentFile:'train/pages/grab-select-train/index.js'});require("train/pages/grab-select-train/index.js");$gwx97_XC_56=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_56 || [];
function gz$gwx97_XC_56_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_56_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_56_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_56_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleTap'])
Z([3,'t-cell link'])
Z([[7],[3,'hidden']])
Z([[2,'&&'],[[7],[3,'speedUpPackLevels']],[[6],[[7],[3,'speedUpPackLevels']],[3,'length']]])
Z([[7],[3,'isShowActionSheet']])
Z([3,'pack-pop'])
Z([3,'handleSliderChange'])
Z([3,'handleSliderInput'])
Z([[2,'-'],[[6],[[7],[3,'speedUpPackLevels']],[3,'length']],[1,1]])
Z([1,0])
Z([1,1])
Z([[7],[3,'sliderValue']])
Z([[7],[3,'xProductDesc']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_56_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_56_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_56=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_56=true;
var x=['./train/pages/grab-submit/components/acceleration/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_56_1()
var xML=_mz(z,'view',['bind:tap',0,'class',1,'hidden',1],[],e,s,gg)
var oNL=_v()
_(xML,oNL)
if(_oz(z,3,e,s,gg)){oNL.wxVkey=1
var fOL=_n('half-modal')
_rz(z,fOL,'show',4,e,s,gg)
var cPL=_n('view')
_rz(z,cPL,'class',5,e,s,gg)
var oRL=_mz(z,'pack-slider',['bind:change',6,'bind:input',1,'max',2,'min',3,'step',4,'value',5],[],e,s,gg)
_(cPL,oRL)
var hQL=_v()
_(cPL,hQL)
if(_oz(z,12,e,s,gg)){hQL.wxVkey=1
}
hQL.wxXCkey=1
_(fOL,cPL)
_(oNL,fOL)
}
oNL.wxXCkey=1
oNL.wxXCkey=3
_(r,xML)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_56";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_56();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-submit/components/acceleration/index.wxml'] = [$gwx97_XC_56, './train/pages/grab-submit/components/acceleration/index.wxml'];else __wxAppCode__['train/pages/grab-submit/components/acceleration/index.wxml'] = $gwx97_XC_56( './train/pages/grab-submit/components/acceleration/index.wxml' );
	;__wxRoute = "train/pages/grab-submit/components/acceleration/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/grab-submit/components/acceleration/index.js";define("train/pages/grab-submit/components/acceleration/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../../@babel/runtime/helpers/toConsumableArray"),a=e(require("../../../../common/lx"));Component({options:{styleIsolation:"apply-shared"},behaviors:[],properties:{speedUpPackLevels:{type:Array,value:[],observer:function(e){this.setData({maxPackNum:(e[e.length-1]||{}).begin||0})}},speedUpLevel:{type:Object,value:{}},speedUpPackConfig:{type:Object,value:{}},speedUpPackItems:{type:Array,value:[],observer:function(e){this.setData({freePackNum:e.filter((function(e){return Boolean(e.__isSelected)})).reduce((function(e,t){return e+t.packNum}),0)})}},hidden:{type:Boolean,value:!1}},data:{isShowActionSheet:!1,freePackNum:0,maxPackNum:0,payPackNum:0,price:0,sliderValue:0},observers:{"speedUpLevel.begin, freePackNum":function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0;this.setData({payPackNum:Math.max(0,e-t)})},"speedUpPackConfig.unitPrice, payPackNum":function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0;this.setData({price:e*t||0})},"speedUpPackLevels, freePackNum, speedUpLevel":function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,a=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},i=e.findIndex((function(e){return e.begin<=t&&t<=e.end})),n=e[i];if(!n)return 0;var s=n.begin,r=n.end,d=Math.max(Math.min(e.length-1,i+(t-s)/(r-s)),0),c=e.findIndex((function(e){return e.begin===a.begin}));this.setData({sliderValue:Math.max(c,d)})}},methods:{handleTap:function(){a.default.moduleClick("b_hxuui2eu"),this.setData({isShowActionSheet:!0})},handleSliderInput:function(e){var t=e.detail,i=void 0===t?0:t;a.default.moduleClick("b_04g7i6kf");var n=this.data,s=n.speedUpPackLevels,r=void 0===s?[]:s,d=n.freePackNum,c=void 0===d?0:d,u=r.findIndex((function(e){return e.begin<=c&&c<=e.end}));if(u>i)this.setData({speedUpLevel:r[u]});else{var l=r[i];this.setData({speedUpLevel:l})}},handleSliderChange:function(){var e=this.data,t=e.speedUpLevel,a=e.price,i=e.speedUpPackItems,n=void 0===i?[]:i,s=e.payPackNum;this.triggerEvent("change",{speedUpLevel:t,price:a,speedUpPackItems:n.filter((function(e){return e.__isSelected})),payPackNum:s})},handleSubmit:function(){a.default.moduleClick("b_70gfwizd"),this.setData({isShowActionSheet:!1})},handleSelectPack:function(e){var i=e.currentTarget.dataset.index,n=this.data,s=n.speedUpPackItems,r=n.speedUpPackLevels,d=n.maxPackNum,c=n.freePackNum,u=s[i];if(a.default.moduleClick("b_s8bubg23",{selectid:!u.__isSelected}),u.__isSelected||!(c>=d)){u.__isSelected=!u.__isSelected;var l,p=s.filter((function(e){return Boolean(e.__isSelected)})).reduce((function(e,t){return e+t.packNum}),0);l=(this.data.speedUpLevel.begin||0)<p?r.find((function(e){return e.begin<=p&&p<=e.end})):this.data.speedUpLevel,this.setData({speedUpLevel:l,speedUpPackItems:t(s)});var o=this.data,h=o.price,v=o.payPackNum;this.triggerEvent("change",{speedUpLevel:l,price:h,speedUpPackItems:s,payPackNum:v})}}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/grab-submit/components/acceleration/index.js'});require("train/pages/grab-submit/components/acceleration/index.js");$gwx97_XC_57=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_57 || [];
function gz$gwx97_XC_57_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_57_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_57_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_57_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'ticket-info-wrapper'])
Z([a,[3,'train-station-info '],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'ticketInfo']],[3,'trainCodes']],[[6],[[6],[[7],[3,'ticketInfo']],[3,'trainCodes']],[3,'length']]],[1,'has-date'],[1,'']]])
Z([[2,'&&'],[[6],[[7],[3,'ticketInfo']],[3,'trainCodes']],[[6],[[6],[[7],[3,'ticketInfo']],[3,'trainCodes']],[3,'length']]])
Z(z[2])
Z([[2,'>'],[[6],[[6],[[6],[[7],[3,'ticketInfo']],[3,'trainCodes']],[1,0]],[3,'diffDay']],[1,0]])
Z([3,'seat'])
Z([[2,'||'],[[6],[[7],[3,'ticketInfo']],[3,'seatType']],[[4],[[5]]]])
Z([3,'index'])
Z([[2,'&&'],[[7],[3,'isStudent']],[[6],[[7],[3,'seat']],[3,'supportStudent']]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_57_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_57_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_57=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_57=true;
var x=['./train/pages/grab-submit/components/header/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_57_1()
var oTL=_n('view')
_rz(z,oTL,'class',0,e,s,gg)
var lUL=_n('view')
_rz(z,lUL,'class',1,e,s,gg)
var aVL=_v()
_(lUL,aVL)
if(_oz(z,2,e,s,gg)){aVL.wxVkey=1
}
var tWL=_v()
_(lUL,tWL)
if(_oz(z,3,e,s,gg)){tWL.wxVkey=1
var eXL=_v()
_(tWL,eXL)
if(_oz(z,4,e,s,gg)){eXL.wxVkey=1
}
eXL.wxXCkey=1
}
aVL.wxXCkey=1
tWL.wxXCkey=1
_(oTL,lUL)
var bYL=_v()
_(oTL,bYL)
var oZL=function(o2L,x1L,f3L,gg){
var h5L=_v()
_(f3L,h5L)
if(_oz(z,8,o2L,x1L,gg)){h5L.wxVkey=1
}
h5L.wxXCkey=1
return f3L
}
bYL.wxXCkey=2
_2z(z,6,oZL,e,s,gg,bYL,'seat','index','index')
_(r,oTL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_57";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_57();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-submit/components/header/index.wxml'] = [$gwx97_XC_57, './train/pages/grab-submit/components/header/index.wxml'];else __wxAppCode__['train/pages/grab-submit/components/header/index.wxml'] = $gwx97_XC_57( './train/pages/grab-submit/components/header/index.wxml' );
	;__wxRoute = "train/pages/grab-submit/components/header/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/grab-submit/components/header/index.js";define("train/pages/grab-submit/components/header/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({options:{styleIsolation:"apply-shared"},properties:{ticketInfo:{type:Object,value:{}},dates:{type:Array,value:[]},isStudent:{type:Boolean,value:!1}},data:{},methods:{}});
},{isPage:false,isComponent:true,currentFile:'train/pages/grab-submit/components/header/index.js'});require("train/pages/grab-submit/components/header/index.js");$gwx97_XC_58=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_58 || [];
function gz$gwx97_XC_58_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_58_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_58_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_58_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleTap'])
Z([3,'passenger-item'])
Z([[7],[3,'height']])
Z([3,'main'])
Z([[7],[3,'canRemove']])
Z([[7],[3,'canCheck']])
Z([[2,'&&'],[[6],[[7],[3,'passenger']],[3,'passenger_status']],[[2,'!=='],[[6],[[6],[[7],[3,'passenger']],[3,'passenger_status']],[3,'code']],[1,'0']]])
Z([[7],[3,'canEdit']])
Z([3,'handleEdit'])
Z([[2,'?:'],[[6],[[7],[3,'passenger']],[3,'passengerPhoneMissTip']],[1,'edit-margin'],[1,'']])
Z([3,'edit-icon'])
Z([3,'https://p1.meituan.net/travelcube/034c8552d4153287948e6b73419e6849528.png'])
Z([[7],[3,'tip']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_58_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_58_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_58=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_58=true;
var x=['./train/pages/grab-submit/components/passenger-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_58_1()
var c7L=_mz(z,'view',['bind:tap',0,'class',1,'style',1],[],e,s,gg)
var l9L=_n('view')
_rz(z,l9L,'class',3,e,s,gg)
var a0L=_v()
_(l9L,a0L)
if(_oz(z,4,e,s,gg)){a0L.wxVkey=1
}
var tAM=_v()
_(l9L,tAM)
if(_oz(z,5,e,s,gg)){tAM.wxVkey=1
}
var eBM=_v()
_(l9L,eBM)
if(_oz(z,6,e,s,gg)){eBM.wxVkey=1
}
var bCM=_v()
_(l9L,bCM)
if(_oz(z,7,e,s,gg)){bCM.wxVkey=1
var oDM=_mz(z,'view',['catch:tap',8,'class',1],[],e,s,gg)
var xEM=_mz(z,'image',['class',10,'src',1],[],e,s,gg)
_(oDM,xEM)
_(bCM,oDM)
}
a0L.wxXCkey=1
tAM.wxXCkey=1
eBM.wxXCkey=1
bCM.wxXCkey=1
bCM.wxXCkey=3
_(c7L,l9L)
var o8L=_v()
_(c7L,o8L)
if(_oz(z,12,e,s,gg)){o8L.wxVkey=1
}
o8L.wxXCkey=1
_(r,c7L)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_58";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_58();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-submit/components/passenger-item/index.wxml'] = [$gwx97_XC_58, './train/pages/grab-submit/components/passenger-item/index.wxml'];else __wxAppCode__['train/pages/grab-submit/components/passenger-item/index.wxml'] = $gwx97_XC_58( './train/pages/grab-submit/components/passenger-item/index.wxml' );
	;__wxRoute = "train/pages/grab-submit/components/passenger-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/grab-submit/components/passenger-item/index.js";define("train/pages/grab-submit/components/passenger-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{passenger:{type:Object,value:{}},encryptPassengerIdNo:{type:String,value:""},type:{type:String,value:""},canRemove:{type:Boolean,value:!1},canEdit:{type:Boolean,value:!1},canCheck:{type:Boolean,value:!1},isChecked:{type:Boolean,value:!1},disabled:{type:Boolean,value:!1},tip:{type:String,value:""},height:{type:String,value:""}},data:{passengerTypes:{1:"成人",2:"学生",3:"儿童"}},methods:{handleRemove:function(){this.triggerEvent("onremove",{passenger:this.data.passenger})},handleTap:function(){this.data.disabled||this.triggerEvent("ontap",{passenger:this.data.passenger})},handleEdit:function(){this.triggerEvent("onedit",{passenger:this.data.passenger})}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/grab-submit/components/passenger-item/index.js'});require("train/pages/grab-submit/components/passenger-item/index.js");$gwx97_XC_59=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_59 || [];
function gz$gwx97_XC_59_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_59_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_59_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_59_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'passenger'])
Z([[7],[3,'selectedPassengers']])
Z([3,'encNo'])
Z([3,'handleRemovePassenger'])
Z([1,true])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'passenger']],[3,'passenger_type']])
Z([[12],[[6],[[7],[3,'checkIsInclude']],[3,'passengerCardNoFormatting']],[[5],[[6],[[7],[3,'passenger']],[3,'passenger_id_no']]]])
Z([3,'128rpx'])
Z([[7],[3,'passenger']])
Z(z[6])
Z([3,'idx'])
Z([3,'childPassenger'])
Z([[6],[[7],[3,'passenger']],[3,'childrenCount']])
Z(z[11])
Z(z[3])
Z(z[4])
Z(z[5])
Z([3,'3'])
Z(z[8])
Z(z[9])
Z(z[18])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_59_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_59_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_59=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_59=true;
var x=['./train/pages/grab-submit/components/passenger/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_59_1()
var fGM=_v()
_(r,fGM)
var cHM=function(oJM,hIM,cKM,gg){
var lMM=_mz(z,'passenger-item',['bind:onremove',3,'canRemove',1,'data-index',2,'data-type',3,'encryptPassengerIdNo',4,'height',5,'passenger',6,'type',7],[],oJM,hIM,gg)
_(cKM,lMM)
var aNM=_v()
_(cKM,aNM)
var tOM=function(bQM,ePM,oRM,gg){
var oTM=_mz(z,'passenger-item',['bind:onremove',15,'canRemove',1,'data-index',2,'data-type',3,'height',4,'passenger',5,'type',6],[],bQM,ePM,gg)
_(oRM,oTM)
return oRM
}
aNM.wxXCkey=4
_2z(z,13,tOM,oJM,hIM,gg,aNM,'childPassenger','idx','idx')
return cKM
}
fGM.wxXCkey=4
_2z(z,1,cHM,e,s,gg,fGM,'passenger','index','encNo')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_59";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_59();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-submit/components/passenger/index.wxml'] = [$gwx97_XC_59, './train/pages/grab-submit/components/passenger/index.wxml'];else __wxAppCode__['train/pages/grab-submit/components/passenger/index.wxml'] = $gwx97_XC_59( './train/pages/grab-submit/components/passenger/index.wxml' );
	;__wxRoute = "train/pages/grab-submit/components/passenger/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/grab-submit/components/passenger/index.js";define("train/pages/grab-submit/components/passenger/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../../@babel/runtime/helpers/toConsumableArray"),a=e(require("../../../../common/lx")),s=require("../../../../common/navigate"),n=require("../../utils"),i=require("./passenger-types"),r=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0});Component({options:{styleIsolation:"apply-shared"},properties:{account12306:{type:String,value:""},selectedPassengers:{type:Array,value:[]},childrenAddAdultTip:{type:String,value:""},isStudent:{type:Boolean,value:!1},ticketInfo:{type:Object,value:{fromStationName:"--",toStationName:"--"}},isNotStudentDiscountSeat:{type:Boolean,value:!1}},data:{},methods:{handlePassenger:function(){var e=this;if(this.data.account12306){var t={isStudentProcess:this.data.isStudent,isGrabTicketProcess:!0,isNotStudentDiscountSeat:this.data.isNotStudentDiscountSeat,stationName:"".concat(this.data.ticketInfo.fromStationName,"-").concat(this.data.ticketInfo.toStationName),selectedPassengerList:this.data.selectedPassengers};(0,s.goToPagePassengerList)(t).then((function(t){var a=t.data.selectedPassengerList,s=void 0===a?[]:a;(0,n.getSelectedPassengerCount)(s)>5?r.showToast({title:"每张订单最多可购买".concat(5,"张票，超过").concat(5,"张请分开多张订单购买"),icon:"none"}):e.triggerEvent("change",{selectedPassengers:s})}))}else{var a=(0,s.goToPageLogin12306)();this.setData({account12306:a&&a.data&&a.data.account12306})}},handleAddPassenger:function(){this.data.selectedPassengers.length||(a.default.moduleClick("b_gebo1x5y"),this.handlePassenger())},handleAppendPassenger:function(){this.data.selectedPassengers.length&&(a.default.moduleClick("b_6acq2nzy"),this.handlePassenger())},handleRemovePassenger:function(e){var s=this;a.default.moduleClick("b_xpkmi6gt");var n=t(this.data.selectedPassengers),o=e.currentTarget.dataset,c=o.type,d=o.index;c===i.ADULT_TYPE?n.filter((function(e){return e.passenger_id_no===n[d].passenger_id_no&&e.passenger_name===n[d].passenger_name})).length>1?r.showModal({content:"将同时删除同行的儿童乘车人",confirmColor:"#FF8D3C",success:function(e){if(e.confirm){var t=n.filter((function(e){return e.passenger_id_no!==n[d].passenger_id_no||e.passenger_name!==n[d].passenger_name}));s.triggerEvent("change",{selectedPassengers:t})}}}):n.splice(d,1):n.splice(d,1);this.triggerEvent("change",{selectedPassengers:n})},checkMaxLimit:function(){var e=(0,n.getSelectedPassengerCount)(this.data.selectedPassengers);return!(e>=5)||(r.showToast({title:"每张订单最多可购买".concat(5,"张票，超过").concat(e,"张请分开多张订单购买"),icon:"none"}),!1)}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/grab-submit/components/passenger/index.js'});require("train/pages/grab-submit/components/passenger/index.js");$gwx97_XC_60=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_60 || [];
function gz$gwx97_XC_60_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_60_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_60_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_60_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleTap'])
Z([3,'t-cell link'])
Z([[2,'&&'],[[7],[3,'payChannel']],[[6],[[7],[3,'payChannel']],[3,'length']]])
Z([[7],[3,'isShowPayWayActionSheet']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_60_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_60_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_60=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_60=true;
var x=['./train/pages/grab-submit/components/pay-way/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_60_1()
var cVM=_mz(z,'view',['bind:tap',0,'class',1],[],e,s,gg)
var hWM=_v()
_(cVM,hWM)
if(_oz(z,2,e,s,gg)){hWM.wxVkey=1
var oXM=_n('half-modal')
_rz(z,oXM,'show',3,e,s,gg)
_(hWM,oXM)
}
hWM.wxXCkey=1
hWM.wxXCkey=3
_(r,cVM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_60";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_60();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-submit/components/pay-way/index.wxml'] = [$gwx97_XC_60, './train/pages/grab-submit/components/pay-way/index.wxml'];else __wxAppCode__['train/pages/grab-submit/components/pay-way/index.wxml'] = $gwx97_XC_60( './train/pages/grab-submit/components/pay-way/index.wxml' );
	;__wxRoute = "train/pages/grab-submit/components/pay-way/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/grab-submit/components/pay-way/index.js";define("train/pages/grab-submit/components/pay-way/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../../common/lx"));Component({options:{styleIsolation:"apply-shared"},properties:{payChannel:{type:Array,value:[]},payWay:{type:Object,value:{}}},data:{isShowPayWayActionSheet:!1},methods:{handleTap:function(){e.default.moduleClick("b_riw0idnv"),this.setData({isShowPayWayActionSheet:!0})},handleSelect:function(a){var t=a.currentTarget.dataset.index,i=this.data.payChannel[t],n=this.data.payWay.type!==i.type;2===i.type?e.default.moduleClick("b_upjyt9an"):e.default.moduleClick("b_vi54nwnl"),this.setData({payWay:this.data.payChannel[t],isShowPayWayActionSheet:!1}),n&&this.triggerEvent("change",{payWay:i})}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/grab-submit/components/pay-way/index.js'});require("train/pages/grab-submit/components/pay-way/index.js");$gwx97_XC_61=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_61 || [];
function gz$gwx97_XC_61_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_61_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_61_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_61_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_61_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_61_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_61=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_61=true;
var x=['./train/pages/grab-submit/components/speed-trace/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_61_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_61";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_61();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-submit/components/speed-trace/index.wxml'] = [$gwx97_XC_61, './train/pages/grab-submit/components/speed-trace/index.wxml'];else __wxAppCode__['train/pages/grab-submit/components/speed-trace/index.wxml'] = $gwx97_XC_61( './train/pages/grab-submit/components/speed-trace/index.wxml' );
	;__wxRoute = "train/pages/grab-submit/components/speed-trace/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/grab-submit/components/speed-trace/index.js";define("train/pages/grab-submit/components/speed-trace/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({options:{styleIsolation:"apply-shared"},properties:{speedTraceInfo:{type:Object,value:{}},speedUpLevelName:{type:String,value:""},hidden:{type:Boolean,value:!1}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/grab-submit/components/speed-trace/index.js'});require("train/pages/grab-submit/components/speed-trace/index.js");$gwx97_XC_62=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_62 || [];
function gz$gwx97_XC_62_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_62_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_62_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_62_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_62_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_62_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_62=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_62=true;
var x=['./train/pages/grab-submit/components/submit/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_62_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_62";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_62();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-submit/components/submit/index.wxml'] = [$gwx97_XC_62, './train/pages/grab-submit/components/submit/index.wxml'];else __wxAppCode__['train/pages/grab-submit/components/submit/index.wxml'] = $gwx97_XC_62( './train/pages/grab-submit/components/submit/index.wxml' );
	;__wxRoute = "train/pages/grab-submit/components/submit/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/grab-submit/components/submit/index.js";define("train/pages/grab-submit/components/submit/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{isPayFirst:{type:Boolean,value:!0},payDetail:{type:Array,value:[]},payPrice:{type:Number,value:0},voucherPrice:{type:Number,value:0},hasTicket:{type:Boolean,value:!1},hasStudentTicket:{type:Boolean,value:!1},studentHighPriceTip:{type:String,value:""}},data:{isShowDetail:!1},methods:{noop:function(){},handleSubmit:function(){this.data.isPayFirst,this.triggerEvent("submit")},toggleDetail:function(){this.setData({isShowDetail:!this.data.isShowDetail})},handleModalMaskTap:function(){this.setData({isShowDetail:!1})}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/grab-submit/components/submit/index.js'});require("train/pages/grab-submit/components/submit/index.js");$gwx97_XC_63=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_63 || [];
function gz$gwx97_XC_63_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_63_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_63_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_63_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_63_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_63_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_63=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_63=true;
var x=['./train/pages/grab-submit/components/voucher/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_63_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_63";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_63();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-submit/components/voucher/index.wxml'] = [$gwx97_XC_63, './train/pages/grab-submit/components/voucher/index.wxml'];else __wxAppCode__['train/pages/grab-submit/components/voucher/index.wxml'] = $gwx97_XC_63( './train/pages/grab-submit/components/voucher/index.wxml' );
	;__wxRoute = "train/pages/grab-submit/components/voucher/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/grab-submit/components/voucher/index.js";define("train/pages/grab-submit/components/voucher/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0});Component({behaviors:[],options:{styleIsolation:"apply-shared"},properties:{flag:{type:Number,value:0},typeTitle:{type:String,value:"优惠"},voucher:{type:Object,value:{}},validate:{type:Boolean,value:!0},hidden:{type:Boolean,value:!1}},data:{view:{label:"",class:""}},observers:{"flag, voucher, validate":function(e,a,t){this.setData({view:this.calcView(e,a,t)})}},toastFlag:!1,methods:{calcView:function(a,t,l){return 2===a?{label:"请选择抵用券",class:""}:t.value?l?(this.toastFlag=!0,{label:"-¥".concat(t.value_f),class:"select"}):0===a?{label:"您有".concat(t.value_f,"元红包待使用"),class:"no-select"}:1===a?(this.toastFlag&&e.showToast({title:"请重新选择抵用券",icon:"none",duration:2e3}),this.toastFlag=!1,{label:"请选择抵用券",class:""}):{label:"",class:""}:{label:"暂无可用",class:""}},handleTap:function(){this.triggerEvent("ontap")}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/grab-submit/components/voucher/index.js'});require("train/pages/grab-submit/components/voucher/index.js");$gwx97_XC_64=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_64 || [];
function gz$gwx97_XC_64_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_64_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_64_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_64_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'full-page bg grab-submit-page'])
Z([3,'scroll-box'])
Z([[7],[3,'ticketDates']])
Z([[7],[3,'isStudent']])
Z([[7],[3,'ticketInfo']])
Z([3,'handleLogin'])
Z([[7],[3,'account12306']])
Z(z[6])
Z([3,'handlePassengerSelect'])
Z([3,'handlePassengerNeedRefresh'])
Z([[6],[[7],[3,'studentChildrenTips']],[3,'childrenAddAdultTip']])
Z([[7],[3,'isNotStudentDiscountSeat']])
Z(z[3])
Z([[7],[3,'selectedPassengers']])
Z(z[4])
Z([3,'handleSpeedUpLevelChange'])
Z([[2,'||'],[[2,'||'],[[2,'!'],[[6],[[7],[3,'selectedPassengers']],[3,'length']]],[[6],[[7],[3,'speedTraceInfo']],[3,'name']]],[[2,'!=='],[[6],[[7],[3,'payWay']],[3,'type']],[1,2]]])
Z([[7],[3,'speedUpLevel']])
Z([[7],[3,'speedUpPackConfig']])
Z([[7],[3,'speedUpPackItems']])
Z([[7],[3,'speedUpPackLevels']])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'selectedPassengers']],[3,'length']]],[[2,'!'],[[6],[[7],[3,'speedTraceInfo']],[3,'name']]]])
Z([[7],[3,'speedTraceInfo']])
Z([[2,'||'],[[6],[[7],[3,'speedUpLevel']],[3,'name']],[1,'']])
Z([3,'handlePayWayChange'])
Z([[7],[3,'payChannel']])
Z([[7],[3,'payWay']])
Z([3,'handleVoucherTap'])
Z([[7],[3,'voucherFlag']])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'vouchers']],[3,'length']],[1,0]],[[2,'==='],[[6],[[7],[3,'selectedPassengers']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'voucherType']],[3,'typeTitle']])
Z([[2,'>='],[[2,'*'],[[7],[3,'ticketsPrice']],[1,100]],[[2,'||'],[[6],[[7],[3,'voucher']],[3,'minMoney']],[1,0]]])
Z([[7],[3,'voucher']])
Z([3,'handleSubmit'])
Z([[7],[3,'hasStudentTicket']])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'selectedPassengers']],[3,'length']]]])
Z([[2,'==='],[[6],[[7],[3,'payWay']],[3,'type']],[1,2]])
Z([[7],[3,'payDetail']])
Z([[7],[3,'payPrice']])
Z([[6],[[7],[3,'studentChildrenTips']],[3,'studentHighPriceTip']])
Z([[2,'||'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'voucher']],[3,'value']],[[2,'>='],[[2,'*'],[[7],[3,'ticketsPrice']],[1,100]],[[6],[[7],[3,'voucher']],[3,'minMoney']]]],[[6],[[7],[3,'voucher']],[3,'value_f']]],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_64_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_64_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_64=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_64=true;
var x=['./train/pages/grab-submit/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_64_1()
var t3M=_n('view')
_rz(z,t3M,'class',0,e,s,gg)
var e4M=_n('view')
_rz(z,e4M,'class',1,e,s,gg)
var b5M=_mz(z,'submit-header',['dates',2,'isStudent',1,'ticketInfo',2],[],e,s,gg)
_(e4M,b5M)
var o6M=_mz(z,'submit-12306',['bind:login',5,'username',1],[],e,s,gg)
_(e4M,o6M)
var x7M=_mz(z,'submit-passenger',['account12306',7,'bind:change',1,'bind:refresh',2,'childrenAddAdultTip',3,'isNotStudentDiscountSeat',4,'isStudent',5,'selectedPassengers',6,'ticketInfo',7],[],e,s,gg)
_(e4M,x7M)
var o8M=_mz(z,'submit-acceleration',['bind:change',15,'hidden',1,'speedUpLevel',2,'speedUpPackConfig',3,'speedUpPackItems',4,'speedUpPackLevels',5],[],e,s,gg)
_(e4M,o8M)
var f9M=_mz(z,'submit-speed-trace',['hidden',21,'speedTraceInfo',1,'speedUpLevelName',2],[],e,s,gg)
_(e4M,f9M)
var c0M=_mz(z,'submit-pay-way',['bind:change',24,'payChannel',1,'payWay',2],[],e,s,gg)
_(e4M,c0M)
var hAN=_mz(z,'submit-voucher',['bind:ontap',27,'flag',1,'hidden',2,'typeTitle',3,'validate',4,'voucher',5],[],e,s,gg)
_(e4M,hAN)
_(t3M,e4M)
var oBN=_mz(z,'submit-btn',['bind:submit',33,'hasStudentTicket',1,'hasTicket',2,'isPayFirst',3,'payDetail',4,'payPrice',5,'studentHighPriceTip',6,'voucherPrice',7],[],e,s,gg)
_(t3M,oBN)
_(r,t3M)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_64";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_64();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-submit/index.wxml'] = [$gwx97_XC_64, './train/pages/grab-submit/index.wxml'];else __wxAppCode__['train/pages/grab-submit/index.wxml'] = $gwx97_XC_64( './train/pages/grab-submit/index.wxml' );
	;__wxRoute = "train/pages/grab-submit/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/grab-submit/index.js";define("train/pages/grab-submit/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/toConsumableArray");require("../../../@babel/runtime/helpers/Arrayincludes");var r,n,i=require("../../../@babel/runtime/helpers/regeneratorRuntime"),s=require("../../../@babel/runtime/helpers/asyncToGenerator"),c=e(require("../../../npm/date-fns/format/index.js")),o=require("./xproduct"),d=e(require("../../npm/@hfe/utils/lib/check.js")),u=require("./api"),p=require("../../common/navigate"),l=e(require("../../common/lx")),f=require("./utils"),h=require("../../common/types"),m=require("../../common/pay"),y=require("../../common/withhold-sign"),v=e(require("../../utils/owlPage")),g=e(require("../../common/storage")),P=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),_=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,k=[1,2,4];(0,v.default)(Object.assign({behaviors:[],data:{ticketInfo:{fromStationName:"--",toStationName:"--"},maxTicketPrice:0,ticketDates:[],account12306:"",selectedPassengers:[],phone:"",speedUpPackLevels:[],speedUpLevel:{},speedUpPackItems:[],speedUpPackConfig:{},speedUpPackPrice:0,speedTraceInfo:{},matchedXProductList:[],xProductGiftLevels:[],vouchers:[],voucher:{},voucherFlag:0,voucherType:{},payChannel:[],payWay:{},order:{},ticketsPrice:0,isStudent:!1,hasStudentTicket:!1,studentChildrenTips:{},isNotStudentDiscountSeat:!1},noop:function(){},calcPayPrice:function(){var e=this.data,t=(e.maxTicketPrice,e.payWay),a=void 0===t?{}:t,r=e.selectedPassengers,n=void 0===r?[]:r,i=e.speedUpPackPrice,s=void 0===i?0:i,c=e.ticketsPrice,o=e.voucher,d=void 0===o?{}:o;if(0===n.length)return 0;var u=c;return 2===a.type&&(u+=s,d.value&&d.minMoney<=100*c&&(u-=d.value_f)),u>0?u:0},calcPayDetail:function(){var e=this.data,t=e.maxTicketPrice,a=void 0===t?0:t,r=e.selectedPassengers,n=void 0===r?[]:r,i=e.speedUpPackPrice,s=void 0===i?0:i,c=e.voucher,o=void 0===c?{}:c,d=e.voucherType,u=void 0===d?{}:d,p=[{label:"最高票价",text:"¥".concat(a,"×").concat(n.length,"张")}],l=a*n.length;return s&&p.push({label:"加速礼包",text:"¥".concat(s)}),o.value_f&&o.minMoney<=l&&p.push({label:u.typeTitle||"优惠",text:"-¥".concat(o.value_f,"×1张")}),p},resolveSelectedVoucher:function(e,t,a,r){r=r||[];var n={};n.voucherFlag=e,n.voucherType=t,n.vouchers=r;var i={};return(i=r.length&&2!==e?1===e?r.find((function(e){return e.code=a.code}))||{}:r.find((function(e){return 0===e.expired&&0===e.used&&1===e.promotionType&&Boolean(e.optimal)}))||{}:{}).value&&Object.assign(i,{value_f:Math.round(i.value)/100,minMoney_f:(i.minMoney/100).toFixed(2)}),n.voucher=i,n},initPageData:(n=s(i().mark((function e(){var t,a,r,n,s,c,d,p;return i().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,P.showLoading({mask:!0}),t={},a=this.data.ticketInfo,e.next=6,(0,u.fetchSubmitInfo)({fromStationTelecode:a.fromStationTelecode,toStationTelecode:a.toStationTelecode,startDates:a.startDates||[],optionalDates:a.optionalDates||[],trainCodes:a.trainCodes||[],seatType:a.seatType||[],traceId:a.traceId||""});case 6:return r=e.sent,n=this.data,r.account12306!==n.account12306&&(t.selectedPassengers=[]),t.account12306=r.account12306,t.payChannel=r.payChannel.data.filter((function(e){return k.includes(e.type)})),t.payWay=n.payWay.type&&n.payWay||t.payChannel[0],t.phone=n.phone||r.mobilePhoneNumber,t.speedUpPackLevels=r.speedUpPackLevels&&r.speedUpPackLevels.data||[],t.speedUpLevel=t.speedUpPackLevels[0]||{},t.speedUpPackItems=r.speedUpPackItems.map((function(e){return Object.assign({},e,{__isSelected:!1})})),t.speedUpPackConfig=r.speedUpPackConfig,t.speedUpPackPrice=0,t.speedTraceInfo=r.speedTraceInfo||{},t.typeList=r.typeList||[],t.xProductGiftLevels=r.xProductGiftLevels||[],t.studentChildrenTips=r.studentChildrenTips,s=n.speedUpPackItems.filter((function(e){return e.__isSelected})).reduce((function(e,t){return e+t.packNum}),0)||0,t.matchedXProductList=(0,o.getXProductList)(s*t.speedUpPackConfig.unitPrice,t.xProductGiftLevels),t.speedUpPackLevels&&t.speedTraceInfo?t.speedUpLevel=t.speedUpPackLevels.find((function(e){var a=t.speedTraceInfo&&t.speedTraceInfo.speedUpPackageNum||0;return a>=e.begin&&a<=e.end})):t.speedUpLevel={},e.next=27,(0,u.fetchVouchers)({grab:!0});case 27:c=e.sent,Object.assign(t,this.resolveSelectedVoucher(this.data.voucherFlag,this.data.voucherType,this.data.voucher,c)),this.setData(t),d=this.calcPayDetail(),p=this.calcPayPrice(),this.setData({payDetail:d,payPrice:p}),P.hideLoading(),e.next=40;break;case 36:e.prev=36,e.t0=e.catch(0),console.log(e.t0),P.hideLoading();case 40:case"end":return e.stop()}}),e,this,[[0,36]])}))),function(){return n.apply(this,arguments)}),getSubmitOrderBody:function(){var e=this.data,t=e.selectedPassengers,a=e.ticketInfo,r=e.ticketsPrice,n=e.maxTicketPrice,i=e.account12306,s=e.phone,o=e.payWay,d=e.speedUpLevel,u=e.speedUpPackItems,p=e.voucher,l=e.matchedXProductList,f=e.speedTraceInfo,h=void 0===f?{}:f,m=2===o.type,y=a.trainCodes||[],v=(a.seatType||[]).sort((function(e,t){return t.seatPrice-e.seatPrice}))[0]||{},g=y.find((function(e){return(e.seats||[]).find((function(e){return e.seatPrice===v.seatPrice}))}))||{},P=[],_=d.begin||0;if(h.traceId&&_===h.speedUpPackageNum)_=0,P=[];else{var k=u.filter((function(e){return e.__isSelected})).reduce((function(e,t){return e+t.packNum}),0);_=Math.max(0,_-k),P=u.filter((function(e){return e.__isSelected})).map((function(e){return e.packItemId}))}return{from_station_telecode:a.fromStationTelecode,to_station_telecode:a.toStationTelecode,start_dates:(a.startDates||[]).map((function(e){return(0,c.default)(e,"YYYYMMDD")})),optionalDates:(a.optionalDates||[]).map((function(e){return(0,c.default)(e,"YYYYMMDD")})),seat_type:(a.seatType||[]).map((function(e){return e.seatTypeName})),train_codes:y.map((function(e){return{sale_time:e.saleTime,control_day:e.controlDay,start_time:e.startTime,train_code:e.trainCode,from_station_name:e.fromStationName,to_station_name:e.toStationName,from_station_telecode:e.fromStationTelecode,to_station_telecode:e.toStationTelecode}})),high_price_seat_type:v.seatTypeName,high_price_train_code:g.trainCode,booking_ticket_price:n,booking_total_price:r,mobile_phone_number:s,user_name_12306:i,is_pay_first:m,passengers:t,speed_up_pack_num:m?_:0,speed_up_pack_item_ids:m?P:[],qorder_id:0,enter_type:"adult",promotionInfo:m&&p.code&&p.minMoney<=100*r?{activeIds:[p.code],is_promotion:!0}:{},type:"meituan",xProductList:l.map((function(e){return{id:e.id,type:e.type,price:e.sale_price_fen,rule_id:e.rule_id}})),vipSpeedUpPackNum:h&&h.speedUpPackageNum||0,traceId:h&&h.traceId||"",payChannelId:o.type}},doSubmitOrder:function(){var e=this;return s(i().mark((function t(){var r,n,s,c,o,f,h,v,g,_,k,b,S,T,I,x,D,U,L,C,q,w,N,O,M,W,j,E;return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=e.data,n=r.payWay,s=void 0===n?{}:n,c=r.selectedPassengers,o=void 0===c?[]:c,f=r.phone,h=void 0===f?"":f,v=r.order,(void 0===v?{}:v).orderId){t.next=39;break}if(g=function(e){return P.showToast({title:e,duration:2e3,icon:"none"})},o.length){t.next=6;break}return g("请选择乘车人"),t.abrupt("return");case 6:if(!((_=o.length)>5)){t.next=10;break}return g("每张订单最多可购买".concat(5,"张票，超过").concat(_,"张请分开多张订单购买")),t.abrupt("return");case 10:if((k=h.trim()).length){t.next=14;break}return g("请输入联系人电话"),t.abrupt("return");case 14:if((0,d.default)(k,"phone")){t.next=17;break}return g("请输入正确的手机号码"),t.abrupt("return");case 17:if(4!==s.type){t.next=23;break}return t.next=20,(0,y.wxSignWithhold)({isNeedSign:!0});case 20:if((b=t.sent)&&"SUCCESS"===b.status){t.next=23;break}return t.abrupt("return");case 23:if(!e.data.ticketInfo){t.next=32;break}if(S=e.data.ticketInfo||{},T=S.optionalDates,I=void 0===T?[]:T,x=S.startDates,D=void 0===x?[]:x,U=S.trainCodes,L=void 0===U?[]:U,C=(new Date).getTime(),I.length||!D.length||!L.length){t.next=32;break}if(!(q=L.filter((function(e){var t="".concat(D[0].replace(/\-/g,"/")," ").concat(e.startTime,":00");return new Date(t).getTime()-C<15e5})).map((function(e){return e.trainCode}))).length){t.next=32;break}return P.showModal({title:"温馨提示",content:"您选择的".concat(a(new Set(q)).join("、"),"车次距离发车时间已不足25分钟，网上购票已关闭，请更换其他车次重新下单。"),showCancel:!1,confirmText:"好的",success:function(){return P.navigateBack()}}),t.abrupt("return");case 32:return t.next=34,(0,u.submitGrabTicketTask)(e.getSubmitOrderBody());case 34:w=t.sent,e.setData({order:w}),N={custom:{qorder_id:"q_"+(w.qorderId||""),sub_business_line:"抢票"}},O=w.isPayFirst?"b_rpn05qsx":"b_a03bam5r",l.default.order(O,w.orderId,N);case 39:if(t.prev=39,M=e.data.order,W=M.orderId,j=M.qorderId,2!==e.data.payWay.type){t.next=48;break}return t.next=44,(0,m.PayForGrabTicket)(W);case 44:E=t.sent,j&&(0,p.goToPageGrabOrderStatus)({qorderId:j,pagesource:E?"paySuccess":"payFail"},!0),t.next=49;break;case 48:j&&(0,p.goToPageGrabOrderStatus)({qorderId:j,pagesource:"submitOrder"},!0);case 49:t.next=54;break;case 51:t.prev=51,t.t0=t.catch(39),console.log(t.t0);case 54:case"end":return t.stop()}}),t,null,[[39,51]])})))()},handlePassengerSelect:function(e){var t=e.detail.selectedPassengers,a=this.data.maxTicketPrice,r=!1;t.forEach((function(e){"2"===e.passenger_type&&(r=!0)})),this.setData({selectedPassengers:t,ticketsPrice:t.length*a||0,hasStudentTicket:r}),this.setData({payPrice:this.calcPayPrice(),payDetail:this.calcPayDetail()})},handlePhoneInput:function(e){var t=e.detail.value;this.setData({phone:t})},handleSpeedUpLevelChange:function(e){var t=e.detail,r=t.speedUpLevel,n=void 0===r?{}:r,i=t.price,s=void 0===i?0:i,c=t.speedUpPackItems,o=this.data,d=o.speedUpPackLevels,u=o.speedUpPackItems,p=d.find((function(e){return e.begin===n.begin&&e.end===n.end}))||{};u.forEach((function(e){var t=c.find((function(t){return t.packItemId===e.packItemId}))||{};e.__isSelected=Boolean(t.__isSelected)})),this.setData({speedUpLevel:p,speedUpPackItems:a(u),speedUpPackPrice:s}),this.setData({payPrice:this.calcPayPrice(),payDetail:this.calcPayDetail()})},handlePayWayChange:function(e){var t=e.detail.payWay,a=void 0===t?{}:t,r=this.data.payChannel.find((function(e){return e.type===a.type}))||{};this.setData({payWay:r}),this.setData({payPrice:this.calcPayPrice()})},handleLogin:function(e){var t=e.detail.account12306;this.setData({account12306:t})},handleVoucherTap:function(){var e=this;return s(i().mark((function t(){var a,r,n,s,c,o,d,u;return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data.selectedPassengers.map((function(e){return{is12306AccountOwner:"1"===e.isUserSelf,passengerIdNo:e.passenger_id_no.substr(-4,3),passengerIdTypeCode:e.passenger_id_type_code,passengerIdTypeName:e.passenger_id_type_name,passengerName:e.passenger_name,passengerType:e.passenger_type,passengerTypeName:e.passenger_type_name}})),r={account12306:e.data.account12306,fromStationCode:e.data.ticketInfo.fromStationTelecode,toStationCode:e.data.ticketInfo.toStationTelecode,ticketPrice:e.data.ticketsPrice,grab:!0,paper:!1,student:!1,passengerInfoList:a},l.default.moduleClick("b_en3q8jm9"),n=e.data.voucher&&e.data.voucher.code||"",t.next=6,(0,p.selectVoucher)({code:n,params:r});case 6:s=t.sent,o=(c=s||{}).flag,d=c.type,u=c.voucher,e.setData(e.resolveSelectedVoucher(o,d,u,e.data.vouchers)),e.setData({payPrice:e.calcPayPrice(),payDetail:e.calcPayDetail()});case 10:case"end":return t.stop()}}),t)})))()},handleSubmit:function(){this.doSubmitOrder()},onLoad:function(e){P.removeStorageSync(h.STORE.SELECTED_VOUCHER),P.hideShareMenu();var a=P.getStorageSync("/train/account12306")||"",r=e.q||"{}",n=function(){try{return JSON.parse(r)}catch(e){return{}}}(),i=!0;n&&n.seatType&&n.seatType.length>0&&n.seatType.map((function(e){e&&e.supportStudent&&(i=!1)})),this.setData({account12306:a,selectedPassengers:[],ticketInfo:t(t({},n),{},{trainCodes:Array.from(new Set(n.trainCodes||[]).values())}),maxTicketPrice:(0,f.getMaxTicketPrice)(n.seatType),ticketDates:(n.startDates||[]).concat(n.optionalDates||[]).sort().map((function(e){return(0,c.default)(e,"M月DD日")})),isStudent:n.isStudent,isNotStudentDiscountSeat:i})},onShow:(r=s(i().mark((function e(){var t;return i().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return l.default.pageView("c_hptg8fwm"),e.next=3,this.initPageData();case 3:if(t=P.getStorageSync("NEED_WITHHOLD_SIGN")||0,P.removeStorageSync("NEED_WITHHOLD_SIGN"),2!==t){e.next=11;break}return e.next=8,this.doSubmitOrder();case 8:(0,p.goToPageGrabOrderStatus)({qorderId:this.data.order.qorderId,pagesource:"submitOrder"},!0),e.next=12;break;case 11:1===t&&P.showToast({title:"享受代扣需先签署代扣协议",duration:2e3,icon:"none"});case 12:case"end":return e.stop()}}),e,this)}))),function(){return r.apply(this,arguments)}),onUnload:function(){var e=this.data,t=e.account12306,a=e.order;P.removeStorageSync("/train/pageSubmit/cachePassenger"),t&&g.default.set("/train/account12306",t),a&&a.qorderId||l.default.moduleClick("b_d4ng31xj")}},{}),_);
},{isPage:true,isComponent:true,currentFile:'train/pages/grab-submit/index.js'});require("train/pages/grab-submit/index.js");$gwx97_XC_65=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_65 || [];
function gz$gwx97_XC_65_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_65_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_65_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_65_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_65_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_65_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_65=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_65=true;
var x=['./train/pages/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_65_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_65";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_65();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/index/index.wxml'] = [$gwx97_XC_65, './train/pages/index/index.wxml'];else __wxAppCode__['train/pages/index/index.wxml'] = $gwx97_XC_65( './train/pages/index/index.wxml' );
	;__wxRoute = "train/pages/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/index/index.js";define("train/pages/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0});(0,require("../../../npm/@mtfe/archer/dist/es6/index.js").page)({data:{},onLoad:function(){e.redirectTo({url:"/traffic-home/pages/index/index"})}});
},{isPage:true,isComponent:true,currentFile:'train/pages/index/index.js'});require("train/pages/index/index.js");$gwx97_XC_66=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_66 || [];
function gz$gwx97_XC_66_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_66_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_66_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_66_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_66_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_66_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_66=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_66=true;
var x=['./train/pages/license-12306/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_66_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_66";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_66();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/license-12306/index.wxml'] = [$gwx97_XC_66, './train/pages/license-12306/index.wxml'];else __wxAppCode__['train/pages/license-12306/index.wxml'] = $gwx97_XC_66( './train/pages/license-12306/index.wxml' );
	;__wxRoute = "train/pages/license-12306/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/license-12306/index.js";define("train/pages/license-12306/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../utils/owlPage")),t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),r=require("../../../npm/@mtfe/archer/dist/es6/index.js").page;(0,e.default)({data:{listText:["1.因全国各铁路局随时会调整车次、票价、坐席等信息，本平台显示的车次、票价、座席信息仅供参考，最终以实际购买的票面信息为准，票价多退少不补原则。","2.由于全国各铁路局对或火车票售票的不同规定与要求，本平台无法承担支付后百分百出票成功。","3.本平台不是火车票委托预订合同的权利义务主体，不介入用户同服务方或12306之间的购票纠纷，但本平台将提供一切协助，保护用户的合法权益。","4.本平台暂不提供改签服务。退票服务必须满足未取纸质票且在发车前40分钟内在线发起退票申请，超出此服务范围产生的损失用户自行承担。","5.用户账号、密码安全性：用户本人具有对用户名和密码保密的义务，并对该用户名和密码下发生所有的活动负责。请您根据服务要求，提供准确的个人信息，并确保您个人信息同本平台信息保持一致，因您提供信息不真实或个人随意更改而导致的问题，由您个人自行承担相应的后果。如因您个人修改了用户名或密码而导致退票无法正常进行的损失将由用户自行承担。","6.用户隐私制度：本平台尊重并保护用户个人隐私权，您使用或注册的用户名、邮箱、地址等涉及个人资料的部分。非经您个人许可或依据相关法律、法规的强制性规定，本平台不会主动泄露给第三方。","7.用户了解并同意，为了更好的为您提供火车票代购服务，一旦您选择12306购票服务，您同意将您的12306账号和密码授权给本平台，允许本平台使用您的12306账户和密码登录，并完成火车票预订及其相关退票等操作。对于您的隐私信息及相关交易信息，本平台会严格按照平台隐私政策进行保护。"],safeAreaHeight:20},onLoad:function(){t.hideShareMenu()},onShow:function(){try{var e=t.getSystemInfoSync(),r=e.screenHeight,a=e.safeArea.bottom;this.setData({safeAreaHeight:r-a||20})}catch(e){console.error(e)}}},r);
},{isPage:true,isComponent:true,currentFile:'train/pages/license-12306/index.js'});require("train/pages/license-12306/index.js");$gwx97_XC_67=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_67 || [];
function gz$gwx97_XC_67_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_67_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_67_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_67_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'listText']])
Z([3,'index'])
Z([3,'license-withhold-item'])
Z([[6],[[7],[3,'item']],[3,'normalText']])
Z([[6],[[7],[3,'item']],[3,'boldTextBack']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_67_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_67_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_67=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_67=true;
var x=['./train/pages/license-withhold/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_67_1()
var aFN=_v()
_(r,aFN)
var tGN=function(bIN,eHN,oJN,gg){
var oLN=_n('view')
_rz(z,oLN,'class',2,bIN,eHN,gg)
var fMN=_v()
_(oLN,fMN)
if(_oz(z,3,bIN,eHN,gg)){fMN.wxVkey=1
}
var cNN=_v()
_(oLN,cNN)
if(_oz(z,4,bIN,eHN,gg)){cNN.wxVkey=1
}
fMN.wxXCkey=1
cNN.wxXCkey=1
_(oJN,oLN)
return oJN
}
aFN.wxXCkey=2
_2z(z,0,tGN,e,s,gg,aFN,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_67";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_67();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/license-withhold/index.wxml'] = [$gwx97_XC_67, './train/pages/license-withhold/index.wxml'];else __wxAppCode__['train/pages/license-withhold/index.wxml'] = $gwx97_XC_67( './train/pages/license-withhold/index.wxml' );
	;__wxRoute = "train/pages/license-withhold/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/license-withhold/index.js";define("train/pages/license-withhold/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../utils/owlPage")),t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),a=require("../../../npm/@mtfe/archer/dist/es6/index.js").page;(0,e.default)({data:{listText:[{normalText:"本确认书由您向北京我遥我控科技有限公司（下称“商户”）以及北京钱袋宝支付技术有限公司（下称“钱袋宝”）出具，具有授权之法律效力。",boldTextLine:!1,boldTextBack:"请您务必审慎阅读、充分理解本确认书各条款内容，特别是免除或者限制责任的条款，前述条款可能以加粗字体显示，请您重点阅读。除非您已阅读并接受本确认书所有条款，否则您无权使用自动扣款服务（下称“本服务”）。您同意本确认书即视为您已同意使用本服务，并自愿承担由此导致的一切法律后果。如您有任何疑问，请您垂询钱袋宝客服：95172 /10100011。"},{normalText:"自动扣款服务，指您确认并授权商户向钱袋宝发送交易指令进行扣款，钱袋宝即可在不验证您的支付密码、短信动态码等信息的情况下，直接从您名下钱袋宝账户或您与钱袋宝绑定的银行卡（下称“账户”）或您选择的其他扣款渠道（下称“扣款渠道”）中扣划指定款项至商户指定账户。"},{normalText:"钱袋宝会在您首次使用本服务时，请您进行身份验证（即输入支付密码或进行其他生物识别验证），您进行验证后即视为您授权钱袋宝可依据商户发出的交易指令从您的账户或扣款渠道中扣划商户指定的款项至商户指定账户，且钱袋宝后续再扣款时，将无需再验证您的账户密码、短信动态码等信息。"},{normalText:"您在使用本服务期间，可以使用的其他扣款渠道，包括不限于美团卡、买单等。"},{boldTextLine:!1,boldTextBack:"在任何情况下，只要商户向钱袋宝发出支付指令，您确认并不可撤销的授权钱袋宝就可按照该指令从您名下钱袋宝实际提供的扣款渠道或您选定的扣款通道中进行资金扣划，钱袋宝对商户的支付指令的正确性、合法性、完整性、真实性不承担任何法律责任，相关法律责任由您和商户自行承担。"},{normalText:"",boldTextLine:!1,boldTextBack:"您应保证您的账户或您选择的扣款渠道中拥有足够的资金进行付款，否则因资金不足导致无法及时扣款或扣款错误、失败所产生的一切责任由您自行承担。因不可归责于钱袋宝的事由，导致的不能及时划付款项、划账错误等责任与钱袋宝无关。"},{normalText:"您确认本授权确认书是您向钱袋宝、商户做出的单方承诺，效力具有独立性，不因您与商户合同约定的任何条款无效而失效。"},{normalText:"以上授权期限为您作出本授权承诺之日起至您人停止使用本服务之日止。"},{normalText:"",boldTextLine:!1,boldTextBack:"若您与商户、钱袋宝发生任何纠纷或争议，首先应友好协商解决；协商不成的，您同意将纠纷或争议提交钱袋宝所在地有管辖权的人民法院管辖。本确认书的成立、生效、履行、解释及纠纷解决，适用中国人民共和国大陆地区法律（不包括冲突法）。"},{normalText:"",boldTextLine:!1,boldTextBack:"您确认已知悉本授权确认书所有内容（特别是加粗字体内容）的意义以及由此产生的法律效力，自愿作出上述授权且是您本人真实的意思表示，您同意承担由此带来的一切法律后果。"},{normalText:"",boldTextLine:!1,boldTextBack:"特此声明！"}]},onLoad:function(){t.hideShareMenu()},onShow:function(){}},a);
},{isPage:true,isComponent:true,currentFile:'train/pages/license-withhold/index.js'});require("train/pages/license-withhold/index.js");$gwx97_XC_68=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_68 || [];
function gz$gwx97_XC_68_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_68_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_68_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_68_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'list '],[[2,'?:'],[[6],[[7],[3,'tipsInfo']],[3,'desc']],[1,'list-mt'],[1,'']]])
Z([[7],[3,'isLoaded']])
Z([3,'#FFF0F0'])
Z([3,'#B8605F'])
Z([[6],[[7],[3,'tipsInfo']],[3,'desc']])
Z([3,'idx'])
Z([3,'traincode'])
Z([[7],[3,'traincodes']])
Z([3,'unique'])
Z([3,'clickTrainCodeHandler'])
Z([3,'list-item'])
Z([[7],[3,'idx']])
Z([3,'ticket-station'])
Z([3,'list-arrow-image'])
Z([3,'https://p0.meituan.net/travelcube/4e165dcb95b639a2d983313d1cdb56c6156.png@108w_6h_80q'])
Z([3,'ticket-right'])
Z([[6],[[6],[[7],[3,'traincode']],[3,'show']],[3,'isMoney']])
Z([[6],[[6],[[7],[3,'traincode']],[3,'show']],[3,'discountText']])
Z([[2,'&&'],[[6],[[6],[[7],[3,'traincode']],[3,'show']],[3,'isShowSeat']],[[2,'!=='],[[6],[[6],[[7],[3,'traincode']],[3,'status']],[3,'code']],[1,1]]])
Z([3,'sidx'])
Z([3,'seat'])
Z([[6],[[7],[3,'traincode']],[3,'seats']])
Z(z[8])
Z([[2,'&&'],[[2,'<'],[[7],[3,'sidx']],[1,4]],[[2,'!=='],[[6],[[6],[[7],[3,'traincode']],[3,'status']],[3,'code']],[1,1]]])
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'seat']],[3,'seat_type_name_show']],[1,'无座']],[[2,'>='],[[6],[[7],[3,'seat']],[3,'seat_yupiao']],[[7],[3,'yupiaoThreshold']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'seat']],[3,'seat_type_name_show']],[1,'无座']],[[2,'<'],[[6],[[7],[3,'seat']],[3,'seat_yupiao']],[[7],[3,'yupiaoThreshold']]]],[[2,'>'],[[6],[[7],[3,'seat']],[3,'seat_yupiao']],[1,0]]])
Z([[2,'&&'],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'seat']],[3,'seat_type_name_show']],[1,'无座']],[[2,'<'],[[6],[[7],[3,'seat']],[3,'seat_yupiao']],[[7],[3,'yupiaoThreshold']]]],[[2,'<='],[[6],[[7],[3,'seat']],[3,'seat_yupiao']],[1,0]]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'seat']],[3,'seat_type_name_show']],[1,'无座']],[[2,'==='],[[6],[[7],[3,'seat']],[3,'seat_yupiao']],[1,0]]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'seat']],[3,'seat_type_name_show']],[1,'无座']],[[2,'>'],[[6],[[7],[3,'seat']],[3,'seat_yupiao']],[1,0]]])
Z([[2,'||'],[[2,'==='],[[6],[[6],[[7],[3,'traincode']],[3,'status']],[3,'code']],[1,1]],[[2,'==='],[[6],[[6],[[7],[3,'traincode']],[3,'status']],[3,'code']],[1,2]]])
Z([[2,'==='],[[7],[3,'qiangpiaoStatus']],[1,true]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_68_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_68_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_68=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_68=true;
var x=['./train/pages/list/components/list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_68_1()
var oPN=_mz(z,'view',['class',0,'hidden',1],[],e,s,gg)
var cQN=_mz(z,'t-tips',['backgroundColor',2,'color',1,'content',2],[],e,s,gg)
_(oPN,cQN)
var oRN=_v()
_(oPN,oRN)
var lSN=function(tUN,aTN,eVN,gg){
var oXN=_mz(z,'view',['bindtap',9,'class',1,'data-index',2],[],tUN,aTN,gg)
var oZN=_n('view')
_rz(z,oZN,'class',12,tUN,aTN,gg)
var f1N=_mz(z,'image',['class',13,'src',1],[],tUN,aTN,gg)
_(oZN,f1N)
var c2N=_n('view')
_rz(z,c2N,'class',15,tUN,aTN,gg)
var h3N=_v()
_(c2N,h3N)
if(_oz(z,16,tUN,aTN,gg)){h3N.wxVkey=1
}
var o4N=_v()
_(c2N,o4N)
if(_oz(z,17,tUN,aTN,gg)){o4N.wxVkey=1
}
h3N.wxXCkey=1
o4N.wxXCkey=1
_(oZN,c2N)
_(oXN,oZN)
var xYN=_v()
_(oXN,xYN)
if(_oz(z,18,tUN,aTN,gg)){xYN.wxVkey=1
var c5N=_v()
_(xYN,c5N)
var o6N=function(a8N,l7N,t9N,gg){
var bAO=_v()
_(t9N,bAO)
if(_oz(z,23,a8N,l7N,gg)){bAO.wxVkey=1
var oBO=_n('text')
var xCO=_v()
_(oBO,xCO)
if(_oz(z,24,a8N,l7N,gg)){xCO.wxVkey=1
}
var oDO=_v()
_(oBO,oDO)
if(_oz(z,25,a8N,l7N,gg)){oDO.wxVkey=1
}
var fEO=_v()
_(oBO,fEO)
if(_oz(z,26,a8N,l7N,gg)){fEO.wxVkey=1
}
var cFO=_v()
_(oBO,cFO)
if(_oz(z,27,a8N,l7N,gg)){cFO.wxVkey=1
}
var hGO=_v()
_(oBO,hGO)
if(_oz(z,28,a8N,l7N,gg)){hGO.wxVkey=1
}
xCO.wxXCkey=1
oDO.wxXCkey=1
fEO.wxXCkey=1
cFO.wxXCkey=1
hGO.wxXCkey=1
_(bAO,oBO)
}
bAO.wxXCkey=1
return t9N
}
c5N.wxXCkey=2
_2z(z,21,o6N,tUN,aTN,gg,c5N,'seat','sidx','unique')
}
else if(_oz(z,29,tUN,aTN,gg)){xYN.wxVkey=2
var oHO=_v()
_(xYN,oHO)
if(_oz(z,30,tUN,aTN,gg)){oHO.wxVkey=1
}
oHO.wxXCkey=1
}
xYN.wxXCkey=1
_(eVN,oXN)
return eVN
}
oRN.wxXCkey=4
_2z(z,7,lSN,e,s,gg,oRN,'traincode','idx','unique')
_(r,oPN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_68";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_68();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/list/components/list/index.wxml'] = [$gwx97_XC_68, './train/pages/list/components/list/index.wxml'];else __wxAppCode__['train/pages/list/components/list/index.wxml'] = $gwx97_XC_68( './train/pages/list/components/list/index.wxml' );
	;__wxRoute = "train/pages/list/components/list/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/list/components/list/index.js";define("train/pages/list/components/list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{traincodes:{type:Array,value:[]},screen:{type:Object,value:{}},isLoaded:{type:Boolean,value:!0},qiangpiaoStatus:{type:Boolean,value:!1},tipsInfo:{type:Object,value:{}},yupiaoThreshold:{type:Number,value:20}},data:{},methods:{clickTrainCodeHandler:function(e){this.triggerEvent("clickTrainCodeHandler",e.currentTarget.dataset)}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/list/components/list/index.js'});require("train/pages/list/components/list/index.js");$gwx97_XC_69=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_69 || [];
function gz$gwx97_XC_69_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_69_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_69_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_69_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'no-data-image'])
Z([3,'http://p1.meituan.net/codeman/38749faa8cd71e7849f05893812f48d523347.jpg'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_69_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_69_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_69=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_69=true;
var x=['./train/pages/list/components/no-data/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_69_1()
var oJO=_mz(z,'image',['class',0,'src',1],[],e,s,gg)
_(r,oJO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_69";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_69();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/list/components/no-data/index.wxml'] = [$gwx97_XC_69, './train/pages/list/components/no-data/index.wxml'];else __wxAppCode__['train/pages/list/components/no-data/index.wxml'] = $gwx97_XC_69( './train/pages/list/components/no-data/index.wxml' );
	;__wxRoute = "train/pages/list/components/no-data/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/list/components/no-data/index.js";define("train/pages/list/components/no-data/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{noDataTime:{type:Number,value:3},currentSearch:{type:Object,value:{}}},data:{},methods:{backToIndexHandler:function(){this.triggerEvent("backToIndexHandler")}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/list/components/no-data/index.js'});require("train/pages/list/components/no-data/index.js");$gwx97_XC_70=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_70 || [];
function gz$gwx97_XC_70_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_70_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_70_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_70_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_70_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_70_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_70=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_70=true;
var x=['./train/pages/list/components/screen-select/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_70_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_70";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_70();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/list/components/screen-select/index.wxml'] = [$gwx97_XC_70, './train/pages/list/components/screen-select/index.wxml'];else __wxAppCode__['train/pages/list/components/screen-select/index.wxml'] = $gwx97_XC_70( './train/pages/list/components/screen-select/index.wxml' );
	;__wxRoute = "train/pages/list/components/screen-select/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/list/components/screen-select/index.js";define("train/pages/list/components/screen-select/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{screen:{type:Object,value:{}}},data:{},methods:{resetFilterHandler:function(){this.triggerEvent("resetFilterHandler")},confirmFilterHandler:function(){this.triggerEvent("confirmFilterHandler")},selectFilterHandler:function(e){this.triggerEvent("selectFilterHandler",e.currentTarget.dataset)},screenHandler:function(){this.triggerEvent("screenHandler")},catchtouchmove:function(){}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/list/components/screen-select/index.js'});require("train/pages/list/components/screen-select/index.js");$gwx97_XC_71=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_71 || [];
function gz$gwx97_XC_71_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_71_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_71_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_71_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'screen-type'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'screen']],[3,'sortType']],[1,0]],[[2,'==='],[[6],[[7],[3,'screen']],[3,'sortType']],[1,1]]])
Z([3,'selectStartHandler'])
Z([3,'screen-type-item-bg'])
Z([3,'screen-type-item'])
Z([3,'start-screen-image'])
Z([1,'https://p0.meituan.net/travelcube/ac74d03caa49685172cc5499da3cb403444.png'])
Z(z[5])
Z([1,'https://p0.meituan.net/travelcube/3edcbe5d7d0ad8c814916bb781a0f8c3632.png'])
Z(z[2])
Z([3,'screen-type-item-u'])
Z(z[5])
Z([1,'https://p0.meituan.net/travelcube/82aadc9bb7c6620cc8a10f641a6674ee649.png'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'screen']],[3,'sortType']],[1,2]],[[2,'==='],[[6],[[7],[3,'screen']],[3,'sortType']],[1,3]]])
Z([3,'selectTimeHandler'])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[5])
Z(z[8])
Z(z[14])
Z(z[10])
Z(z[5])
Z(z[12])
Z([[2,'>'],[[6],[[7],[3,'screen']],[3,'screenCount']],[1,0]])
Z([3,'screenHandler'])
Z(z[3])
Z(z[4])
Z([[2,'==='],[[6],[[7],[3,'screen']],[3,'screenCount']],[1,0]])
Z([3,'screen-screen-image'])
Z([1,'https://p0.meituan.net/travelcube/14e59770d25d4376b9f87097ff748747671.png'])
Z(z[26])
Z(z[10])
Z(z[29])
Z(z[30])
Z(z[31])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_71_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_71_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_71=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_71=true;
var x=['./train/pages/list/components/screen-type/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_71_1()
var tMO=_n('view')
_rz(z,tMO,'class',0,e,s,gg)
var eNO=_v()
_(tMO,eNO)
if(_oz(z,1,e,s,gg)){eNO.wxVkey=1
var xQO=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var oRO=_n('view')
_rz(z,oRO,'class',4,e,s,gg)
var fSO=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(oRO,fSO)
var cTO=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
_(oRO,cTO)
_(xQO,oRO)
_(eNO,xQO)
}
else{eNO.wxVkey=2
var hUO=_mz(z,'view',['bindtap',9,'class',1],[],e,s,gg)
var oVO=_mz(z,'image',['class',11,'src',1],[],e,s,gg)
_(hUO,oVO)
_(eNO,hUO)
}
var bOO=_v()
_(tMO,bOO)
if(_oz(z,13,e,s,gg)){bOO.wxVkey=1
var cWO=_mz(z,'view',['bindtap',14,'class',1],[],e,s,gg)
var oXO=_n('view')
_rz(z,oXO,'class',16,e,s,gg)
var lYO=_mz(z,'image',['class',17,'src',1],[],e,s,gg)
_(oXO,lYO)
var aZO=_mz(z,'image',['class',19,'src',1],[],e,s,gg)
_(oXO,aZO)
_(cWO,oXO)
_(bOO,cWO)
}
else{bOO.wxVkey=2
var t1O=_mz(z,'view',['bindtap',21,'class',1],[],e,s,gg)
var e2O=_mz(z,'image',['class',23,'src',1],[],e,s,gg)
_(t1O,e2O)
_(bOO,t1O)
}
var oPO=_v()
_(tMO,oPO)
if(_oz(z,25,e,s,gg)){oPO.wxVkey=1
var b3O=_mz(z,'view',['bindtap',26,'class',1],[],e,s,gg)
var o4O=_n('view')
_rz(z,o4O,'class',28,e,s,gg)
var x5O=_v()
_(o4O,x5O)
if(_oz(z,29,e,s,gg)){x5O.wxVkey=1
var o6O=_mz(z,'image',['class',30,'src',1],[],e,s,gg)
_(x5O,o6O)
}
else{x5O.wxVkey=2
}
x5O.wxXCkey=1
x5O.wxXCkey=3
_(b3O,o4O)
_(oPO,b3O)
}
else{oPO.wxVkey=2
var f7O=_mz(z,'view',['bindtap',32,'class',1],[],e,s,gg)
var c8O=_v()
_(f7O,c8O)
if(_oz(z,34,e,s,gg)){c8O.wxVkey=1
var h9O=_mz(z,'image',['class',35,'src',1],[],e,s,gg)
_(c8O,h9O)
}
else{c8O.wxVkey=2
}
c8O.wxXCkey=1
c8O.wxXCkey=3
_(oPO,f7O)
}
eNO.wxXCkey=1
eNO.wxXCkey=3
eNO.wxXCkey=3
bOO.wxXCkey=1
bOO.wxXCkey=3
bOO.wxXCkey=3
oPO.wxXCkey=1
oPO.wxXCkey=3
oPO.wxXCkey=3
_(r,tMO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_71";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_71();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/list/components/screen-type/index.wxml'] = [$gwx97_XC_71, './train/pages/list/components/screen-type/index.wxml'];else __wxAppCode__['train/pages/list/components/screen-type/index.wxml'] = $gwx97_XC_71( './train/pages/list/components/screen-type/index.wxml' );
	;__wxRoute = "train/pages/list/components/screen-type/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/list/components/screen-type/index.js";define("train/pages/list/components/screen-type/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{screen:{type:Object,value:{}}},data:{},methods:{selectStartHandler:function(){this.triggerEvent("selectStartHandler")},selectTimeHandler:function(){this.triggerEvent("selectTimeHandler")},screenHandler:function(){this.triggerEvent("screenHandler")},selectGCDHandler:function(){this.triggerEvent("selectGCDHandler")}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/list/components/screen-type/index.js'});require("train/pages/list/components/screen-type/index.js");$gwx97_XC_72=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_72 || [];
function gz$gwx97_XC_72_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_72_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_72_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_72_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'switch-date'])
Z([3,'datePreviewHandler'])
Z([a,[3,'switch-date-preview '],[[2,'?:'],[[7],[3,'isDisablePre']],[1,'switch-date-disable'],[1,'']]])
Z([3,'date-arrow'])
Z([[2,'?:'],[[7],[3,'isDisablePre']],[1,'https://p0.meituan.net/travelcube/578325c0a5b7992e537e30f63f6c9782251.png@12w_18h_80q'],[1,'https://p0.meituan.net/travelcube/8faae8898627cb75cf7e7063ecb7fb24237.png@12w_18h_80q']])
Z([3,'selectDateHanler'])
Z([3,'switch-date-content'])
Z([3,'calender-image'])
Z([3,'https://p1.meituan.net/travelcube/5ff62b41d88d70c125e13830bab5dfd3273.png@28w_28h_80q'])
Z([3,'dateNextHandler'])
Z([a,[3,'switch-date-next '],[[2,'?:'],[[7],[3,'isDisableNext']],[1,'switch-date-disable'],[1,'']]])
Z([3,'date-arrow date-arrow-next'])
Z([[2,'?:'],[[7],[3,'isDisableNext']],[1,'https://p0.meituan.net/travelcube/578325c0a5b7992e537e30f63f6c9782251.png@12w_18h_80q'],[1,'https://p0.meituan.net/travelcube/8faae8898627cb75cf7e7063ecb7fb24237.png@12w_18h_80q']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_72_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_72_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_72=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_72=true;
var x=['./train/pages/list/components/switch-date/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_72_1()
var cAP=_n('view')
_rz(z,cAP,'class',0,e,s,gg)
var oBP=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var lCP=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(oBP,lCP)
_(cAP,oBP)
var aDP=_mz(z,'view',['catchtap',5,'class',1],[],e,s,gg)
var tEP=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
_(aDP,tEP)
_(cAP,aDP)
var eFP=_mz(z,'view',['bindtap',9,'class',1],[],e,s,gg)
var bGP=_mz(z,'image',['class',11,'src',1],[],e,s,gg)
_(eFP,bGP)
_(cAP,eFP)
_(r,cAP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_72";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_72();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/list/components/switch-date/index.wxml'] = [$gwx97_XC_72, './train/pages/list/components/switch-date/index.wxml'];else __wxAppCode__['train/pages/list/components/switch-date/index.wxml'] = $gwx97_XC_72( './train/pages/list/components/switch-date/index.wxml' );
	;__wxRoute = "train/pages/list/components/switch-date/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/list/components/switch-date/index.js";define("train/pages/list/components/switch-date/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{day:{type:String,value:""},customTip:{type:String,value:""},customDay:{type:String,value:""},isDisablePre:{type:Boolean,value:!1},isDisableNext:{type:Boolean,value:!1}},data:{},methods:{datePreviewHandler:function(){this.triggerEvent("datePreviewHandler")},selectDateHanler:function(){this.triggerEvent("selectDateHanler")},dateNextHandler:function(){this.triggerEvent("dateNextHandler")}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/list/components/switch-date/index.js'});require("train/pages/list/components/switch-date/index.js");$gwx97_XC_73=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_73 || [];
function gz$gwx97_XC_73_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_73_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_73_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_73_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([3,'dateNextHandler'])
Z([3,'datePreviewHandler'])
Z([3,'selectDateHanler'])
Z([[6],[[6],[[7],[3,'currentDate']],[3,'startDate']],[3,'customDay']])
Z([[6],[[6],[[7],[3,'currentDate']],[3,'startDate']],[3,'customTip']])
Z([[6],[[6],[[7],[3,'currentDate']],[3,'startDate']],[3,'day']])
Z([[6],[[7],[3,'currentDate']],[3,'isDisablePre']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isFirstShowEmpty']],[[2,'!'],[[7],[3,'isLoaded']]]],[[2,'==='],[[6],[[7],[3,'traincodes']],[3,'length']],[1,0]]])
Z([3,'backToIndexHandler'])
Z([[7],[3,'currentSearch']])
Z([[7],[3,'noDataTime']])
Z([[2,'>'],[[6],[[7],[3,'traincodes']],[3,'length']],[1,0]])
Z([3,'clickTrainCodeHandler'])
Z([[7],[3,'isLoaded']])
Z([[7],[3,'qiangpiaoStatus']])
Z([[7],[3,'screen']])
Z([[7],[3,'tipsInfo']])
Z([[7],[3,'traincodes']])
Z([[7],[3,'yupiaoThreshold']])
Z(z[12])
Z([3,'screenHandler'])
Z([3,'selectGCDHandler'])
Z([3,'selectStartHandler'])
Z([3,'selectTimeHandler'])
Z(z[16])
Z([3,'confirmFilterHandler'])
Z([3,'resetFilterHandler'])
Z(z[21])
Z([3,'selectFilterHandler'])
Z(z[16])
Z(z[14])
Z([3,'zan-dialog'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_73_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_73_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_73=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_73=true;
var x=['./train/pages/list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_73_1()
var xIP=_n('view')
_rz(z,xIP,'class',0,e,s,gg)
var hMP=_mz(z,'switch-date',['bind:dateNextHandler',1,'bind:datePreviewHandler',1,'bind:selectDateHanler',2,'customDay',3,'customTip',4,'day',5,'isDisablePre',6],[],e,s,gg)
_(xIP,hMP)
var oJP=_v()
_(xIP,oJP)
if(_oz(z,8,e,s,gg)){oJP.wxVkey=1
var oNP=_mz(z,'no-data',['bind:backToIndexHandler',9,'currentSearch',1,'noDataTime',2],[],e,s,gg)
_(oJP,oNP)
}
var fKP=_v()
_(xIP,fKP)
if(_oz(z,12,e,s,gg)){fKP.wxVkey=1
var cOP=_mz(z,'list',['bind:clickTrainCodeHandler',13,'isLoaded',1,'qiangpiaoStatus',2,'screen',3,'tipsInfo',4,'traincodes',5,'yupiaoThreshold',6],[],e,s,gg)
_(fKP,cOP)
}
var cLP=_v()
_(xIP,cLP)
if(_oz(z,20,e,s,gg)){cLP.wxVkey=1
var oPP=_mz(z,'screen-type',['bind:screenHandler',21,'bind:selectGCDHandler',1,'bind:selectStartHandler',2,'bind:selectTimeHandler',3,'screen',4],[],e,s,gg)
_(cLP,oPP)
}
var lQP=_mz(z,'screen-select',['bind:confirmFilterHandler',26,'bind:resetFilterHandler',1,'bind:screenHandler',2,'bind:selectFilterHandler',3,'screen',4],[],e,s,gg)
_(xIP,lQP)
var aRP=_n('loading')
_rz(z,aRP,'isLoaded',31,e,s,gg)
_(xIP,aRP)
var tSP=_n('zan-dialog')
_rz(z,tSP,'id',32,e,s,gg)
_(xIP,tSP)
oJP.wxXCkey=1
oJP.wxXCkey=3
fKP.wxXCkey=1
fKP.wxXCkey=3
cLP.wxXCkey=1
cLP.wxXCkey=3
_(r,xIP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_73";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_73();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/list/index.wxml'] = [$gwx97_XC_73, './train/pages/list/index.wxml'];else __wxAppCode__['train/pages/list/index.wxml'] = $gwx97_XC_73( './train/pages/list/index.wxml' );
	;__wxRoute = "train/pages/list/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/list/index.js";define("train/pages/list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/slicedToArray"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=e(require("./list-api")),s=e(require("./list-filter")),i=e(require("../../common/switches")),o=e(require("../../common/utils")),c=e(require("../../common/storage")),d=e(require("./js/switch-date")),l=e(require("./js/list")),u=e(require("../../common/lx")),f=require("../../common/navigate"),h=e(require("../../utils/owlPage")),m=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),p=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,D=getApp(),_=null;(0,h.default)(Object.assign({data:{rawTraincodes:[],traincodes:[],hasGD:!1,isFirstShowEmpty:!0,isLoaded:!0,yupiaoThreshold:20,noDataTime:3,currentSearch:{},screen:{isShowScreen:!1,isScreen:!1,screenCount:0,isResetDisable:!0,filter:s.default.multiData,isGCD:!1,sortType:0},query:{},switchData:{},currentDate:{startDate:{}},isFromSearchPage:!1,isPageShow:!1,qiangpiaoStatus:!1,tipsInfo:{},isStudent:!1},getOptionSearchData:function(e){return r(t().mark((function r(){var s,i,o,c,d,l,u,f,h,m;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.scene){t.next=15;break}return t.prev=1,s=e.scene.split("*"),i=a(s,4),o=i[0],c=i[1],d=i[2],l=i[3],t.next=5,n.default.getStationNames([o,c]);case 5:return u=t.sent,f=a(u,2),h=f[0],m=f[1],t.abrupt("return",{from_station_telecode:o,to_station_telecode:c,start_date:d,train_type:l,from_station_name:h,to_station_name:m});case 12:return t.prev=12,t.t0=t.catch(1),t.abrupt("return",null);case 15:if(!(e&&e.from_station_name&&e.from_station_telecode&&e.to_station_name&&e.to_station_telecode&&e.start_date&&e.trainType)){t.next=17;break}return t.abrupt("return",{from_station_name:decodeURIComponent(e.from_station_name),from_station_telecode:e.from_station_telecode,to_station_name:decodeURIComponent(e.to_station_name),to_station_telecode:e.to_station_telecode,start_date:e.start_date,train_type:e.trainType});case 17:return t.abrupt("return",null);case 18:case"end":return t.stop()}}),r,null,[[1,12]])})))()},onLoad:function(e){var a=this;return r(t().mark((function r(){var n,s,d;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,a.getOptionSearchData(e);case 2:n=t.sent,s="true"===e.isStudent,d={},n?(c.default.set("date.train",{date:new Date(n.start_date).getTime(),dateStr:n.start_date,price:""}),c.default.set("/train/current-search",n),d=n):d=m.getStorageSync("/train/current-search")||{},a.setData({query:e,currentSearch:d,currentDate:{startDate:o.default.dateCustomFormat(d.start_date)},screen:Object.assign(a.data.screen,{isGCD:"1"===e.trainType}),isStudent:s}),m.setNavigationBarTitle({title:"".concat(d.from_station_name," ⇀ ").concat(d.to_station_name).concat(s?"(学生票)":"")}),i.default.get().then((function(t){a.setData({isFromSearchPage:"search"===e.pagefrom,switchData:t,qiangpiaoStatus:t.qiangpiao.qiangpiaoStatus,yupiaoThreshold:t.yupiaoThreshold>0?t.yupiaoThreshold:20}),a.initData(),a.initCurrentDate()})),u.default.pageView("c_nxoepf83");case 10:case"end":return t.stop()}}),r)})))()},onPullDownRefresh:function(){m.stopPullDownRefresh(),this.initData()},onShow:function(){this.data.isPageShow&&this.updateStartDate(),this.setData({isPageShow:!0})},onUnload:function(){_&&clearInterval(_)},initData:function(){var e=this,t=this.data.currentSearch,a={from_station_telecode:t.from_station_telecode,to_station_telecode:t.to_station_telecode,yupiaoThreshold:this.data.switchData.yupiaoThreshold,start_date:this.data.currentDate.startDate.customDay,isStudentBuying:!1,ci:1};return this.setData({isLoaded:!0}),n.default.getData(a,{qiangpiaoStatus:this.data.qiangpiaoStatus,isStudent:this.data.isStudent}).then((function(t){var a=t.traincodes,r=t.hasGD,n=t.stations,i=t.tipsInfo,o=m.getStorageSync("/train/current-search");if(o){var d=a&&a[0]&&a[0].trainDate;d&&(Object.assign(o,{start_date:d}),c.default.set("/train/current-search",o))}if(e.data.screen.filter[2].data=n,e.data.rawTraincodes=[].concat(a),e.data.screen.isGCD&&a.length>0){var l=!0;e.data.screen.isResetDisable=!1,0===s.default.sort(e.data).length?(1===a.length&&0===a[0].status.code&&e.data.isFromSearchPage||m.showToast({title:o.from_station_name+"到"+o.to_station_name+"没有高铁动车, 为您推荐普通车次。",icon:"none"}),l=!1):e.data.screen.isScreen=!0,l&&(e.setData({screen:Object.assign(e.data.screen,{isGCD:!1})}),e.selectGCDHandler())}var u=0;e.data.screen.filter.forEach((function(e){e.data.forEach((function(e){e.selected=e.tempSelected,e.selected&&u++}))})),e.setData({traincodes:s.default.sort(e.data),rawTraincodes:a,hasGD:r,isLoaded:!1,screen:Object.assign(e.data.screen,{filter:e.data.screen.filter,screenCount:u}),tipsInfo:i}),1===a.length&&0===a[0].status.code&&e.data.isFromSearchPage?e.gotoBuyPage(a[0],!0,e.data.isStudent):0===a.length&&e.data.isFirstShowEmpty?e.countdown():e.setData({isFirstShowEmpty:!1,isFromSearchPage:!1})})).catch((function(){}))},countdown:function(){var e=this;_&&(clearInterval(_),_=null),_=setInterval((function(){var t=e.data.noDataTime;0===t?(clearInterval(_),e.backToIndexHandler()):e.setData({noDataTime:--t})}),1e3)},backToIndexHandler:function(){m.navigateBack({delta:1})},screenHandler:function(){var e=this.data.screen;e.isShowScreen||u.default.moduleClick("b_8v13e9fm"),e.isShowScreen=!e.isShowScreen;var t=!0;e.filter.forEach((function(e){e.data.forEach((function(e){e.tempSelected=e.selected,e.selected&&(t=!1)}))})),e.isResetDisable=t,this.setData({screen:e})},selectStartHandler:function(){u.default.moduleClick("b_5art1d8w");var e=this.data.screen;0!==e.sortType&&1!==e.sortType?e.sortType=0:e.sortType=0===e.sortType?1:0;var t=s.default.sort(this.data);this.setData({screen:e,traincodes:t})},selectTimeHandler:function(){u.default.moduleClick("b_e320b8wf");var e=this.data.screen;2!==e.sortType&&3!==e.sortType?e.sortType=2:e.sortType=2===e.sortType?3:2;var t=s.default.sort(this.data);this.setData({traincodes:t,screen:e})},selectGCDHandler:function(){var e=this.data.screen,t=e.filter.map((function(t){var a=t;if("trainType"===t.type){var r=t.data.map((function(t){var a=t;return"高铁"!==t.label&&"动车"!==t.label||(a.selected=!e.isGCD,a.tempSelected=!e.isGCD),a}));a.data=r}return a}));e.isGCD=!e.isGCD,e.filter=t;var a=0;e.filter.forEach((function(e){e.data.forEach((function(e){e.selected=e.tempSelected,e.selected&&a++}))})),e.screenCount=a,this.setData({screen:e});var r=s.default.sort(this.data);0===r.length&&(m.showToast({title:"无符合条件的车次，已为您展示全部结果",icon:"none"}),this.resetFilter(),r=s.default.sort(this.data)),this.setData({traincodes:r})},confirmFilterHandler:function(){var e=[],t=this.data.screen,a=0,r=!1;t.filter.forEach((function(e){e.data.forEach((function(e){e.selected=e.tempSelected,e.selected&&a++,r||"高铁"!==e.label&&"动车"!==e.label||!e.selected||(r=!0)}))})),t.isScreen=a>0,t.screenCount=a,t.isGCD=r,this.setData({screen:t}),0===(e=s.default.sort(this.data)).length&&(m.showToast({title:"无符合条件的车次，已为您展示全部结果",icon:"none"}),this.resetFilter(),e=s.default.sort(this.data)),this.setData({traincodes:e}),this.screenHandler()},resetFilterHandler:function(){var e=this.data.screen;e.isResetDisable=!0,e.filter.forEach((function(e){e.data.forEach((function(e){e.tempSelected=!1}))})),this.setData({screen:e})},gotoBuyPage:function(e,t,a){this.saveCurrentTrip(e),D.login().then((function(){(0,f.goToPageBuy)({isOneTrip:t,isStudent:a})}))},selectDateHanler:function(){u.default.moduleClick("b_i0ua3w5g");var e=this.data.currentDate.startDate.customDay,t=this.data.switchData.calendar&&this.data.switchData.calendar.calendarDay+1;(0,f.goToPageCalendar)({channel:"train",range:t,date:e})},selectFilterHandler:function(e){var t=e.detail,a=this.data.screen,r=a.filter,n=r[t.parent].data[t.index].tempSelected;r[t.parent].data[t.index].tempSelected=!n;var s=r.filter((function(e){return e.data.filter((function(e){return e.tempSelected})).length>0}));switch(a.isResetDisable=0===s.length,this.setData({screen:a}),t.parent){case 0:u.default.moduleClick("b_4akcrar5");break;case 1:u.default.moduleClick("b_fbogsmtb");break;default:u.default.moduleClick("b_ma3v2s5s")}},resetFilter:function(){var e=this.data.screen;e.isScreen=!1,e.isResetDisable=!0,e.filter.forEach((function(e){e.data.forEach((function(e){e.tempSelected=!1,e.selected=!1}))})),e.isGCD=!1,e.screenCount=0,this.setData({screen:e})}},d.default,l.default),p);
},{isPage:true,isComponent:true,currentFile:'train/pages/list/index.js'});require("train/pages/list/index.js");$gwx97_XC_74=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_74 || [];
function gz$gwx97_XC_74_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_74_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_74_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_74_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_74_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_74_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_74=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_74=true;
var x=['./train/pages/login-12306/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_74_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_74";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_74();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/login-12306/index.wxml'] = [$gwx97_XC_74, './train/pages/login-12306/index.wxml'];else __wxAppCode__['train/pages/login-12306/index.wxml'] = $gwx97_XC_74( './train/pages/login-12306/index.wxml' );
	;__wxRoute = "train/pages/login-12306/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/login-12306/index.js";define("train/pages/login-12306/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../common/lx")),o=require("./crypto"),a=require("./methods"),i=require("../../common/request"),n=require("../../common/navigate"),s=e(require("../../utils/owlPage")),r=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),c=require("../../../npm/@mtfe/archer/dist/es6/index.js").page;(0,s.default)({data:{account:"",password:"",safeAreaHeight:20,isShowPassword:!1,isAgree:!1},handleFieldInput:function(e){var t=e.currentTarget.dataset.field,o=e.detail.value;switch(t){case"account":this.setData({account:o});break;case"password":this.setData({password:o})}},toggleShowPassword:function(){this.setData({isShowPassword:!this.data.isShowPassword})},toggleAgree:function(){this.setData({isAgree:!this.data.isAgree})},goToPage12306ListText:function(){(0,n.goToPageLicense12306)()},handleFormSubmit:function(){var e=this,t=this.data,n=t.account,s=t.password,c=t.isAgree,u=n.trim(),d=s.trim(),l=(0,a.validate)({userName:u,password:d},c);if(l)r.showToast({title:l,icon:"none"});else{r.showLoading({title:"登录中...",mask:!0});var h={userName:u,encodeType:"aes",password:(0,o.encrypt)(d)};i.trainNetWork.post("/login12306/login",h,{showLoading:!1}).then((function(){return e.checkLoginResult()})).catch((function(){return r.showModal({title:"温馨提示",content:"登录失败",confirmColor:"#FF8D3C",showCancel:!1})}))}},checkLoginResult:function(){var e=this,n=0,s=1,c=null,u=function(){c&&clearTimeout(c),c=null};!function d(){if(n++,s++,n>7)return u(),r.hideLoading(),void r.showModal({title:"温馨提示",content:"登录失败",confirmColor:"#FF8D3C",showCancel:!1});i.trainNetWork.post("/login12306/result",{userName:e.data.account},{extractData:!1,showLoading:!1}).then((function(n){var l=(0,a.checkLoginResult)(n.data),h=l.status,g=l.title,f=l.message,m=n.data,w=m.account12306,p=(m.memberStatus,e.data.password);if("SUCCESS"===h)return u(),void i.trainNetWork.post("/account12306/bindWithOutPassenger",{account12306:w,pwd12306:(0,o.encrypt)(p)},{showLoading:!1}).then((function(){r.hideLoading(),r.showToast({title:"绑定成功",icon:"none"}),setTimeout((function(){r.navigateBack({})}),1e3)})).catch((function(){r.hideLoading()}));"PENDING"!==h?(u(),r.hideLoading(),r.showModal({title:g,content:f,confirmText:"我知道了",confirmColor:"#FF8D3C",showCancel:!1}),t.default.moduleClick("b_izat8z77",{custom:{feedback_12306login_failed:f}})):c=setTimeout(d,1e3*s)})).catch((function(){u(),r.hideLoading(),r.showModal({title:"温馨提示",content:"系统异常, 登录失败",confirmColor:"#FF8D3C"}),t.default.moduleClick("b_izat8z77",{custom:{feedback_12306login_failed:"系统异常, 登录失败"}})}))}()},onLoad:function(){r.hideShareMenu()},onShow:function(){try{var e=r.getSystemInfoSync(),t=e.screenHeight,o=e.safeArea.bottom;this.setData({safeAreaHeight:t-o||20})}catch(e){console.error(e)}}},c);
},{isPage:true,isComponent:true,currentFile:'train/pages/login-12306/index.js'});require("train/pages/login-12306/index.js");$gwx97_XC_75=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_75 || [];
function gz$gwx97_XC_75_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_75_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_75_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_75_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'order'])
Z([[7],[3,'orders']])
Z([3,'unique'])
Z([3,'orderClickHandler'])
Z([a,[3,'order '],[[2,'?:'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'order']],[3,'orderStatusCode']],[[6],[[7],[3,'ordersState']],[3,'HAS_CANCELED']]],[[2,'==='],[[6],[[7],[3,'order']],[3,'orderStatusCode']],[[6],[[7],[3,'ordersState']],[3,'PAY_TIMEOUT']]]],[[2,'==='],[[6],[[7],[3,'order']],[3,'orderStatusCode']],[[6],[[7],[3,'ordersState']],[3,'TO_BE_PAY_HOLDSEAT_CANCEL']]]],[[2,'==='],[[6],[[7],[3,'order']],[3,'orderStatusCode']],[[6],[[7],[3,'ordersState']],[3,'TO_BE_PAY_HOLDSEAT_TIMEOUT']]]],[1,'order-cancel'],[1,'']]])
Z([[7],[3,'order']])
Z([3,'order-info'])
Z([[6],[[7],[3,'order']],[3,'grabTicket']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'order']],[3,'grabTicket']]],[[6],[[7],[3,'order']],[3,'price']]])
Z([[6],[[7],[3,'order']],[3,'orderCanHide']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_75_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_75_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_75=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_75=true;
var x=['./train/pages/order-list/components/order-list/order-list.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_75_1()
var oVP=_v()
_(r,oVP)
var xWP=function(fYP,oXP,cZP,gg){
var o2P=_mz(z,'view',['bindtap',3,'class',1,'data-order',2],[],fYP,oXP,gg)
var o4P=_n('view')
_rz(z,o4P,'class',6,fYP,oXP,gg)
var l5P=_v()
_(o4P,l5P)
if(_oz(z,7,fYP,oXP,gg)){l5P.wxVkey=1
}
var a6P=_v()
_(o4P,a6P)
if(_oz(z,8,fYP,oXP,gg)){a6P.wxVkey=1
}
l5P.wxXCkey=1
a6P.wxXCkey=1
_(o2P,o4P)
var c3P=_v()
_(o2P,c3P)
if(_oz(z,9,fYP,oXP,gg)){c3P.wxVkey=1
}
c3P.wxXCkey=1
_(cZP,o2P)
return cZP
}
oVP.wxXCkey=2
_2z(z,1,xWP,e,s,gg,oVP,'order','index','unique')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_75";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_75();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/order-list/components/order-list/order-list.wxml'] = [$gwx97_XC_75, './train/pages/order-list/components/order-list/order-list.wxml'];else __wxAppCode__['train/pages/order-list/components/order-list/order-list.wxml'] = $gwx97_XC_75( './train/pages/order-list/components/order-list/order-list.wxml' );
	;__wxRoute = "train/pages/order-list/components/order-list/order-list";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/order-list/components/order-list/order-list.js";define("train/pages/order-list/components/order-list/order-list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({behaviors:[],properties:{orders:{type:Array,value:[]},ordersState:{type:Object,value:{}}},data:{},methods:{orderClickHandler:function(r){if(r.currentTarget.dataset){var e=r.currentTarget.dataset.order;this.triggerEvent("orderClick",e)}},hideOrderHandler:function(r){if(r.currentTarget.dataset){var e=r.currentTarget.dataset.order,t=r.currentTarget.dataset.index;this.triggerEvent("hideOrder",{order:e,index:t})}}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/order-list/components/order-list/order-list.js'});require("train/pages/order-list/components/order-list/order-list.js");$gwx97_XC_76=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_76 || [];
function gz$gwx97_XC_76_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_76_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_76_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_76_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([3,'hideOrderHandler'])
Z([3,'orderClickHandler'])
Z([[7],[3,'orders']])
Z([[7],[3,'ORDERS_STATE']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isLoaded']]],[[2,'||'],[[2,'!'],[[7],[3,'orders']]],[[2,'==='],[[6],[[7],[3,'orders']],[3,'length']],[1,0]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_76_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_76_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_76=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_76=true;
var x=['./train/pages/order-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_76_1()
var e8P=_n('view')
_rz(z,e8P,'class',0,e,s,gg)
var o0P=_mz(z,'order-list',['bindhideOrder',1,'bindorderClick',1,'orders',2,'ordersState',3],[],e,s,gg)
_(e8P,o0P)
var b9P=_v()
_(e8P,b9P)
if(_oz(z,5,e,s,gg)){b9P.wxVkey=1
}
b9P.wxXCkey=1
_(r,e8P)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_76";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_76();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/order-list/index.wxml'] = [$gwx97_XC_76, './train/pages/order-list/index.wxml'];else __wxAppCode__['train/pages/order-list/index.wxml'] = $gwx97_XC_76( './train/pages/order-list/index.wxml' );
	;__wxRoute = "train/pages/order-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/order-list/index.js";define("train/pages/order-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../common/types"),a=e(require("../../common/pay")),i=require("../../common/request"),o=(e(require("../../common/lx")),require("../../common/navigate")),n=e(require("../../utils/owlPage")),d=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),s=require("../../../npm/@mtfe/archer/dist/es6/index.js").page;(0,n.default)({data:{orders:[],ORDERS_STATE:t.ORDERS_STATE,isHasPay:!1,orderId:"",isLoaded:!0},onLoad:function(){},onShow:function(){d.hideShareMenu({menus:["shareAppMessage","shareTimeline"]}),this.data.isHasPay?this.setData({isHasPay:!1}):this.getOrderList()},getOrderList:function(){var e=this;i.trainNetWork.get("/trade/trainorder/getTrainUnionOrderList",{thisYear:!0}).then((function(r){if(r){var t=e.formatOrderList(r);e.setData({orders:t,isLoaded:!1})}})).catch((function(){}))},formatOrderList:function(e){return e&&Array.isArray(e)?e.map((function(e){var t=e.train&&e.train[0]||{},a=(t.departDate||"")+(" ".concat(t.departTime)||""),i=t.trainNo||"";if(t.grabTicket){var o=t.optionalDates?[t.departDate].concat(t.optionalDates):[t.departDate];a=o.length>2?o.slice(0,2).join("/")+"...":o.join("/");var n=i.split("/");i=n.length>2?n.slice(0,2).join("/")+"...":i}return r(r({},e),{},{orderStatusCode:String(e.orderStatusCode),fromStationName:t.departStation||"",toStationName:t.arriveStation||"",trainNo:i,departDateTime:a,grabTicket:t.grabTicket,orderCanHide:t.orderCanHide})})):e},orderClickHandler:function(e){var r=e.detail;r.orderStatusCode===t.ORDERS_STATE.TO_PAY?this.toPayHandler(r):this.goDetailHandler(r)},goDetailHandler:function(e){e.grabTicket&&e.qorderId&&e.needGoGrabInfo?(0,o.goToPageGrabOrderStatus)({qorderId:e.qorderId}):(0,o.goToPageOrderView)({orderId:e.orderId})},toPayHandler:function(e){var r=this;if(e.orderId){var t=e.orderId;(0,a.default)(t).then((function(){r.setData({isHasPay:!0,orderId:t})}))}},hideOrderHandler:function(e){var r=this;if(e.detail){var t=e.detail.order;d.showModal({title:"提示",content:"是否删除此订单?",success:function(e){e.confirm&&i.trainNetWork.get("/trainorder/hideOrders",{order_id:t.orderId},{extractData:!1}).then((function(e){0===e.status&&r.getOrderList()})).catch((function(){}))}})}},onPullDownRefresh:function(){d.stopPullDownRefresh(),this.getOrderList()}},s);
},{isPage:true,isComponent:true,currentFile:'train/pages/order-list/index.js'});require("train/pages/order-list/index.js");$gwx97_XC_77=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_77 || [];
function gz$gwx97_XC_77_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_77_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_77_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_77_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!=='],[[6],[[7],[3,'detail']],[3,'order_status_code']],[1,'100']])
Z([3,'detailTipsHandler'])
Z([a,[3,'detail-tips-content '],[[2,'?:'],[[6],[[7],[3,'orderDetailTips']],[3,'isShow']],[1,''],[1,'order-detail-animation']],[3,' '],[[2,'?:'],[[2,'&&'],[[7],[3,'detail']],[[6],[[7],[3,'detail']],[3,'qorder_id']]],[1,'for-grab-detail'],[1,'']]])
Z([[2,'&&'],[[7],[3,'detail']],[[6],[[7],[3,'detail']],[3,'qorder_id']]])
Z([3,'order-info-item'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'detail']],[3,'purchasing_cost_total']],[[6],[[7],[3,'detail']],[3,'tickets']]],[[6],[[6],[[7],[3,'detail']],[3,'tickets']],[3,'length']]])
Z([[2,'>'],[[6],[[7],[3,'detail']],[3,'is_promotion']],[1,0]])
Z([3,'order-detail-close'])
Z([3,'https://p0.meituan.net/travelcube/aa75ebb48c34e33f94a3e006a892b815507.png@46w_46h_80q'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_77_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_77_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_77=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_77=true;
var x=['./train/pages/order-view/components/order-detail-tips/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_77_1()
var oBQ=_v()
_(r,oBQ)
if(_oz(z,0,e,s,gg)){oBQ.wxVkey=1
}
var fCQ=_mz(z,'view',['catchtap',1,'class',1],[],e,s,gg)
var cDQ=_v()
_(fCQ,cDQ)
if(_oz(z,3,e,s,gg)){cDQ.wxVkey=1
}
else{cDQ.wxVkey=2
var hEQ=_n('view')
_rz(z,hEQ,'class',4,e,s,gg)
var oFQ=_v()
_(hEQ,oFQ)
if(_oz(z,5,e,s,gg)){oFQ.wxVkey=1
}
var cGQ=_v()
_(hEQ,cGQ)
if(_oz(z,6,e,s,gg)){cGQ.wxVkey=1
}
oFQ.wxXCkey=1
cGQ.wxXCkey=1
_(cDQ,hEQ)
}
var oHQ=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
_(fCQ,oHQ)
cDQ.wxXCkey=1
_(r,fCQ)
oBQ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_77";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_77();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/order-view/components/order-detail-tips/index.wxml'] = [$gwx97_XC_77, './train/pages/order-view/components/order-detail-tips/index.wxml'];else __wxAppCode__['train/pages/order-view/components/order-detail-tips/index.wxml'] = $gwx97_XC_77( './train/pages/order-view/components/order-detail-tips/index.wxml' );
	;__wxRoute = "train/pages/order-view/components/order-detail-tips/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/order-view/components/order-detail-tips/index.js";define("train/pages/order-view/components/order-detail-tips/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{detail:{type:Object,value:{},observer:function(e){console.log(e)}},orderDetailTips:{type:Object,value:{}}},data:{},methods:{detailTipsHandler:function(){this.triggerEvent("detailTipsHandler")}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/order-view/components/order-detail-tips/index.js'});require("train/pages/order-view/components/order-detail-tips/index.js");$gwx97_XC_78=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_78 || [];
function gz$gwx97_XC_78_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_78_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_78_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_78_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'passenger-list-content'])
Z([3,'true'])
Z([3,'ticket'])
Z([[6],[[7],[3,'refundTicket']],[3,'allRefundTickets']])
Z([3,'unique'])
Z([3,'selectRefundPassengerHandler'])
Z([[2,'?:'],[[2,'!=='],[[6],[[7],[3,'ticket']],[3,'canNotReturnType']],[1,0]],[1,'can-not-refund passenger'],[1,'passenger']])
Z([[7],[3,'ticket']])
Z([3,'passenger-checked'])
Z([[2,'?:'],[[6],[[7],[3,'ticket']],[3,'checked']],[1,'https://p0.meituan.net/travelcube/7d063a4633b47b2f266938328a4684ea562.png@36w_36h_80q'],[1,'https://p0.meituan.net/travelcube/0ece63fd5eb000a11c71010de54acb95336.png@36w_36h_80q']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_78_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_78_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_78=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_78=true;
var x=['./train/pages/order-view/components/refund-passenger/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_78_1()
var aJQ=_mz(z,'scroll-view',['class',0,'scrollY',1],[],e,s,gg)
var tKQ=_v()
_(aJQ,tKQ)
var eLQ=function(oNQ,bMQ,xOQ,gg){
var fQQ=_mz(z,'view',['bindtap',5,'class',1,'data-ticket',2],[],oNQ,bMQ,gg)
var cRQ=_mz(z,'image',['class',8,'src',1],[],oNQ,bMQ,gg)
_(fQQ,cRQ)
_(xOQ,fQQ)
return xOQ
}
tKQ.wxXCkey=4
_2z(z,3,eLQ,e,s,gg,tKQ,'ticket','index','unique')
_(r,aJQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_78";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_78();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/order-view/components/refund-passenger/index.wxml'] = [$gwx97_XC_78, './train/pages/order-view/components/refund-passenger/index.wxml'];else __wxAppCode__['train/pages/order-view/components/refund-passenger/index.wxml'] = $gwx97_XC_78( './train/pages/order-view/components/refund-passenger/index.wxml' );
	;__wxRoute = "train/pages/order-view/components/refund-passenger/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/order-view/components/refund-passenger/index.js";define("train/pages/order-view/components/refund-passenger/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{refundTicket:{type:Object,value:{}}},data:{},methods:{closeRefundPassHandler:function(){this.triggerEvent("closeRefundPassHandler")},saveRefundPassHandler:function(){this.triggerEvent("saveRefundPassHandler")},selectRefundPassengerHandler:function(e){this.triggerEvent("selectRefundPassengerHandler",e.currentTarget.dataset.ticket)}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/order-view/components/refund-passenger/index.js'});require("train/pages/order-view/components/refund-passenger/index.js");$gwx97_XC_79=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_79 || [];
function gz$gwx97_XC_79_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_79_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_79_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_79_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'catchtouchmove'])
Z([[2,'!'],[[6],[[7],[3,'refundTicket']],[3,'isShowRefundTips']]])
Z([3,'refund-tips-content'])
Z([3,'true'])
Z([[2,'>'],[[6],[[6],[[7],[3,'refundTicket']],[3,'refundTips']],[3,'promotionMoney']],[1,0]])
Z([[6],[[6],[[7],[3,'refundTicket']],[3,'refundTips']],[3,'insteadReturnTicketPrice']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_79_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_79_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_79=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_79=true;
var x=['./train/pages/order-view/components/refund-tips/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_79_1()
var oTQ=_mz(z,'view',['catchtouchmove',0,'hidden',1],[],e,s,gg)
var cUQ=_mz(z,'scroll-view',['class',2,'scrollY',1],[],e,s,gg)
var oVQ=_v()
_(cUQ,oVQ)
if(_oz(z,4,e,s,gg)){oVQ.wxVkey=1
}
var lWQ=_v()
_(cUQ,lWQ)
if(_oz(z,5,e,s,gg)){lWQ.wxVkey=1
}
oVQ.wxXCkey=1
lWQ.wxXCkey=1
_(oTQ,cUQ)
_(r,oTQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_79";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_79();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/order-view/components/refund-tips/index.wxml'] = [$gwx97_XC_79, './train/pages/order-view/components/refund-tips/index.wxml'];else __wxAppCode__['train/pages/order-view/components/refund-tips/index.wxml'] = $gwx97_XC_79( './train/pages/order-view/components/refund-tips/index.wxml' );
	;__wxRoute = "train/pages/order-view/components/refund-tips/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/order-view/components/refund-tips/index.js";define("train/pages/order-view/components/refund-tips/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{refundTicket:{type:Object,value:{}}},data:{},methods:{refundTipsHandler:function(){this.triggerEvent("refundTipsHandler")},confirmRefundHandler:function(){this.triggerEvent("confirmRefundHandler")},catchtouchmove:function(){}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/order-view/components/refund-tips/index.js'});require("train/pages/order-view/components/refund-tips/index.js");$gwx97_XC_80=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_80 || [];
function gz$gwx97_XC_80_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_80_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_80_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_80_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'paperReturnInfo']],[3,'isShowPaperReturnInfo']])
Z(z[0])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'paperReturnInfo']],[3,'paperReturnType']],[1,4]],[1,'温馨提示'],[1,'当前无法线上退票']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_80_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_80_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_80=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_80=true;
var x=['./train/pages/order-view/components/refund-type/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_80_1()
var tYQ=_v()
_(r,tYQ)
if(_oz(z,0,e,s,gg)){tYQ.wxVkey=1
var eZQ=_mz(z,'half-modal',['show',1,'title',1],[],e,s,gg)
_(tYQ,eZQ)
}
tYQ.wxXCkey=1
tYQ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_80";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_80();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/order-view/components/refund-type/index.wxml'] = [$gwx97_XC_80, './train/pages/order-view/components/refund-type/index.wxml'];else __wxAppCode__['train/pages/order-view/components/refund-type/index.wxml'] = $gwx97_XC_80( './train/pages/order-view/components/refund-type/index.wxml' );
	;__wxRoute = "train/pages/order-view/components/refund-type/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/order-view/components/refund-type/index.js";define("train/pages/order-view/components/refund-type/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../../common/lx"));Component({properties:{paperReturnInfo:{type:Object,value:{},observer:function(t){var r=t||{},n=r.isShowPaperReturnInfo,a=r.paperReturnType;n&&(4===a?e.default.moduleView("b_traffic_f7wjnyup_mv"):3===a&&e.default.moduleView("b_traffic_mizbho8t_mv"))}}},data:{},methods:{cancelRefundTypeHandler:function(){3===(this.data.paperReturnInfo||{}).paperReturnType&&e.default.moduleClick("b_traffic_eyfglw4o_mc",{button_name:"前往车站退票"}),this.triggerEvent("cancelRefundTypeHandler")},confirmRefundTypeHandler:function(){e.default.moduleClick("b_traffic_eyfglw4o_mc",{button_name:"跑腿代退¥15/人"}),this.triggerEvent("confirmRefundTypeHandler")}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/order-view/components/refund-type/index.js'});require("train/pages/order-view/components/refund-type/index.js");$gwx97_XC_81=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_81 || [];
function gz$gwx97_XC_81_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_81_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_81_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_81_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tickets'])
Z([3,'ticket-traincode-info'])
Z([3,'showTimeTable'])
Z([3,'traincode-info'])
Z([3,'timetable-arrow'])
Z([3,'https://p0.meituan.net/travelcube/7bb6e96baeffb9604d68f05ca107c618241.png@230w_6h_80q'])
Z([[6],[[7],[3,'detail']],[3,'dayDiff']])
Z([3,'ticket'])
Z([[6],[[7],[3,'detail']],[3,'tickets']])
Z([3,'unique'])
Z([3,'ticket-status-opr'])
Z([[6],[[7],[3,'ticket']],[3,'showChange']])
Z([[2,'==='],[[6],[[7],[3,'ticket']],[3,'refund_flag']],[1,'Y']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_81_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_81_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_81=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_81=true;
var x=['./train/pages/order-view/components/tickets/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_81_1()
var o2Q=_n('view')
_rz(z,o2Q,'class',0,e,s,gg)
var x3Q=_n('view')
_rz(z,x3Q,'class',1,e,s,gg)
var f5Q=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var c6Q=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(f5Q,c6Q)
_(x3Q,f5Q)
var o4Q=_v()
_(x3Q,o4Q)
if(_oz(z,6,e,s,gg)){o4Q.wxVkey=1
}
o4Q.wxXCkey=1
_(o2Q,x3Q)
var h7Q=_v()
_(o2Q,h7Q)
var o8Q=function(o0Q,c9Q,lAR,gg){
var tCR=_n('view')
_rz(z,tCR,'class',10,o0Q,c9Q,gg)
var eDR=_v()
_(tCR,eDR)
if(_oz(z,11,o0Q,c9Q,gg)){eDR.wxVkey=1
}
var bER=_v()
_(tCR,bER)
if(_oz(z,12,o0Q,c9Q,gg)){bER.wxVkey=1
}
eDR.wxXCkey=1
bER.wxXCkey=1
_(lAR,tCR)
return lAR
}
h7Q.wxXCkey=2
_2z(z,8,o8Q,e,s,gg,h7Q,'ticket','index','unique')
_(r,o2Q)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_81";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_81();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/order-view/components/tickets/index.wxml'] = [$gwx97_XC_81, './train/pages/order-view/components/tickets/index.wxml'];else __wxAppCode__['train/pages/order-view/components/tickets/index.wxml'] = $gwx97_XC_81( './train/pages/order-view/components/tickets/index.wxml' );
	;__wxRoute = "train/pages/order-view/components/tickets/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/order-view/components/tickets/index.js";define("train/pages/order-view/components/tickets/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../../common/lx")),t=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0});Component({properties:{detail:{type:Object,value:{}}},data:{},methods:{showTimeTable:function(){this.triggerEvent("showTimeTable")},changeTicketHandler:function(e){this.triggerEvent("changeTicketHandler",e.currentTarget.dataset)},refundTicketHandler:function(e){this.triggerEvent("refundTicketHandler",e.currentTarget.dataset)},showRefundErrorReason:function(r){e.default.moduleClick("b_traffic_dwcqqyzu_mc");var n=r.currentTarget.dataset.ticket,a=n&&n.return_fail_reason||"目前由于铁路系统升级，暂不支持线上退票，请发车前携带购票时使用的有效身份证件，前往车站窗口办理退票。";t.showModal({title:"温馨提示",content:a,showCancel:!1,confirmText:"我知道了",confirmColor:"#FF7710"})}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/order-view/components/tickets/index.js'});require("train/pages/order-view/components/tickets/index.js");$gwx97_XC_82=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_82 || [];
function gz$gwx97_XC_82_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_82_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_82_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_82_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'tips']],[3,'isShow']])
Z([3,'tipsClickHandler'])
Z([3,'order-tips'])
Z([3,'ticket-tips'])
Z([[6],[[7],[3,'tips']],[3,'isShowCountdown']])
Z([[6],[[7],[3,'tips']],[3,'hasArrow']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_82_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_82_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_82=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_82=true;
var x=['./train/pages/order-view/components/tips/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_82_1()
var xGR=_v()
_(r,xGR)
if(_oz(z,0,e,s,gg)){xGR.wxVkey=1
var oHR=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var fIR=_n('view')
_rz(z,fIR,'class',3,e,s,gg)
var cJR=_v()
_(fIR,cJR)
if(_oz(z,4,e,s,gg)){cJR.wxVkey=1
}
var hKR=_v()
_(fIR,hKR)
if(_oz(z,5,e,s,gg)){hKR.wxVkey=1
}
cJR.wxXCkey=1
hKR.wxXCkey=1
_(oHR,fIR)
_(xGR,oHR)
}
xGR.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_82";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_82();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/order-view/components/tips/index.wxml'] = [$gwx97_XC_82, './train/pages/order-view/components/tips/index.wxml'];else __wxAppCode__['train/pages/order-view/components/tips/index.wxml'] = $gwx97_XC_82( './train/pages/order-view/components/tips/index.wxml' );
	;__wxRoute = "train/pages/order-view/components/tips/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/order-view/components/tips/index.js";define("train/pages/order-view/components/tips/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{tips:{type:Object,value:{}},detail:{type:Object,value:{}},countdown:{type:Object,value:{}}},data:{},methods:{tipsClickHandler:function(){this.triggerEvent("tipsClickHandler")}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/order-view/components/tips/index.js'});require("train/pages/order-view/components/tips/index.js");$gwx97_XC_83=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_83 || [];
function gz$gwx97_XC_83_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_83_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_83_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_83_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'page '],[[2,'?:'],[[6],[[7],[3,'tips']],[3,'hasCancel']],[1,'has-cancel'],[1,'']]])
Z([[7],[3,'isOrderExpired']])
Z([[7],[3,'errorTips']])
Z([3,'page-content'])
Z([3,'tipsClickHandler'])
Z([[7],[3,'countdown']])
Z([[7],[3,'detail']])
Z([[7],[3,'tips']])
Z([3,'changeTicketHandler'])
Z([3,'refundTicketHandler'])
Z([3,'showTimeTable'])
Z(z[6])
Z([3,'detailTipsHandler'])
Z(z[6])
Z([[7],[3,'orderDetailTips']])
Z([[6],[[7],[3,'tips']],[3,'hasCancel']])
Z([[6],[[7],[3,'tips']],[3,'hasDelete']])
Z([[6],[[7],[3,'tips']],[3,'hasPay']])
Z([3,'showPayDetailHandler'])
Z([3,'submitOrderHandler'])
Z([[7],[3,'orderCoupon']])
Z([[6],[[7],[3,'payDetail']],[3,'orderPrice']])
Z([[7],[3,'payDetail']])
Z([[7],[3,'payDetailText']])
Z([3,'timeTableHandler'])
Z([[7],[3,'timeTable']])
Z([3,'confirmRefundHandler'])
Z([3,'refundTipsHandler'])
Z([[7],[3,'refundTicket']])
Z([3,'closeRefundPassHandler'])
Z([3,'saveRefundPassHandler'])
Z([3,'selectRefundPassengerHandler'])
Z(z[28])
Z([3,'cancelRefundTypeHandler'])
Z([3,'confirmRefundTypeHandler'])
Z([[7],[3,'paperReturnInfo']])
Z([[2,'||'],[[7],[3,'showRebook']],[[7],[3,'showBuyReturn']]])
Z([3,'tab'])
Z([[7],[3,'showRebook']])
Z([[7],[3,'showBuyReturn']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_83_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_83_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_83=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_83=true;
var x=['./train/pages/order-view/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_83_1()
var cMR=_n('view')
_rz(z,cMR,'class',0,e,s,gg)
var oNR=_v()
_(cMR,oNR)
if(_oz(z,1,e,s,gg)){oNR.wxVkey=1
var lOR=_n('error-page')
_rz(z,lOR,'errorTips',2,e,s,gg)
_(oNR,lOR)
}
else{oNR.wxVkey=2
var tQR=_n('view')
_rz(z,tQR,'class',3,e,s,gg)
var xUR=_mz(z,'tips',['bind:tipsClickHandler',4,'countdown',1,'detail',2,'tips',3],[],e,s,gg)
_(tQR,xUR)
var oVR=_mz(z,'tickets',['bind:changeTicketHandler',8,'bind:refundTicketHandler',1,'bind:showTimeTable',2,'detail',3],[],e,s,gg)
_(tQR,oVR)
var fWR=_mz(z,'order-detail-tips',['bind:detailTipsHandler',12,'detail',1,'orderDetailTips',2],[],e,s,gg)
_(tQR,fWR)
var eRR=_v()
_(tQR,eRR)
if(_oz(z,15,e,s,gg)){eRR.wxVkey=1
}
var bSR=_v()
_(tQR,bSR)
if(_oz(z,16,e,s,gg)){bSR.wxVkey=1
}
var oTR=_v()
_(tQR,oTR)
if(_oz(z,17,e,s,gg)){oTR.wxVkey=1
var cXR=_mz(z,'pay-detail',['bindshowPayDetail',18,'bindsubmitOrder',1,'orderCoupon',2,'orderPrice',3,'payDetail',4,'payDetailText',5],[],e,s,gg)
_(oTR,cXR)
}
var hYR=_mz(z,'time-table',['bind:closeTimeTable',24,'timeTable',1],[],e,s,gg)
_(tQR,hYR)
var oZR=_mz(z,'refund-tips',['bind:confirmRefundHandler',26,'bind:refundTipsHandler',1,'refundTicket',2],[],e,s,gg)
_(tQR,oZR)
var c1R=_mz(z,'refund-passenger',['bind:closeRefundPassHandler',29,'bind:saveRefundPassHandler',1,'bind:selectRefundPassengerHandler',2,'refundTicket',3],[],e,s,gg)
_(tQR,c1R)
var o2R=_mz(z,'refund-type',['bind:cancelRefundTypeHandler',33,'bind:confirmRefundTypeHandler',1,'paperReturnInfo',2],[],e,s,gg)
_(tQR,o2R)
eRR.wxXCkey=1
bSR.wxXCkey=1
oTR.wxXCkey=1
oTR.wxXCkey=3
_(oNR,tQR)
var aPR=_v()
_(oNR,aPR)
if(_oz(z,36,e,s,gg)){aPR.wxVkey=1
var l3R=_n('view')
_rz(z,l3R,'class',37,e,s,gg)
var a4R=_v()
_(l3R,a4R)
if(_oz(z,38,e,s,gg)){a4R.wxVkey=1
}
var t5R=_v()
_(l3R,t5R)
if(_oz(z,39,e,s,gg)){t5R.wxVkey=1
}
a4R.wxXCkey=1
t5R.wxXCkey=1
_(aPR,l3R)
}
aPR.wxXCkey=1
}
oNR.wxXCkey=1
oNR.wxXCkey=3
oNR.wxXCkey=3
_(r,cMR)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_83";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_83();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/order-view/index.wxml'] = [$gwx97_XC_83, './train/pages/order-view/index.wxml'];else __wxAppCode__['train/pages/order-view/index.wxml'] = $gwx97_XC_83( './train/pages/order-view/index.wxml' );
	;__wxRoute = "train/pages/order-view/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/order-view/index.js";define("train/pages/order-view/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../@babel/runtime/helpers/objectSpread2"),i=require("../../common/types"),a=t(require("./view-state-config")),n=t(require("./view-utils")),r=t(require("../../common/utils")),o=t(require("../../common/pay")),s=require("../buy/js/passenger-types"),c=t(require("../../common/lx")),d=t(require("../../common/storage")),u=require("../../common/request"),l=t(require("../../../npm/@mtfe/mt-weapp-event/lib/index.js")),f=require("../../common/navigate"),_=t(require("../../utils/owlPage")),p=require("./async-utils/index"),h=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),m=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,T=518,k=0,w=null,y=function(t){var e={},i={},a={};return t&&t.length&&t.forEach((function(t){t.ticket_type_code===s.ADULT_TYPE&&(i[t.seat_type_name+t.ticket_price]?i[t.seat_type_name+t.ticket_price].num++:i[t.seat_type_name+t.ticket_price]={price:t.ticket_price,num:1,typeName:t.seat_type_name}),t.ticket_type_code===s.STUDENT_TYPE&&(a[t.seat_type_name+t.ticket_price]?a[t.seat_type_name+t.ticket_price].num++:a[t.seat_type_name+t.ticket_price]={price:t.ticket_price,num:1,typeName:t.seat_type_name}),t.ticket_type_code===s.CHILD_TYPE&&(e[t.seat_type_name+t.ticket_price]?e[t.seat_type_name+t.ticket_price].num++:e[t.seat_type_name+t.ticket_price]={price:t.ticket_price,num:1,typeName:t.seat_type_name})})),{adults:i,students:a,childs:e}},v=function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],i=arguments.length>2?arguments[2]:void 0,a=0,n=0,o=i||0,s=0,c=0,d=[];if(t.forEach((function(t){d.push(t.ticket_id)})),e.forEach((function(t){d.indexOf(String(t.ticketId))>-1&&(s+=t.ticketPrice,n+=t.refundPrice,a+=t.refundCharge,c+=t.insteadReturnTicketPrice,t.refundInsurance&&(n+=t.refundInsurance))})),o>0){n=o>n?0:r.default.formatFloat(n-o);var u=s-a-o;u<0&&(o=s-a)}return{totalPrice:s,chargePrice:a,refundPrice:n,insteadReturnTicketPrice:c,promotionMoney:o}};(0,_.default)(Object.assign({data:{urlOptions:{},detail:{},ticketRefundInfo:[],finalPromotionMoney:0,tips:{},ORDERS_STATE:i.ORDERS_STATE,countdown:{showTime:"",countTime:0},orderDetailTips:{isShow:!1,adults:{},students:{},childs:{}},payDetail:{payBtn:"去支付",totalPrice:0,isShowPayDetal:!1,adults:{},students:{},childs:{},seriveFeeList:[]},orderCoupon:{},timeTable:{isShow:!1,timeTable:[],train_code:""},refundTicket:{isShowRefundTips:!1,isShowRefundPass:!1,allRefundTickets:[],refundTips:{totalPrice:0,promotionMoney:0,chargePrice:0,refundPrice:0},refundTickets:[]},isPageShow:!1,payDetailText:"已优惠",showRebook:!1,showBuyReturn:!1,isOrderExpired:!1,errorTips:"",fromSource:"",paperReturnInfo:{isShowPaperReturnInfo:!1,ticket:{},paperReturnType:void 0,returnInterceptPop:""}},onLoad:function(t){this.setData({urlOptions:t,fromSource:t.fromSource||""}),this.initOrderDetail(t),c.default.pageView("c_bykirwpp"),(0,p.loadMaxBaseAsync)().catch((function(){}))},onShow:function(){h.hideShareMenu({menus:["shareAppMessage","shareTimeline"]}),this.data.isPageShow&&this.initOrderDetail(this.data.urlOptions),this.setData({isPageShow:!0})},onPullDownRefresh:function(){h.stopPullDownRefresh(),this.initOrderDetail(this.data.urlOptions)},backOrderList:function(){(0,f.goToPageOrderList)()},refundTipsHandler:function(){var t=(this.data.detail||{}).is_paper;c.default.moduleClick("b_traffic_zdygubjq_mc",{ticket_type:t?1:0});var e=this.data.refundTicket;e.isShowRefundTips=!e.isShowRefundTips,this.setData({refundTicket:e})},rebook:function(){c.default.moduleClick("b_traffic_85sqt5en_mc");var t=this.data.detail,e=t.start_date_time&&t.start_date_time.substr(0,10),i={from_station_name:t.from_station_name,from_station_telecode:t.from_station_telecode,to_station_name:t.to_station_name,to_station_telecode:t.to_station_telecode,start_date:e,train_type:0};d.default.set("/train/current-search",i),this.saveCityTrain(),d.default.set("date.train",{date:new Date(e).getTime(),dateStr:e,price:""}),(0,f.goToPageList)({pagefrom:"search",trainType:0})},saveCityTrain:function(){var t=this.data.detail,e={from:{name:t.from_station_name,code:t.from_station_telecode},to:{name:t.to_station_name,code:t.to_station_telecode}};d.default.set("/train/city",JSON.stringify(e))},detailTipsHandler:function(){var t=this.data.orderDetailTips;t.isShow=!t.isShow,this.setData({orderDetailTips:t})},buyReturn:function(){c.default.moduleClick("b_traffic_naej5i0z_mc");var t=this.data.detail,e=t.start_date_time&&t.start_date_time.substr(0,10),i={from_station_name:t.to_station_name,from_station_telecode:t.to_station_telecode,to_station_name:t.from_station_name,to_station_telecode:t.from_station_telecode,start_date:e,train_type:0};d.default.set("/train/current-search",i),this.saveCityTrain(),d.default.set("date.train",{date:new Date(e).getTime(),dateStr:e,price:""}),(0,f.goToPageList)({pagefrom:"search",trainType:0})},initOrderDetail:function(t){var e=this;return this.getOrderTimer&&clearTimeout(this.getOrderTimer),u.trainNetWork.get("/trade/trainorder/getOrderTotalInfo",{order_id:t.orderId},{showLoading:!1,extractData:!1,showBusinessError:!1}).then((function(i){if(parseInt(i.status)!==k)parseInt(i.status)===T?e.setData({isOrderExpired:!0,errorTips:i.message||"两年前订单不展示"}):(e.setData({isOrderExpired:!1}),h.showModal({title:"提示",content:i.message||"系统异常，请稍后重试",showCancel:!1,confirmText:"知道了"}));else if(i.data&&i.data.orderInfo){var o=i.data,d=n.default.convertOrderByView(o.orderInfo),u=o&&o.preOrderRefund&&o.preOrderRefund.ticketRefundInfo||[],l=o&&o.preOrderRefund&&o.preOrderRefund.finalPromotionMoney||0,f=o&&o.paperReturnInfo||{},_=e.data.countdown;_.endCallBack=e.backOrderList;var p=a.default.getStateInfo(d.order_status_code,{orderId:t.orderId,total_refund_money:d.total_refund_money,failReason:d.fail_reason,can_cancel:d.can_cancel,hasStudentTicket:d.tickets&&d.tickets.length>0&&d.tickets.filter((function(t){return t.ticket_type_code===s.STUDENT_TYPE})).length>0});p.isShowCountdown&&(_.countTime=d.limitTime),d.f_payMoney=r.default.formatFloat(n.default.calcOrderTotalPrice(d));var m=a.default.showRebook(d.order_status_code),w=a.default.showBuyReturn(d.order_status_code);if(d&&d.tickets&&d.tickets.forEach((function(t){var e=(o.orderInfo||{}).is_paper;t.showChange&&c.default.moduleView("b_traffic_u83fpmse_mv",{ticket_type:e?1:0}),"Y"===t.refund_flag&&c.default.moduleView("b_traffic_a990uaru_mv",{ticket_type:e?1:0})})),e.setData({detail:d,tips:p,countdown:_,ticketRefundInfo:u,finalPromotionMoney:l,showRebook:m,showBuyReturn:w,isOrderExpired:!1,paperReturnInfo:Object.assign({},e.data.paperReturnInfo,f)}),e.initDetialTips(),e.initPayDetail(),d.isPolling)return void(e.getOrderTimer=setTimeout((function(){e.initOrderDetail(e.data.urlOptions)}),2e3));p.isShowCountdown&&e.beginCountDown()}})).catch((function(){}))},tipsClickHandler:function(){var t=this.data.tips;t.hasArrow&&(c.default.moduleClick("b_au1xhw7b"),h.navigateTo({url:t.url}))},expireTime:function(t){var e,i,a=t;return a>3600?(e=(e=Math.floor(a/3600))<10?"0"+e:e,a%=3600):e="00",e+=":",a>60?(i=(i=Math.floor(a/60))<10?"0"+i:i,a%=60):i="00",e+(i+=":")+(a=a<10?"0"+a:a)},beginCountDown:function(){var t=this;clearInterval(w);var e=this.data.countdown;this.initShowTime(e),w=setInterval((function(){if(e.countTime<=0)return clearInterval(w),void e.endCallBack();--e.countTime,t.initShowTime(e)}),1e3)},initShowTime:function(t){t.showTime=this.expireTime(t.countTime),this.setData({countdown:t})},cancelOrderHandler:function(){var t=this,e={order_st:this.data.detail.order_status_code};c.default.moduleClick("b_ezvtwjj5",e);var i=this.data.detail;h.showModal({title:"提示",content:"您确定要取消订单吗?",success:function(e){e.confirm&&u.trainNetWork.post("/trainorder/cancelorder",{order_id:i.order_id},{extractData:!1}).then((function(e){0===e.status?h.showToast({title:"取消订单成功",icon:"none",duration:2e3,complete:function(){t.initOrderDetail(t.data.urlOptions)}}):h.showToast({title:e.message||"取消订单失败",icon:"none",duration:2e3,complete:function(){t.initOrderDetail(t.data.urlOptions)}})})).catch((function(){}))}})},hideOrderHandler:function(){c.default.moduleClick("b_uu0ptels");var t=this.data.detail;h.showModal({title:"提示",content:"您确定要删除订单吗?",success:function(e){e.confirm&&u.trainNetWork.get("/trainorder/hideOrders",{order_id:t.order_id},{extractData:!1}).then((function(t){0===t.status&&h.showToast({title:"删除订单成功",icon:"none",duration:2e3,complete:function(){setTimeout((function(){h.navigateBack({delta:1})}),2e3)}})})).catch((function(){}))}})},initPayDetail:function(){c.default.moduleClick("b_h1hosg4u");var t=this.data.detail,i=this.data.payDetail,a=y(t.tickets),n=a.adults,o=a.students,s=a.childs,d={promotion_money:t.promotion_money,is_promotion:t.is_promotion};i.orderPrice=r.default.formatFloat(t.order_total_price-t.promotion_money),i.childs=s,i.adults=n,i.students=o;var u=[];t.purchasing_cost_total&&t.tickets&&t.tickets.length&&u.push({title:"代购费",price:t.purchasing_cost_total/t.tickets.length,count:t.tickets.length}),t.paperElectricCostList&&t.paperElectricCostList.length>0&&t.paperElectricCostList.forEach((function(t){var e=(t||{}).count,i=void 0===e?0:e;i>0&&u.push({title:"".concat(t.seatTypeName,"服务费"),price:t.purchase,count:i})})),this.setData({payDetail:e(e({},i),{},{seriveFeeList:u}),orderCoupon:d})},submitOrderHandler:function(){c.default.moduleClick("b_h1hosg4u"),(0,o.default)(this.data.detail.order_id)},changeTicketHandler:function(t){var e=(this.data.detail||{}).is_paper;c.default.moduleClick("b_traffic_u83fpmse_mc",{ticket_type:e?1:0});var i=t.detail.ticket,a=i.order_id,n=i.ticket_id;u.trainNetWork.post("/trade/ticketChange/preChangeDetail",{orderId:a}).then((function(t){if(t){var e=t.find((function(t){return t.ticketId===Number(n)}))||{},i=e.canNotChangeType,a=void 0===i?0:i,r=e.canNotChangeTip,o=void 0===r?"":r;0===a?h.showModal({title:"温馨提示",content:"抱歉，美团小程序暂不支持车票改签，如需改签请前往车站窗口办理，或尝试联系美团客服协助。",showCancel:!1,confirmText:"我知道了",confirmColor:"#FF7710"}):h.showModal({title:"温馨提示",content:o,showCancel:!1,confirmText:"我知道了",confirmColor:"#FF7710"})}})).catch((function(){}))},refundTicketHandler:function(t){var e=this.data.detail||{},i=t&&t.detail&&t.detail.ticket||null;if(i){if(c.default.moduleClick("b_traffic_a990uaru_mc",{ticket_type:e.is_paper?1:0}),!e.is_paper)return"800"===e.agent_code?h.showModal({title:"温馨提示",content:"抱歉，美团小程序暂不支持该车票退票，如需退票请前往车站窗口办理，或尝试联系美团客服协助。",showCancel:!1,confirmText:"我知道了",confirmColor:"#FF7710"}):void this.preRefundDetail(i);this.setData({paperReturnInfo:Object.assign({},this.data.paperReturnInfo,{isShowPaperReturnInfo:!0,ticket:i})})}},preRefundDetail:function(t){var e=this,i=this.data.detail,a=this.data.refundTicket,n=(t||{}).order_id,r=(this.data.paperReturnInfo||{}).paperReturnType;if(n)return u.trainNetWork.post("/trainorder/preRefundDetail",{order_id:n,paperReturnType:r}).then((function(n){var r=n.ticketRefundInfo,o=void 0===r?[]:r,s=n.finalPromotionMoney,c=void 0===s?0:s;e.setData({ticketRefundInfo:o,finalPromotionMoney:c});var d=o.find((function(e){return e.ticketId===Number(t.ticket_id)}))||{},u=d.canNotReturnType,l=void 0===u?0:u,f=d.canNotReturnTip,_=void 0===f?"":f;if(0!==l)return h.showModal({title:"温馨提示",content:_,showCancel:!1,confirmText:"我知道了",confirmColor:"#FF7710"});var p=function(t,e){return t.filter((function(t){return"Y"===t.refund_flag})).map((function(t){var i=e.find((function(e){return e.ticketId===Number(t.ticket_id)}))||{};return Object.assign({},t,{canNotReturnType:i.canNotReturnType,canNotReturnTip:i.canNotReturnTip})}))}(i.tickets,o);return p.length>1?(a.isShowRefundPass=!0,a.allRefundTickets=p):(a.isShowRefundTips=!0,a.refundTickets=[t],a.refundTips=v([t],e.data.ticketRefundInfo,e.data.finalPromotionMoney)),e.setData({refundTicket:a})})).catch((function(){}))},cancelRefundTypeHandler:function(){this.setData({paperReturnInfo:Object.assign({},this.data.paperReturnInfo,{isShowPaperReturnInfo:!1})})},confirmRefundTypeHandler:function(){this.setData({paperReturnInfo:Object.assign({},this.data.paperReturnInfo,{isShowPaperReturnInfo:!1})});var t=(this.data.paperReturnInfo||{}).ticket;this.preRefundDetail(t)},closeRefundPassHandler:function(){var t=this.data.refundTicket;t.isShowRefundPass=!t.isShowRefundPass,this.setData({refundTicket:t})},selectRefundPassengerHandler:function(t){var e=t.detail,i=e.canNotReturnType,a=void 0===i?0:i,n=e.canNotReturnTip,r=void 0===n?"":n;if(0!==a)return h.showModal({title:"温馨提示",content:r,showCancel:!1,confirmText:"我知道了",confirmColor:"#FF7710"});var o=this.data.refundTicket,s=o.allRefundTickets.find((function(t){return t.ticket_id===e.ticket_id}));return s.checked=!s.checked,this.setData({refundTicket:o})},saveRefundPassHandler:function(){var t=this.data.refundTicket,e=t.allRefundTickets.filter((function(t){return t.checked}));0!==e.length?!function(t,e){var i=!1,a=t.map((function(t){return t.ticket_type_code===s.ADULT_TYPE?t.passenger_id_no:null}));return e.forEach((function(t){a.indexOf(t.passenger_id_no)>-1&&t.ticket_type_code===s.CHILD_TYPE&&!t.checked&&(i=!0)})),i}(e,t.allRefundTickets)?(t.refundTips=v(e,this.data.ticketRefundInfo,this.data.finalPromotionMoney),t.isShowRefundPass=!1,t.isShowRefundTips=!0,t.refundTickets=e,this.setData({refundTicket:t})):h.showToast({title:"需要先退同行的儿童票后再退该成人票",icon:"none"}):h.showToast({title:"请选择需要退票的乘车人",icon:"none"})},confirmRefundHandler:function(){var t=this,e=this.data.refundTicket,i=this.data.detail||{};c.default.moduleClick("b_traffic_pgnmpxcq_mc",{ticket_type:i.is_paper?1:0});var a=e.refundTickets.map((function(t){return t.ticket_id}));e.isShowRefundTips=!1,this.setData({refundTicket:e});var n={order_id:i.order_id,ticket_id_list:a,refund_type:"0"};u.trainNetWork.post("/trainorder/returnticketbyorder",n,{extractData:!1}).then((function(e){0===e.status&&h.showModal({title:"提示",content:"退票申请已提交，结果预计5分钟内短信通知，请注意查收。",showCancel:!1,confirmText:"知道了",success:function(e){e.confirm&&t.initOrderDetail(t.data.urlOptions)}})})).catch((function(){}))},initDetialTips:function(){var t=this.data.detail.tickets,e=this.data.orderDetailTips,i=y(t),a=i.adults,n=i.students,r=i.childs;e.childs=r,e.adults=a,e.students=n,this.setData({orderDetailTips:e})},showTimeTable:function(){var t=this;if(this.data.timeTable.timeTable.length>0)this.timeTableHandler();else{var e=this.data.detail,i={train_code:e.train_code,start_date:e.start_date_time&&e.start_date_time.substr(0,10),from_station_telecode:e.from_station_telecode,from_station_name:e.from_station_name,to_station_telecode:e.to_station_telecode,to_station_name:e.to_station_name,full_train_code:""};u.trainNetWork.get("/train/timetable",i).then((function(a){var n=a.stations||[];n.forEach((function(t){t.station_name!==i.from_station_name&&t.station_name!==i.to_station_name||(t.isFromOrTo=!0)})),t.setData({timeTable:{isShow:!0,timeTable:n,train_code:e.train_code}})})).catch((function(){}))}},showPayDetailHandler:function(){var t=this.data.payDetail;t.isShowPayDetal||c.default.moduleClick("b_midyvq3l"),t.isShowPayDetal=!t.isShowPayDetal,this.setData({payDetail:t})},timeTableHandler:function(){var t=this.data.timeTable;t.isShow=!t.isShow,this.setData({timeTable:t})},onUnload:function(){"traffic_order_list"===this.data.fromSource&&l.default.emit("traffic_reopen_order_list")}}),m);
},{isPage:true,isComponent:true,currentFile:'train/pages/order-view/index.js'});require("train/pages/order-view/index.js");$gwx97_XC_84=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_84 || [];
function gz$gwx97_XC_84_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_84_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_84_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_84_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'savePassengerHandler'])
Z([3,'passenger-form'])
Z([3,'noticeTipsHandler'])
Z([3,'question-mask'])
Z([3,'https://p0.meituan.net/travelcube/46ffa11339b8500c75406cc983ec6500448.png@26w_26h_80q'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'operation']],[1,'edit']],[[6],[[7],[3,'passenger']],[3,'needFillIdInfo']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'passenger']],[3,'mobileStatus']],[1,0]],[[2,'!'],[[6],[[7],[3,'passenger']],[3,'needFillPhoneNumber']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'passenger']],[3,'mobileStatus']],[1,0]],[[2,'!'],[[6],[[7],[3,'passenger']],[3,'needFillPhoneNumber']]]],[[6],[[7],[3,'reminderTip']],[3,'showTips']]],[[6],[[7],[3,'reminderTip']],[3,'notMandatoryCheckDesc']]])
Z([[2,'==='],[[7],[3,'operation']],[1,'edit']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'||'],[[6],[[7],[3,'passenger']],[3,'needFillPhoneNumber']],[[2,'==='],[[7],[3,'operation']],[1,'add']]],[[6],[[7],[3,'reminderTip']],[3,'showTips']]],[[6],[[7],[3,'reminderTip']],[3,'reminderDesc']]],[[6],[[7],[3,'reminderTip']],[3,'childAndSeniorsDesc']]])
Z([3,'bottom-tip'])
Z([[6],[[7],[3,'reminderTip']],[3,'reminderDesc']])
Z([[6],[[7],[3,'reminderTip']],[3,'childAndSeniorsDesc']])
Z([[6],[[7],[3,'tips']],[3,'title']])
Z([[9],[[8],'tips',[[7],[3,'tips']]],[[8],'isShowTips',[[7],[3,'isShowTips']]]])
Z([3,'notice-tips'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_84_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_84_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_84=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_84=true;
var x=['./train/pages/passenger/index.wxml','./notice-tips/notice-tips.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_84_1()
var b7R=e_[x[0]].i
_ai(b7R,x[1],e_,x[0],1,1)
var x9R=_n('form')
_rz(z,x9R,'bindsubmit',0,e,s,gg)
var hCS=_n('view')
_rz(z,hCS,'class',1,e,s,gg)
var oFS=_mz(z,'image',['catchtap',2,'class',1,'src',2],[],e,s,gg)
_(hCS,oFS)
var oDS=_v()
_(hCS,oDS)
if(_oz(z,5,e,s,gg)){oDS.wxVkey=1
}
var cES=_v()
_(hCS,cES)
if(_oz(z,6,e,s,gg)){cES.wxVkey=1
}
oDS.wxXCkey=1
cES.wxXCkey=1
_(x9R,hCS)
var o0R=_v()
_(x9R,o0R)
if(_oz(z,7,e,s,gg)){o0R.wxVkey=1
}
var fAS=_v()
_(x9R,fAS)
if(_oz(z,8,e,s,gg)){fAS.wxVkey=1
}
var cBS=_v()
_(x9R,cBS)
if(_oz(z,9,e,s,gg)){cBS.wxVkey=1
var lGS=_n('view')
_rz(z,lGS,'class',10,e,s,gg)
var aHS=_v()
_(lGS,aHS)
if(_oz(z,11,e,s,gg)){aHS.wxVkey=1
}
var tIS=_v()
_(lGS,tIS)
if(_oz(z,12,e,s,gg)){tIS.wxVkey=1
}
aHS.wxXCkey=1
tIS.wxXCkey=1
_(cBS,lGS)
}
o0R.wxXCkey=1
fAS.wxXCkey=1
cBS.wxXCkey=1
_(r,x9R)
var o8R=_v()
_(r,o8R)
if(_oz(z,13,e,s,gg)){o8R.wxVkey=1
var eJS=_v()
_(o8R,eJS)
var bKS=_oz(z,15,e,s,gg)
var oLS=_gd(x[0],bKS,e_,d_)
if(oLS){
var xMS=_1z(z,14,e,s,gg) || {}
var cur_globalf=gg.f
eJS.wxXCkey=3
oLS(xMS,xMS,eJS,gg)
gg.f=cur_globalf
}
else _w(bKS,x[0],1,2830)
}
o8R.wxXCkey=1
b7R.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_84";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_84();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/passenger/index.wxml'] = [$gwx97_XC_84, './train/pages/passenger/index.wxml'];else __wxAppCode__['train/pages/passenger/index.wxml'] = $gwx97_XC_84( './train/pages/passenger/index.wxml' );
	;__wxRoute = "train/pages/passenger/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/passenger/index.js";define("train/pages/passenger/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../buy/js/passenger-types"),a=e(require("../buy/js/passenger-config")),s=e(require("../buy/js/passenger-api")),n=e(require("../../common/utils")),i=e(require("../../common/lx")),r=e(require("../../common/switches")),o=e(require("../../utils/owlPage")),d=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),u=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,l=function(e){var a=e,s={passenger_id_type_code:t.ADULT_TYPE,passenger_type_name:e.passenger_type===t.ADULT_TYPE?"成人":"学生",sex_code:"M",isFromBuy:!1,country_code:"CN"};return Object.assign(a,s),a};(0,o.default)({data:{operation:"add",passenger:{},passengerConfig:{},tips:{title:"乘客姓名填写说明",contents:["1. 乘客姓名与证件号码必须与乘车时所使用的证件内容一致，请确保正确填写。","2. 若姓名中有生僻字，无法输入或者输入保存后系统无法正确显示时，该生僻字可以用小写的汉语拼音（仅英文字母，无需音调）或同音字代替，例如”赵傕“，可输入”赵jue“","3. 如果姓名中有繁体字无法输入时，可用简体代替。","4. 如果姓名较长，汉字或英文字符合计超过30个（1个汉字算2个英文字符）时，请按姓名中第一个汉字或英文字符开始按顺序连续输入30个字符，空格字符不输入，英文字符不需区别大小写。","5. 姓名中包含”.“（下点）或”·“（中点）时，请仔细辨析后填写。"]},isShowTips:!1,isForce12306:!1},onLoad:function(e){var s=this,n=e.operation||"add",o=e.channel||"",u=e.passengertype||t.AGENTS,l=a.default.getConfig(u),g=this.getPassenger(n,l);this.setData({operation:n,passenger:g,channel:o,passengerConfig:l,isForce12306:"true"===e.isForce12306}),r.default.get().then((function(e){s.setData({reminderTip:e.reminderTip||{}})})),"edit"===n&&g.needFillPhoneNumber&&d.showToast({title:"请补充完整的手机号码",duration:3e3,icon:"none"}),i.default.pageView("c_bdfhvub2")},getPassenger:function(e,a){var s={passenger_name:"",passenger_type:t.ADULT_TYPE,passenger_id_type_name:"二代身份证",passenger_id_no:""};if("edit"===e){var n=d.getStorageSync(a.store.edited);Object.assign(s,n)}return s},noticeTipsHandler:function(){this.setData({isShowTips:!this.data.isShowTips})},savePassengerHandler:function(e){i.default.moduleClick("b_ib2trv5r");var t=this.data.passenger,a=e.detail.value,r="edit"===this.data.operation;if(function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1?arguments[1]:void 0,a=!0;return t||(0===e.length?(d.showToast({title:"请输入姓名"}),a=!1):e.length<2||e>20?(d.showToast({title:"请输入正确的姓名"}),a=!1):n.default.test(e,"chinese")||(d.showToast({title:"请输入正确的姓名"}),a=!1)),a}(a.passenger_name.trim(),r)&&function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1?arguments[1]:void 0,a=!0;return t||(0===e.length?(d.showToast({title:"请输入证件号"}),a=!1):n.default.test(e,"personId")||(d.showToast({title:"请输入合法证件号"}),a=!1)),a}(a.passenger_id_no.trim(),r)&&function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";return 0===e.length?(d.showToast({title:"请填写手机号"}),!1):!!n.default.test(e,"phone")||(d.showToast({title:"请填写正确的手机号",icon:"none"}),!1)}(a.mobileNo.trim())){Object.assign(t,a);var o=l(t),u=this.data.reminderTip&&this.data.reminderTip.forceLeading,g="edit"===this.data.operation?"编辑成功":"新增成功";("buy"!==this.data.channel||this.data.isForce12306?"edit"===this.data.operation?s.default.updatePassenger12306:s.default.addPassenger12306:"edit"===this.data.operation?s.default.updatePassenger:s.default.addPassenger)(o,u).then((function(e){0===e.status||231===e.status?(d.showToast({title:g}),setTimeout((function(){d.navigateBack({delta:1})}),2e3)):d.showModal({title:"提示",content:e.message||"系统异常，请稍后重试",showCancel:!1,confirmText:"知道了"})}))}},delPassengerHandler:function(){i.default.moduleClick("b_uvtlmj1u");var e=this.data.passenger,t=l(e);d.showModal({title:"提示",content:"确定要删除这个乘车人吗",success:function(e){e.confirm&&s.default.delPassenger12306(t).then((function(){d.showToast({title:"删除成功"}),setTimeout((function(){d.navigateBack({delta:1})}),2e3)}))}})}},u);
},{isPage:true,isComponent:true,currentFile:'train/pages/passenger/index.js'});require("train/pages/passenger/index.js");$gwx97_XC_85=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_85 || [];
function gz$gwx97_XC_85_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_85_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_85_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_85_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'scrollTop']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_85_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_85_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_85=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_85=true;
var x=['./train/pages/refund-terms/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_85_1()
var fOS=_mz(z,'scroll-view',['scrollWithAnimation',-1,'scrollY',-1,'scrollIntoView',0],[],e,s,gg)
_(r,fOS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_85";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_85();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/refund-terms/index.wxml'] = [$gwx97_XC_85, './train/pages/refund-terms/index.wxml'];else __wxAppCode__['train/pages/refund-terms/index.wxml'] = $gwx97_XC_85( './train/pages/refund-terms/index.wxml' );
	;__wxRoute = "train/pages/refund-terms/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/refund-terms/index.js";define("train/pages/refund-terms/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=(e(require("../../common/lx")),e(require("../../utils/owlPage"))),t=require("../../../npm/@mtfe/archer/dist/es6/index.js").page;(0,r.default)({data:{scrollTop:"q1"},onLoad:function(e){this.setData({scrollTop:e.scroll_id||"q1"})}},t);
},{isPage:true,isComponent:true,currentFile:'train/pages/refund-terms/index.js'});require("train/pages/refund-terms/index.js");$gwx97_XC_86=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_86 || [];
function gz$gwx97_XC_86_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_86_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_86_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_86_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_86_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_86_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_86=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_86=true;
var x=['./train/pages/refund/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_86_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_86";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_86();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/refund/index.wxml'] = [$gwx97_XC_86, './train/pages/refund/index.wxml'];else __wxAppCode__['train/pages/refund/index.wxml'] = $gwx97_XC_86( './train/pages/refund/index.wxml' );
	;__wxRoute = "train/pages/refund/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/refund/index.js";define("train/pages/refund/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../common/request"),t=(e(require("../../common/lx")),e(require("../../../npm/@mtfe/mt-weapp-event/lib/index.js"))),i=require("../../common/navigate"),o=e(require("../../utils/owlPage")),a=require("../../../npm/@mtfe/archer/dist/es6/index.js").page;(0,o.default)({data:{orders:[],refundDetail:{},fromSource:""},onLoad:function(e){var t=this;this.setData({fromSource:e.fromSource||""}),r.trainNetWork.get("/trainorder/getRefundDetailsByOrderId",{order_id:e.order_id}).then((function(e){e&&(e.list=e.list||[],e.list.forEach((function(e){e.refund_time_show=e.refund_time&&e.refund_time.replace(/-/g,"/")})),t.setData({refundDetail:e}))})).catch((function(){}))},onUnload:function(){"traffic_order_list"===this.data.fromSource&&t.default.emit("traffic_reopen_order_list")},go:function(e){(0,i.goToPageRefundTerms)({scroll_id:e.target.dataset.id},!0)}},a);
},{isPage:true,isComponent:true,currentFile:'train/pages/refund/index.js'});require("train/pages/refund/index.js");$gwx97_XC_87=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_87 || [];
function gz$gwx97_XC_87_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_87_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_87_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_87_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_87_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_87_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_87=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_87=true;
var x=['./train/pages/voucher-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_87_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_87";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_87();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/voucher-info/index.wxml'] = [$gwx97_XC_87, './train/pages/voucher-info/index.wxml'];else __wxAppCode__['train/pages/voucher-info/index.wxml'] = $gwx97_XC_87( './train/pages/voucher-info/index.wxml' );
	;__wxRoute = "train/pages/voucher-info/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/voucher-info/index.js";define("train/pages/voucher-info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,a=e(require("../../common/lx")),i=e(require("../../utils/owlPage")),n=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),r=require("../../../npm/@mtfe/archer/dist/es6/index.js").page;(0,i.default)({data:{phoneNumber:"10107888"},handleMakePhoneCall:function(){a.default.moduleView("b_6w5yv1aw"),n.makePhoneCall({phoneNumber:this.data.phoneNumber,fail:function(){}})},onLoad:function(){},onShow:function(){}},r);
},{isPage:true,isComponent:true,currentFile:'train/pages/voucher-info/index.js'});require("train/pages/voucher-info/index.js");$gwx97_XC_88=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_88 || [];
function gz$gwx97_XC_88_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_88_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_88_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_88_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'voucher']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_88_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_88_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_88=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_88=true;
var x=['./train/pages/voucher/components/voucher/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_88_1()
var cSS=_v()
_(r,cSS)
if(_oz(z,0,e,s,gg)){cSS.wxVkey=1
}
cSS.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_88";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_88();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/voucher/components/voucher/index.wxml'] = [$gwx97_XC_88, './train/pages/voucher/components/voucher/index.wxml'];else __wxAppCode__['train/pages/voucher/components/voucher/index.wxml'] = $gwx97_XC_88( './train/pages/voucher/components/voucher/index.wxml' );
	;__wxRoute = "train/pages/voucher/components/voucher/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/voucher/components/voucher/index.js";define("train/pages/voucher/components/voucher/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{voucher:{type:Object,value:{}},isChecked:{type:Boolean,value:!1},isDisabled:{type:Boolean,value:!1}},data:{},methods:{handleTap:function(){this.triggerEvent("ontap",this.data.voucher)}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/voucher/components/voucher/index.js'});require("train/pages/voucher/components/voucher/index.js");$gwx97_XC_89=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_89 || [];
function gz$gwx97_XC_89_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_89_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_89_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_89_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'full-page'])
Z([[6],[[7],[3,'vouchers']],[3,'length']])
Z([3,'group'])
Z([[7],[3,'voucherTypeList']])
Z([3,'index'])
Z([3,'idx'])
Z([[6],[[7],[3,'group']],[3,'list']])
Z(z[5])
Z([3,'handleTapVoucher'])
Z([[7],[3,'index']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'code']],[[6],[[7],[3,'voucher']],[3,'code']]])
Z([[7],[3,'item']])
Z([3,'img'])
Z([3,'https://p0.meituan.net/codeman/ef26fe1419714d964becf1d0cda0ec8e16432.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_89_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_89_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_89=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_89=true;
var x=['./train/pages/voucher/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_89_1()
var lUS=_n('view')
_rz(z,lUS,'class',0,e,s,gg)
var aVS=_v()
_(lUS,aVS)
if(_oz(z,1,e,s,gg)){aVS.wxVkey=1
var tWS=_v()
_(aVS,tWS)
var eXS=function(oZS,bYS,x1S,gg){
var f3S=_v()
_(x1S,f3S)
var c4S=function(o6S,h5S,c7S,gg){
var l9S=_mz(z,'voucher-item',['bind:ontap',8,'data-type-index',1,'isChecked',2,'voucher',3],[],o6S,h5S,gg)
_(c7S,l9S)
return c7S
}
f3S.wxXCkey=4
_2z(z,6,c4S,oZS,bYS,gg,f3S,'item','idx','idx')
return x1S
}
tWS.wxXCkey=4
_2z(z,3,eXS,e,s,gg,tWS,'group','index','index')
}
else{aVS.wxVkey=2
var a0S=_mz(z,'image',['class',12,'src',1],[],e,s,gg)
_(aVS,a0S)
}
aVS.wxXCkey=1
aVS.wxXCkey=3
aVS.wxXCkey=3
_(r,lUS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_89";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_89();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/voucher/index.wxml'] = [$gwx97_XC_89, './train/pages/voucher/index.wxml'];else __wxAppCode__['train/pages/voucher/index.wxml'] = $gwx97_XC_89( './train/pages/voucher/index.wxml' );
	;__wxRoute = "train/pages/voucher/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/voucher/index.js";define("train/pages/voucher/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../@babel/runtime/helpers/objectWithoutProperties"),a=e(require("../../common/lx")),i=require("../../common/request"),o=require("../../common/types"),u=require("../../common/navigate"),c=e(require("../../utils/owlPage")),s=["list"],d=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),h=require("../../../npm/@mtfe/archer/dist/es6/index.js").page;(0,c.default)({data:{vouchers:[],voucher:{},type:{},description:"",voucherTypeList:[]},handleTapVoucher:function(e){a.default.moduleClick("b_hn2hmz3s");var t=e.currentTarget.dataset.typeIndex,r=e.detail.code,n=(this.data.voucher.code||"")===r?"":r,i=n&&this.data.vouchers.find((function(e){return e.code===n}))||{};this.setData({voucher:i,type:this.data.voucherTypeList[t]||{}})},handleEmptyInfoTap:function(){a.default.moduleClick("b_qq0tfffy"),(0,u.goToPageVoucherInfo)()},handleSubmit:function(){a.default.moduleClick("b_hn2hmz3s");var e=this.data.type,t=(e.list,n(e,s)),r=this.data.voucher||{},i=r.value?o.SELECT_VOUCHER_FlAG.SELECT:o.SELECT_VOUCHER_FlAG.NO_SELECT;console.log(this.data.type),this.getOpenerEventChannel().emit("onSelectVoucher",{flag:i,type:t,voucher:r}),d.navigateBack()},onLoad:function(e){var n=this;return r(t().mark((function r(){var a,i,o,u;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:a=e.code,i=void 0===a?"":a,o=e.params;try{u=JSON.stringify(o)}catch(e){u={}}n.queryParams=u,n.queryCode=i;case 4:case"end":return t.stop()}}),r)})))()},onShow:function(){var e=this;return r(t().mark((function r(){var n,a,o,u,c,s;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,n=e.queryParams,a=e.queryCode,o={},t.next=6,i.trainNetWork.post("/active/voucher/v2/list",n);case 6:u=t.sent,c=u.typeList||[],s=u.list||[],o.vouchers=s.map((function(e){return Object.assign(e,{value_f:Math.round(e.value)/100,minMoney_f:(e.minMoney/100).toFixed(2)})})),o.description=u.description||"",o.voucherTypeList=c.map((function(e){var t=s.filter((function(e){return 0===e.expired&&0===e.used&&1===e.promotionType}));return Object.assign({},e,{list:t})})),o.voucher=s.find((function(e){return e.code===a}))||{},e.setData(o),t.next=18;break;case 16:t.prev=16,t.t0=t.catch(0);case 18:case"end":return t.stop()}}),r,null,[[0,16]])})))()}},h);
},{isPage:true,isComponent:true,currentFile:'train/pages/voucher/index.js'});require("train/pages/voucher/index.js");$gwx97_XC_90=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_90 || [];
function gz$gwx97_XC_90_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_90_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_90_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_90_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_90_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_90_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_90=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_90=true;
var x=['./train/pages/webview/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_90_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_90";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_90();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/webview/index.wxml'] = [$gwx97_XC_90, './train/pages/webview/index.wxml'];else __wxAppCode__['train/pages/webview/index.wxml'] = $gwx97_XC_90( './train/pages/webview/index.wxml' );
	;__wxRoute = "train/pages/webview/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/webview/index.js";define("train/pages/webview/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../utils/owlPage")),r=require("../../../npm/@mtfe/archer/dist/es6/index.js").page;(0,e.default)({data:{url:""},onLoad:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.setData({url:decodeURIComponent(e.url)})}},r);
},{isPage:true,isComponent:true,currentFile:'train/pages/webview/index.js'});require("train/pages/webview/index.js");$gwx97_XC_91=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_91 || [];
function gz$gwx97_XC_91_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_91_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_91_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_91_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_91_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_91_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_91=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_91=true;
var x=['./train/pages/wechat-withhold/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_91_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_91";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_91();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/wechat-withhold/index.wxml'] = [$gwx97_XC_91, './train/pages/wechat-withhold/index.wxml'];else __wxAppCode__['train/pages/wechat-withhold/index.wxml'] = $gwx97_XC_91( './train/pages/wechat-withhold/index.wxml' );
	;__wxRoute = "train/pages/wechat-withhold/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/wechat-withhold/index.js";define("train/pages/wechat-withhold/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,n=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),t=require("../../common/navigate"),i=require("../../common/withhold-sign"),u=e(require("../../utils/owlPage")),a=e(require("../../common/storage")),o=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),s=require("../../../npm/@mtfe/archer/dist/es6/index.js").page;(0,u.default)({data:{},querySignTimer:null,querySignCount:0,handleLinkTap:function(){(0,t.goToPageLicenseWithhold)()},handleButtonTap:function(){return r(n().mark((function e(){var r;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a.default.set("WITHHOLD_SIGN",2),e.next=3,(0,i.getSignUrl)();case 3:r=e.sent,a.default.set("NEED_WITHHOLD_SIGN",2),o.hideLoading(),o.navigateToMiniProgram(Object.assign({},r,{success:function(e){console.log("success----------",e)},fail:function(e){console.log("fail----------",e)}}));case 7:case"end":return e.stop()}}),e)})))()},queryWxSignStatus:function(){var e=this;return r(n().mark((function r(){var t;return n().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.next=2,(0,i.wxSignWithhold)({isNeedSign:!1});case 2:if("SUCCESS"!==(t=n.sent).status){n.next=10;break}return o.hideLoading(),e.querySignTimer&&clearTimeout(e.querySignTimer),e.querySignTimer=null,e.querySignCount=0,o.navigateBack(),n.abrupt("return");case 10:if("PENDING"!==t.status){n.next=20;break}if(!(e.querySignCount>10)){n.next=19;break}return o.hideLoading(),o.showToast({title:"代扣签约失败",duration:2e3,icon:"none"}),a.default.set("WITHHOLD_SIGN",1),e.querySignTimer&&clearTimeout(e.querySignTimer),e.querySignTimer=null,e.querySignCount=0,n.abrupt("return");case 19:e.querySignTimer=setTimeout((function(){++e.querySignCount,e.queryWxSignStatus()}),1e3);case 20:case"end":return n.stop()}}),r)})))()},onLoad:function(){a.default.set("WITHHOLD_SIGN",1),o.hideShareMenu()},onShow:function(){2===(o.getStorageSync("NEED_WITHHOLD_SIGN")||1)&&(o.showLoading({content:"加载中",mask:!0}),this.queryWxSignStatus()),a.default.set("NEED_WITHHOLD_SIGN",1)}},s);
},{isPage:true,isComponent:true,currentFile:'train/pages/wechat-withhold/index.js'});require("train/pages/wechat-withhold/index.js");$gwx97_XC_92=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_92 || [];
function gz$gwx97_XC_92_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_92_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_92_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_92_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([[7],[3,'canIUseWebView']])
Z([[2,'!'],[[7],[3,'canIUseWebView']]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_92_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_92_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_92=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_92=true;
var x=['./train/pages/yoda-middle/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_92_1()
var oDT=_n('view')
_rz(z,oDT,'class',0,e,s,gg)
var xET=_v()
_(oDT,xET)
if(_oz(z,1,e,s,gg)){xET.wxVkey=1
}
var oFT=_v()
_(oDT,oFT)
if(_oz(z,2,e,s,gg)){oFT.wxVkey=1
}
xET.wxXCkey=1
oFT.wxXCkey=1
_(r,oDT)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_92";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_92();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/yoda-middle/index.wxml'] = [$gwx97_XC_92, './train/pages/yoda-middle/index.wxml'];else __wxAppCode__['train/pages/yoda-middle/index.wxml'] = $gwx97_XC_92( './train/pages/yoda-middle/index.wxml' );
	;__wxRoute = "train/pages/yoda-middle/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/yoda-middle/index.js";define("train/pages/yoda-middle/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/objectWithoutProperties"),r=e(require("../../utils/owlPage")),i=e(require("../../common/utils")),n=require("../../common/navigate"),o=e(require("../../config/index")),c=["trafficPageParams"],u=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,s="production"!==o.default.env?"http://test01-awp.hfe.test.meituan.com":"https://awp.meituan.com",f="".concat(s,"/ctfe/train_max_page_face_recognition/web/index.html"),l=function(e){var a=i.default.queryToParse(e),r=a&&a.trafficPageParams;if(!r)return console.log("url 上无业务参数 trafficPageParams"),{};try{r=JSON.parse(r)}catch(e){console.log("url解析错误"),r={}}a.trafficPageParams;return{trafficPageParams:r,systemParams:t(a,c)}};(0,r.default)({data:{url:"",canIUseWebView:!1,flagYodaSuccessOrFail:!1},onLoad:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.weburl,r=void 0===t?f:t;if(r){var c=decodeURIComponent(r).split("?")[0],u=l(decodeURIComponent(r)),s=this,d=function(e){var t=a(a({},u&&u.trafficPageParams||{}),{yodaResult:e,needAuToBack:1}),r=i.default.queryToBuild(c,a(a({},u&&u.systemParams||{}),{},{trafficPageParams:t}));s.setData({url:r,canIUseWebView:!0})};getApp().globalData.YodaBackFunc=function(e){s.setData({flagYodaSuccessOrFail:!0}),d(e)},getApp().globalData.YodaUnload=function(e){s.data.flagYodaSuccessOrFail||d(e)},(0,n.goToYodaPage)({requestCode:u&&u.trafficPageParams&&u.trafficPageParams.requestCode||"",env:o.default.env||"production",navigate:"back",delta:1})}},getMessage:function(e){var a=e.detail.data;if("function"==typeof this.getOpenerEventChannel){var t=this.getOpenerEventChannel();"function"==typeof t.emit&&t.emit("acceptDataFromOpenedPage",{type:"confirm",data:a})}}},u);
},{isPage:true,isComponent:true,currentFile:'train/pages/yoda-middle/index.js'});require("train/pages/yoda-middle/index.js");